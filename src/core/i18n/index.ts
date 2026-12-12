import type { UILang } from '../../types';
import { UI_LANGS } from '../../types';
import es from '../../locales/es.json';
import en from '../../locales/en.json';
import it from '../../locales/it.json';
import fr from '../../locales/fr.json';
import de from '../../locales/de.json';
import pt from '../../locales/pt.json';

const catalogs: Record<UILang, Record<string, string>> = { es, en, it, fr, de, pt };

export function isUILang(code: string): code is UILang {
  return (UI_LANGS as string[]).includes(code);
}

/** Traduce una clave con fallback a inglés y, si no existe, a la propia clave. */
export function translate(
  lang: UILang,
  key: string,
  vars?: Record<string, string | number>,
): string {
  const catalog = catalogs[lang] ?? catalogs.en;
  let s = catalog[key] ?? catalogs.en[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
  }
  return s;
}

export { catalogs };
