'use client';

import React, {useCallback, useEffect, useId, useLayoutEffect, useRef, useState} from 'react';
import {usePathname} from 'next/navigation';
import {MessageCircle, RotateCcw, SendHorizontal, X} from 'lucide-react';
import {useLanguage} from '@/context/LanguageContext';
import {createTranslationFunction} from '@/translations';
import {isChatSuppressedPath} from '@/lib/landing';
import {linkParts, streamChat, type ChatInput} from '@/lib/vapiChat';

// The site's own chat window, since 2026-12-28. Before that this file embedded Vapi's stock widget
// (@vapi-ai/client-sdk-react from unpkg), which kept its English labels on the Greek pages, was a
// fixed 28rem panel that globals.css squeezed onto phones, and showed "Assistant is typing..." for
// ever when Vapi refused a message. The assistant behind it is the same one, over the same endpoint.
interface VapiChatWidgetProps {
  apiKey: string;
  assistantId: string;
}

interface Message {
  role: 'user' | 'assistant';
  text: string;
}

const MAX_LENGTH = 1000;

const VapiChatWidget: React.FC<VapiChatWidgetProps> = ({apiKey, assistantId}) => {
  const {language} = useLanguage();
  const t = createTranslationFunction(language);
  const suppressed = isChatSuppressedPath(usePathname());
  const titleId = useId();

  // The bubble waits for the visitor's first scroll, finished tap or key press, so it never sits on the first
  // screen's hero button or the cookie bar's Accept button (ONP-1, ONP-9; offer-os seo-plan-2026-10
  // C3, D-66, 2026-10-28). While the cookie bar is open, --consent-h lifts the bubble above it.
  const [armed, setArmed] = useState(false);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  const sessionRef = useRef<string | undefined>(undefined);
  const abortRef = useRef<AbortController | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  // False while the visitor has scrolled up to read: new text then leaves the list where it is.
  const followRef = useRef(true);
  const lastTopRef = useRef(0);

  useEffect(() => {
    if (suppressed || armed) return;
    // A reload can move the page by a few pixels and back on its own, so only a real scroll counts.
    const scrolled = () => window.scrollY > 80;
    if (scrolled()) {
      setArmed(true);
      return;
    }
    // 'click', never 'pointerdown', and a short wait: the bubble would otherwise appear under the
    // finger and take a tap, or the second half of a double tap, meant for the hero button.
    const events = ['click', 'keydown'] as const;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const arm = () => {
      timer ??= setTimeout(() => setArmed(true), 600);
    };
    const onScroll = () => {
      if (scrolled()) arm();
    };
    window.addEventListener('scroll', onScroll, {passive: true});
    events.forEach((name) => window.addEventListener(name, arm));
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
      events.forEach((name) => window.removeEventListener(name, arm));
    };
  }, [suppressed, armed]);

  useEffect(() => () => abortRef.current?.abort(), []);

  // A page without the chat closes the window, so it never comes back open on the page after it.
  useEffect(() => {
    if (suppressed) setOpen(false);
  }, [suppressed]);

  const follow = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    // The visitor may have scrolled up a moment ago, before the scroll event reached onScroll.
    const below = list.scrollHeight - list.scrollTop - list.clientHeight;
    if (list.scrollTop < lastTopRef.current - 4 && below >= 60) followRef.current = false;
    if (followRef.current) list.scrollTop = list.scrollHeight;
    lastTopRef.current = list.scrollTop;
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => launcherRef.current?.focus());
  }, []);

  // While open on a phone, the window fills the visible part of the screen: visualViewport shrinks
  // when the keyboard opens, so the message field stays above the keyboard, and the page behind does
  // not scroll.
  useEffect(() => {
    const panel = panelRef.current;
    if (!open || !panel) return;
    const phone = window.matchMedia('(max-width: 639px)');
    const viewport = window.visualViewport;
    const root = document.documentElement;
    const fit = () => {
      // Pinch-zoom also shrinks visualViewport; the window keeps its size then.
      if (viewport && viewport.scale > 1.01) return;
      if (phone.matches) {
        panel.style.height = `${viewport?.height ?? window.innerHeight}px`;
        panel.style.top = `${viewport?.offsetTop ?? 0}px`;
        root.style.overflow = 'hidden';
        panel.setAttribute('aria-modal', 'true');
      } else {
        panel.style.height = '';
        panel.style.top = '';
        root.style.overflow = '';
        panel.removeAttribute('aria-modal');
      }
      follow();
    };
    followRef.current = true;
    lastTopRef.current = 0;
    fit();
    // On a phone the focus goes to the window itself, so the keyboard waits for a tap on the field.
    (phone.matches ? panel : inputRef.current)?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
        return;
      }
      if (event.key !== 'Tab' || !phone.matches) return;
      const stops = panel.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], textarea');
      const first = stops[0];
      const last = stops[stops.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === panel)) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    viewport?.addEventListener('resize', fit);
    viewport?.addEventListener('scroll', fit);
    phone.addEventListener('change', fit);
    document.addEventListener('keydown', onKey);
    return () => {
      viewport?.removeEventListener('resize', fit);
      viewport?.removeEventListener('scroll', fit);
      phone.removeEventListener('change', fit);
      document.removeEventListener('keydown', onKey);
      root.style.overflow = '';
    };
  }, [open, close, follow]);

  useLayoutEffect(follow, [messages, busy, failed, open, follow]);

  // The field grows with the text, up to about five lines.
  useEffect(() => {
    const input = inputRef.current;
    if (!input) return;
    input.style.height = 'auto';
    input.style.height = `${Math.min(input.scrollHeight + 2, 128)}px`;
  }, [draft, open]);

  const greeting = t('vapi.chat2');

  // The pressed button disappears, so the focus needs a place to go. On a phone that is the window
  // itself: focusing the field would open the keyboard.
  const refocus = () => {
    const phone = window.matchMedia('(max-width: 639px)').matches;
    (phone ? panelRef.current : inputRef.current)?.focus();
  };

  const request = async (history: Message[]) => {
    const text = history[history.length - 1].text;
    const controller = new AbortController();
    abortRef.current = controller;
    followRef.current = true;
    lastTopRef.current = 0;
    setBusy(true);
    setFailed(false);
    // The first message of a session carries the greeting and what is on screen, so the assistant knows what it said and in which language.
    const input: ChatInput = sessionRef.current
      ? text
      : [{role: 'assistant', content: greeting}, ...history.map((m) => ({role: m.role, content: m.text}))];
    try {
      const answer = await streamChat({
        apiKey,
        assistantId,
        input,
        sessionId: sessionRef.current,
        signal: controller.signal,
        onSession: (id) => {
          sessionRef.current = id;
        },
        onText: (reply) => setMessages([...history, {role: 'assistant', text: reply}]),
      });
      if (!answer.trim()) throw new Error('empty answer');
    } catch (error) {
      if (controller.signal.aborted && abortRef.current !== controller) return;
      console.error('Chat error:', error);
      // The next request opens a new session with the whole conversation: the old one may have
      // expired, and it never got the unanswered message.
      sessionRef.current = undefined;
      setMessages(history);
      setFailed(true);
    }
    if (abortRef.current === controller) {
      abortRef.current = null;
      setBusy(false);
    }
  };

  const send = (value: string) => {
    const text = value.trim();
    if (!text || busy) return;
    // After a failure the unanswered message is still last: the new one joins it.
    const history: Message[] = [...messages, {role: 'user', text}];
    setMessages(history);
    setDraft('');
    void request(history);
  };

  const restart = () => {
    const running = abortRef.current;
    abortRef.current = null;
    running?.abort();
    sessionRef.current = undefined;
    setMessages([]);
    setDraft('');
    setBusy(false);
    setFailed(false);
    refocus();
  };

  if (suppressed || !armed) return null;

  const waiting = busy && messages[messages.length - 1]?.role === 'user';
  const iconButton =
    'flex h-11 w-11 items-center justify-center rounded-full text-gray-600 transition hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0086ff] dark:text-gray-300 dark:hover:bg-gray-800';
  const assistantBubble =
    'max-w-[85%] self-start whitespace-pre-wrap break-words rounded-2xl rounded-bl-md bg-gray-100 px-4 py-2.5 text-gray-900 dark:bg-gray-800 dark:text-gray-100';

  const body = (text: string) =>
    linkParts(text).map((part, index) =>
      part.href ? (
        <a
          key={index}
          href={part.href}
          target={part.href.startsWith('mailto:') ? undefined : '_blank'}
          rel="noopener"
          className="font-medium underline [overflow-wrap:anywhere] underline-offset-2"
        >
          {part.text}
        </a>
      ) : (
        <React.Fragment key={index}>{part.text}</React.Fragment>
      ),
    );

  return (
    <>
      {!open && (
        <button
          ref={launcherRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-label={t('vapi.chat1')}
          aria-haspopup="dialog"
          style={{bottom: 'calc(var(--consent-h, 0px) + env(safe-area-inset-bottom, 0px) + 1rem)'}}
          className="fixed right-4 z-40 flex h-14 min-w-14 items-center justify-center gap-2 rounded-full bg-[#0074dd] text-white shadow-lg transition hover:bg-[#005fb8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0074dd] sm:right-6 sm:px-5"
        >
          <MessageCircle className="h-6 w-6" aria-hidden="true"/>
          <span className="hidden font-semibold sm:inline">{t('vapi.chat1')}</span>
        </button>
      )}

      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-labelledby={titleId}
          tabIndex={-1}
          className="fixed inset-x-0 top-0 z-[70] flex h-[100dvh] flex-col overflow-hidden bg-white text-gray-900 outline-none dark:bg-gray-900 dark:text-gray-100 sm:inset-x-auto sm:bottom-[calc(var(--consent-h,0px)+1.5rem)] sm:right-6 sm:top-auto sm:h-[min(38rem,calc(100dvh-var(--consent-h,0px)-7rem))] sm:w-[25rem] sm:rounded-2xl sm:border sm:border-gray-200 sm:shadow-2xl sm:dark:border-gray-700"
        >
          <div
            className="flex items-center gap-1 border-b border-gray-200 pb-2 pl-4 pr-2 dark:border-gray-700"
            style={{paddingTop: 'calc(env(safe-area-inset-top, 0px) + 0.5rem)'}}
          >
            <div className="min-w-0 flex-1">
              <p id={titleId} className="truncate text-base font-semibold">Fiji Solutions</p>
              <p className="truncate text-sm text-gray-600 dark:text-gray-400">{t('vapi.subtitle')}</p>
            </div>
            {messages.length > 0 && (
              <button type="button" onClick={restart} aria-label={t('vapi.restart')} title={t('vapi.restart')} className={iconButton}>
                <RotateCcw className="h-5 w-5" aria-hidden="true"/>
              </button>
            )}
            <button type="button" onClick={close} aria-label={t('vapi.close')} title={t('vapi.close')} className={iconButton}>
              <X className="h-6 w-6" aria-hidden="true"/>
            </button>
          </div>

          <div
            ref={listRef}
            onScroll={(event) => {
              const list = event.currentTarget;
              followRef.current = list.scrollHeight - list.scrollTop - list.clientHeight < 60;
              lastTopRef.current = list.scrollTop;
            }}
            role="log"
            aria-live="polite"
            aria-busy={busy}
            className="flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain px-4 py-4 text-base leading-6"
          >
            <div className={assistantBubble}>{greeting}</div>

            {messages.length === 0 && (
              <div className="flex flex-col items-start gap-2 pt-1">
                {(['vapi.ask1', 'vapi.ask2', 'vapi.ask3'] as const).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      send(t(key));
                      refocus();
                    }}
                    className="min-h-[44px] rounded-full border border-[#0074dd] px-4 py-2 text-left text-[#005fb8] transition hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0086ff] dark:border-sky-400 dark:text-sky-300 dark:hover:bg-gray-800"
                  >
                    {t(key)}
                  </button>
                ))}
              </div>
            )}

            {messages.map((message, index) => (
              <div
                key={index}
                className={
                  message.role === 'assistant'
                    ? assistantBubble
                    : 'max-w-[85%] self-end whitespace-pre-wrap break-words rounded-2xl rounded-br-md bg-[#0074dd] px-4 py-2.5 text-white'
                }
              >
                {message.role === 'assistant' ? body(message.text) : message.text}
              </div>
            ))}

            {waiting && (
              <div className={`${assistantBubble} flex h-11 items-center gap-1.5`}>
                <span className="sr-only">{t('vapi.typing')}</span>
                {[0, 0.2, 0.4].map((delay) => (
                  <span
                    key={delay}
                    aria-hidden="true"
                    className="h-2 w-2 animate-pulse rounded-full bg-gray-500 motion-reduce:animate-none dark:bg-gray-400"
                    style={{animationDelay: `${delay}s`}}
                  />
                ))}
              </div>
            )}

            {failed && (
              <div role="alert" className="self-start rounded-2xl border border-red-300 px-4 py-3 dark:border-red-500/60">
                <p>{body(t('vapi.failed'))}</p>
                <button
                  type="button"
                  onClick={() => {
                    void request(messages);
                    refocus();
                  }}
                  className="mt-1 min-h-[44px] font-semibold text-[#005fb8] underline underline-offset-2 dark:text-sky-300"
                >
                  {t('vapi.retry')}
                </button>
              </div>
            )}
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              send(draft);
            }}
            className="flex items-end gap-2 border-t border-gray-200 px-3 pt-3 dark:border-gray-700"
            style={{paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 0.75rem)'}}
          >
            {/* text-base (16px): iOS zooms the page into any field with smaller type. */}
            <textarea
              ref={inputRef}
              rows={1}
              value={draft}
              maxLength={MAX_LENGTH}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                  event.preventDefault();
                  send(draft);
                }
              }}
              enterKeyHint="send"
              aria-label={t('vapi.placeholder')}
              placeholder={t('vapi.placeholder')}
              className="min-h-[44px] flex-1 resize-none rounded-2xl border border-gray-300 bg-white px-4 py-2.5 text-base leading-6 text-gray-900 placeholder:text-gray-500 focus:border-[#0086ff] focus:outline-none focus:ring-1 focus:ring-[#0086ff] dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-400"
            />
            <button
              type="submit"
              disabled={busy || !draft.trim()}
              aria-label={t('vapi.send')}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0074dd] text-white transition hover:bg-[#005fb8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0074dd] disabled:bg-gray-300 disabled:text-gray-600 dark:disabled:bg-gray-700 dark:disabled:text-gray-400"
            >
              <SendHorizontal className="h-5 w-5" aria-hidden="true"/>
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default VapiChatWidget;
