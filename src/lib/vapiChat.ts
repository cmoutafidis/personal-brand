// The one call the chat window makes: Vapi's web chat endpoint, answered as a stream of small pieces.
// Added 2026-12-28 with the site's own chat window (VapiChatWidget.tsx).

export type ChatInput = string | {role: 'user' | 'assistant'; content: string}[];

interface StreamOptions {
  apiKey: string;
  assistantId: string;
  input: ChatInput;
  sessionId?: string;
  signal: AbortSignal;
  onSession: (id: string) => void;
  /** Called with the whole answer so far. */
  onText: (text: string) => void;
}

// No piece for this long means no answer: the visitor sees the error with the email address.
const SILENCE_MS = 30_000;

export async function streamChat(options: StreamOptions): Promise<string> {
  const {apiKey, assistantId, input, sessionId, signal, onSession, onText} = options;
  const silence = new AbortController();
  let timer = setTimeout(() => silence.abort(), SILENCE_MS);
  const stop = () => silence.abort();
  signal.addEventListener('abort', stop);
  try {
    // /chat/web authenticates with the Vapi PUBLIC key, sent from the browser — the supported pattern
    // for web chat (the private key is rejected here). The key is origin-locked to this site and comes
    // from NEXT_PUBLIC_VAPI_PUBLIC_KEY; it is NOT hardcoded in the repo. The old key committed here was
    // the one Vapi revoked. (2026-12-31)
    const response = await fetch('https://api.vapi.ai/chat/web', {
      method: 'POST',
      headers: {Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json'},
      body: JSON.stringify({assistantId, input, stream: true, ...(sessionId ? {sessionId} : {})}),
      signal: silence.signal,
    });
    if (!response.ok || !response.body) throw new Error(`Vapi answered ${response.status}`);

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let text = '';
    let path = '';
    const take = (line: string) => {
      if (!line.startsWith('data:')) return;
      const data = line.slice(5).trim();
      if (!data || data === '[DONE]') return;
      let event: {sessionId?: string; path?: string; delta?: unknown};
      try {
        event = JSON.parse(data);
      } catch {
        return;
      }
      if (event.sessionId) onSession(event.sessionId);
      // Only the answer itself: tool calls stream their arguments, a visitor's email among them, on
      // other paths. A second message in the same answer starts a new paragraph.
      if (typeof event.delta === 'string' && event.delta && event.path?.endsWith('.content')) {
        if (text && event.path !== path) text += '\n\n';
        path = event.path;
        text += event.delta;
        if (!signal.aborted) onText(text);
      }
    };
    for (;;) {
      const {done, value} = await reader.read();
      clearTimeout(timer);
      if (done) break;
      timer = setTimeout(() => silence.abort(), SILENCE_MS);
      buffer += decoder.decode(value, {stream: true});
      const lines = buffer.split('\n');
      buffer = lines.pop() ?? '';
      lines.forEach(take);
    }
    take(buffer);
    return text;
  } finally {
    clearTimeout(timer);
    signal.removeEventListener('abort', stop);
  }
}

const LINK =
  /\[([^\]\n]+)\]\(((?:https?:\/\/|mailto:)[^\s)]+)\)|https?:\/\/[^\s<>()”…—]+|(?:www\.)?fijisolutions\.net\/[^\s<>()”…—]+|[\w.+-]+@fijisolutions\.net/g;
// Punctuation after an address, with the Greek question mark (U+037E) and ano teleia (U+0387).
const TRAILING = /[.,;:!?·»"'’*\]\u037e\u0387]+$/;

const shown = (address: string) => address.replace(/^(?:https?:\/\/(?:www\.)?|mailto:)/, '');

/** Splits an answer into plain text and links, so a web or email address can be tapped. */
export function linkParts(answer: string): {text: string; href?: string}[] {
  const text = answer.replace(/\*\*(.+?)\*\*/g, '$1');
  const parts: {text: string; href?: string}[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    const start = match.index ?? 0;
    if (start > last) parts.push({text: text.slice(last, start)});
    if (match[2]) {
      parts.push({text: shown(match[1]), href: match[2]});
      last = start + match[0].length;
      continue;
    }
    const found = match[0].replace(TRAILING, '');
    const href = found.startsWith('http') ? found : found.includes('@') ? `mailto:${found}` : `https://${found}`;
    parts.push({text: shown(found), href});
    last = start + found.length;
  }
  if (last < text.length) parts.push({text: text.slice(last)});
  return parts;
}
