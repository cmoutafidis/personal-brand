import {assistantId} from '@/types/language';

// The chat window's one network call now lands here instead of api.vapi.ai, so the Vapi PRIVATE key
// never reaches the browser. This server route adds the key (VAPI_PRIVATE_KEY, server-only) and the
// assistant id, forwards to Vapi's web chat endpoint, and streams the answer straight back.
// Added 2026-12-31 after the old private key was hardcoded in the client bundle and auto-revoked.
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const VAPI_CHAT_URL = 'https://api.vapi.ai/chat/web';

export async function POST(request: Request): Promise<Response> {
  const key = process.env.VAPI_PRIVATE_KEY;
  if (!key) return new Response('Chat is not configured.', {status: 503});

  let body: {input?: unknown; sessionId?: unknown};
  try {
    body = await request.json();
  } catch {
    return new Response('Bad request.', {status: 400});
  }
  const {input, sessionId} = body;
  if (input === undefined || input === null) return new Response('Bad request.', {status: 400});

  let upstream: Response;
  try {
    upstream = await fetch(VAPI_CHAT_URL, {
      method: 'POST',
      headers: {Authorization: `Bearer ${key}`, 'Content-Type': 'application/json'},
      body: JSON.stringify({
        assistantId,
        input,
        stream: true,
        ...(typeof sessionId === 'string' && sessionId ? {sessionId} : {}),
      }),
      signal: request.signal,
    });
  } catch {
    return new Response('Upstream unavailable.', {status: 502});
  }

  if (!upstream.ok || !upstream.body) {
    return new Response(`Vapi answered ${upstream.status}`, {status: 502});
  }

  return new Response(upstream.body, {
    status: 200,
    headers: {
      'Content-Type': upstream.headers.get('Content-Type') ?? 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      'X-Accel-Buffering': 'no',
    },
  });
}
