export type Language = 'en' | 'el';

export interface LanguageConfig {
  code: Language;
  name: string;
  flag: string;
}

export const languages: LanguageConfig[] = [
  {code: 'en', name: 'EN', flag: '🇺🇸'},
  {code: 'el', name: 'ΕΛ', flag: '🇬🇷'}
];


export const assistantId = "d6683411-62fe-42cb-ad6f-54dc1eb9eeb7";

// Vapi PUBLIC key for the client-side voice SDK (safe to expose). Set in Vercel as
// NEXT_PUBLIC_VAPI_PUBLIC_KEY. The PRIVATE key is NEVER in the browser: the chat window calls the
// server route /api/vapi-chat, which holds VAPI_PRIVATE_KEY. (2026-12-31, after the old private key
// was hardcoded here, shipped to every visitor, and auto-revoked by Vapi.)
export const vapiPublicKey = process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY ?? "";