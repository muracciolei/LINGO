import { getLanguage } from '../../content/languages';

/**
 * Servicio de audio basado en Web Speech API (speechSynthesis).
 * No depende de SpeechRecognition: su soporte varía entre navegadores,
 * así que nunca se afirma que una pronunciación es "correcta" sin mecanismo fiable.
 */

let cachedVoice: SpeechSynthesisVoice | null = null;

export function ttsSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

function pickVoice(voiceCode: string): SpeechSynthesisVoice | null {
  if (!ttsSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  const exact = voices.find((v) => v.lang === voiceCode);
  if (exact) return exact;
  const base = voiceCode.split('-')[0];
  return voices.find((v) => v.lang.toLowerCase().startsWith(base)) ?? null;
}

/** Habla un texto en el idioma indicado. rate < 1 = lento. */
export function speak(text: string, langCode: string, slow = false): void {
  if (!ttsSupported()) return;
  try {
    window.speechSynthesis.cancel();
    const voice = getLanguage(langCode)?.voice ?? langCode;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = voice;
    utter.rate = slow ? 0.6 : 1;
    const v = pickVoice(voice);
    if (v) utter.voice = v;
    if (!cachedVoice && v) cachedVoice = v;
    window.speechSynthesis.speak(utter);
  } catch {
    /* audio no disponible: el ejercicio sigue funcionando sin él */
  }
}

export function stopSpeaking(): void {
  if (ttsSupported()) window.speechSynthesis.cancel();
}

// Las voces se cargan de forma asíncrona en algunos navegadores.
if (ttsSupported()) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };
}
