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

// Vapi PUBLIC key, origin-locked to this site. Used client-side by BOTH the voice SDK and the chat
// window — Vapi's /chat/web endpoint authenticates with the PUBLIC key (the private key is rejected
// there). Comes from NEXT_PUBLIC_VAPI_PUBLIC_KEY, never hardcoded here: the key previously committed
// in this file was the one Vapi revoked for being exposed. (2026-12-31)
export const vapiPublicKey = process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY ?? "";