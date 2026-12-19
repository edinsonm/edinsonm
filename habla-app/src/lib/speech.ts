import * as Speech from 'expo-speech';
import { setAudioModeAsync } from 'expo-audio';

// Voz lenta y algo aguda: más fácil de imitar para un niño pequeño.
const BASE = { language: 'es-MX', pitch: 1.15 } as const;

export async function speak(text: string, slow = true): Promise<void> {
  try {
    await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true });
  } catch {}
  await Speech.stop();
  return new Promise<void>((resolve) => {
    Speech.speak(text, {
      ...BASE,
      rate: slow ? 0.6 : 0.85,
      onDone: () => resolve(),
      onStopped: () => resolve(),
      onError: () => resolve(),
    });
  });
}

export function stopSpeaking() {
  return Speech.stop();
}

export const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export const PRAISE = ['¡Muy bien!', '¡Qué bien lo hiciste!', '¡Bravo!', '¡Eso es!', '¡Genial!'];
export const pickPraise = () => PRAISE[Math.floor(Math.random() * PRAISE.length)];
