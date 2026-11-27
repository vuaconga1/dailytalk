/**
 * Fixed TTS voices for WeWIN DailyTalk (never browser SpeechSynthesis).
 * Kokoro when TTS_BASE_URL is set; otherwise OpenAI TTS voice ids.
 */
export const WEWIN_VOICES = {
  kokoro: { female: "af_heart", male: "am_michael" },
  openai: { female: "nova", male: "onyx" },
} as const;

/** @deprecated Prefer resolveWeWinVoice(); kept for older imports. */
export const WEWIN_VOICES_LEGACY = {
  female: WEWIN_VOICES.kokoro.female,
  male: WEWIN_VOICES.kokoro.male,
} as const;

export const WEWIN_MODULE_META: Record<string, { en: string; vi: string }> = {
  school: { en: "School English", vi: "Trường học" },
  healthcare: { en: "Healthcare English", vi: "Y tế" },
  sales: { en: "Sales English", vi: "Tư vấn bán hàng" },
  business: { en: "Business English", vi: "CEO gặp khách hàng" },
  logistics: { en: "Logistics English", vi: "Logistics" },
  legal: { en: "Legal English", vi: "Luật" },
  spa: { en: "Spa and Clinic English", vi: "Spa & Clinic" },
  dental: { en: "Dental English", vi: "Dental Clinic" },
};

/** Map PDF module header fragment → module id. */
export const WEWIN_MODULE_FROM_HEADER: { match: RegExp; id: string }[] = [
  { match: /Trường học/i, id: "school" },
  { match: /Y tế/i, id: "healthcare" },
  { match: /Tư vấn bán hàng/i, id: "sales" },
  { match: /CEO gặp khách hàng/i, id: "business" },
  { match: /Logistics/i, id: "logistics" },
  { match: /Luật/i, id: "legal" },
  { match: /Spa\s*&\s*Clinic/i, id: "spa" },
  { match: /Dental Clinic/i, id: "dental" },
];
