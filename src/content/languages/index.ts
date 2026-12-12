import type { LanguageDef } from '../../types';

/**
 * Catálogo de idiomas (datos, independiente de la interfaz).
 * Agregar un idioma aquí no requiere tocar ningún componente:
 * los cursos se definen por combinación origen→destino en content/courses.
 */
export const LANGUAGES: LanguageDef[] = [
  { code: 'es', nameNative: 'Español', flag: '🇪🇸', dir: 'ltr', voice: 'es-ES', hasTts: true },
  { code: 'en', nameNative: 'English', flag: '🇬🇧', dir: 'ltr', voice: 'en-US', hasTts: true },
  { code: 'it', nameNative: 'Italiano', flag: '🇮🇹', dir: 'ltr', voice: 'it-IT', hasTts: true },
  { code: 'fr', nameNative: 'Français', flag: '🇫🇷', dir: 'ltr', voice: 'fr-FR', hasTts: true },
  { code: 'de', nameNative: 'Deutsch', flag: '🇩🇪', dir: 'ltr', voice: 'de-DE', hasTts: true },
  { code: 'pt', nameNative: 'Português', flag: '🇵🇹', dir: 'ltr', voice: 'pt-PT', hasTts: true },
  // El latín no tiene voces de síntesis fiables en los navegadores: se aprende
  // con lectura, escritura y comprensión, sin depender del TTS.
  { code: 'la', nameNative: 'Lingua Latina', flag: '🏛️', dir: 'ltr', voice: 'la', hasTts: false },
  { code: 'fi', nameNative: 'Suomi', flag: '🇫🇮', dir: 'ltr', voice: 'fi-FI', hasTts: true },
  { code: 'no', nameNative: 'Norsk', flag: '🇳🇴', dir: 'ltr', voice: 'nb-NO', hasTts: true },
  { code: 'sv', nameNative: 'Svenska', flag: '🇸🇪', dir: 'ltr', voice: 'sv-SE', hasTts: true },
  { code: 'da', nameNative: 'Dansk', flag: '🇩🇰', dir: 'ltr', voice: 'da-DK', hasTts: true },
  { code: 'nl', nameNative: 'Nederlands', flag: '🇳🇱', dir: 'ltr', voice: 'nl-NL', hasTts: true },
  { code: 'pl', nameNative: 'Polski', flag: '🇵🇱', dir: 'ltr', voice: 'pl-PL', hasTts: true },
  { code: 'cs', nameNative: 'Čeština', flag: '🇨🇿', dir: 'ltr', voice: 'cs-CZ', hasTts: true },
  { code: 'el', nameNative: 'Ελληνικά', flag: '🇬🇷', dir: 'ltr', voice: 'el-GR', hasTts: true },
  { code: 'tr', nameNative: 'Türkçe', flag: '🇹🇷', dir: 'ltr', voice: 'tr-TR', hasTts: true },
  { code: 'ru', nameNative: 'Русский', flag: '🇷🇺', dir: 'ltr', voice: 'ru-RU', hasTts: true },
  { code: 'uk', nameNative: 'Українська', flag: '🇺🇦', dir: 'ltr', voice: 'uk-UA', hasTts: true },
  { code: 'ja', nameNative: '日本語', flag: '🇯🇵', dir: 'ltr', voice: 'ja-JP', hasTts: true },
  { code: 'ko', nameNative: '한국어', flag: '🇰🇷', dir: 'ltr', voice: 'ko-KR', hasTts: true },
  { code: 'zh', nameNative: '中文 (普通话)', flag: '🇨🇳', dir: 'ltr', voice: 'zh-CN', hasTts: true },
  { code: 'ar', nameNative: 'العربية', flag: '🇸🇦', dir: 'rtl', voice: 'ar-SA', hasTts: true },
  { code: 'he', nameNative: 'עברית', flag: '🇮🇱', dir: 'rtl', voice: 'he-IL', hasTts: true },
  { code: 'hi', nameNative: 'हिन्दी', flag: '🇮🇳', dir: 'ltr', voice: 'hi-IN', hasTts: true },
  { code: 'id', nameNative: 'Bahasa Indonesia', flag: '🇮🇩', dir: 'ltr', voice: 'id-ID', hasTts: true },
  { code: 'vi', nameNative: 'Tiếng Việt', flag: '🇻🇳', dir: 'ltr', voice: 'vi-VN', hasTts: true },
  { code: 'th', nameNative: 'ไทย', flag: '🇹🇭', dir: 'ltr', voice: 'th-TH', hasTts: true },
  { code: 'ro', nameNative: 'Română', flag: '🇷🇴', dir: 'ltr', voice: 'ro-RO', hasTts: true },
  { code: 'hu', nameNative: 'Magyar', flag: '🇭🇺', dir: 'ltr', voice: 'hu-HU', hasTts: true },
  { code: 'is', nameNative: 'Íslenska', flag: '🇮🇸', dir: 'ltr', voice: 'is-IS', hasTts: true },
  { code: 'ca', nameNative: 'Català', flag: '🇪🇸', dir: 'ltr', voice: 'ca-ES', hasTts: true },
];

/** Idiomas más populares primero en los selectores. */
export const POPULAR_CODES = ['es', 'en', 'it', 'fr', 'de', 'pt', 'la', 'ja', 'zh', 'ko', 'ru', 'ar', 'nl', 'pl', 'tr'];

export function getLanguage(code: string): LanguageDef | undefined {
  return LANGUAGES.find((l) => l.code === code);
}

export function popularLanguages(): LanguageDef[] {
  const popular = POPULAR_CODES.map((c) => getLanguage(c)).filter((l): l is LanguageDef => !!l);
  const rest = LANGUAGES.filter((l) => !POPULAR_CODES.includes(l.code));
  return [...popular, ...rest];
}
