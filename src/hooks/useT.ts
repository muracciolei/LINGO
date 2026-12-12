import { useCallback } from 'react';
import { translate } from '../core/i18n';
import { useAppStore } from '../store';

/** Hook de traducciones: t('clave', {vars}) reactivo al idioma de interfaz activo. */
export function useT() {
  const lang = useAppStore((s) => s.uiLang);
  return useCallback(
    (key: string, vars?: Record<string, string | number>) => translate(lang, key, vars),
    [lang],
  );
}
