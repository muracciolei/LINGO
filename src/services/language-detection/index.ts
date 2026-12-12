import type { UILang } from '../../types';
import { isUILang } from '../../core/i18n';

const LS_KEY = 'lingo:ui-lang';

/**
 * Detecta el idioma de la interfaz a partir de navigator.languages /
 * navigator.language. Solo acepta los 6 idiomas soportados; el resto cae en inglés.
 */
export function detectUILanguage(): UILang {
  const candidates: string[] = [
    ...(typeof navigator !== 'undefined' ? (navigator.languages ?? []) : []),
    ...(typeof navigator !== 'undefined' && navigator.language ? [navigator.language] : []),
  ];
  for (const raw of candidates) {
    const base = raw.toLowerCase().split('-')[0];
    if (isUILang(base)) return base;
  }
  return 'en';
}

/** Preferencia guardada (manual) o detección automática. */
export function resolveUILanguage(): UILang {
  try {
    const saved = localStorage.getItem(LS_KEY);
    if (saved && isUILang(saved)) return saved;
  } catch {
    /* localStorage no disponible */
  }
  return detectUILanguage();
}

export function persistUILanguage(lang: UILang): void {
  try {
    localStorage.setItem(LS_KEY, lang);
  } catch {
    /* sin persistencia */
  }
}
