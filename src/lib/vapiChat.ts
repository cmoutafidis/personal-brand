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
    const take = (line: string) => {
      if (!line.startsWith('data:')) return;
      const data = line.slice(5).trim();
      if (!data || data === '[DONE]') return;
      let event: {sessionId?: string; delta?: unknown};
      try {
        event = JSON.parse(data);
      } catch {
        return;
      }
      if (event.sessionId) onSession(event.sessionId);
      if (typeof event.delta === 'string' && event.delta) {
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

const LINK = /(https?:\/\/[^\s<>()]+|(?:www\.)?fijisolutions\.net\/[^\s<>()]+|[\w.+-]+@fijisolutions\.net)/g;

/** Splits an answer into plain text and links, so a web or email address can be tapped. */
export function linkParts(text: string): {text: string; href?: string}[] {
  const parts: {text: string; href?: string}[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    const found = match[0].replace(/[.,;:!?·»"'*\]]+$/, '');
    const start = match.index ?? 0;
    if (start > last) parts.push({text: text.slice(last, start)});
    const href = found.includes('@') && !found.startsWith('http')
      ? `mailto:${found}`
      : found.startsWith('http') ? found : `https://${found}`;
    parts.push({text: found.replace(/^https?:\/\/(www\.)?/, ''), href});
    last = start + found.length;
  }
  if (last < text.length) parts.push({text: text.slice(last)});
  return parts;
}
