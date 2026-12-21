import { useCallback, useRef, useState } from 'react';
import {
  RecordingPresets,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  useAudioRecorder,
} from 'expo-audio';

export type AttemptResult = 'voice' | 'silence' | 'denied' | 'error';

/**
 * Detecta si la niña hizo un sonido/intento de voz (no reconoce palabras: el
 * reconocimiento de voz no es fiable con niños de 2 años). Mide el volumen del
 * micrófono y celebra el esfuerzo.
 */
export function useVoiceAttempt(maxMs = 6000) {
  const recorder = useAudioRecorder({ ...RecordingPresets.LOW_QUALITY, isMeteringEnabled: true });
  const [listening, setListening] = useState(false);
  const busy = useRef(false);

  const listen = useCallback(async (onStart?: () => void): Promise<AttemptResult> => {
    while (busy.current) await new Promise((r) => setTimeout(r, 100));
    busy.current = true;
    try {
      const perm = await requestRecordingPermissionsAsync();
      if (!perm.granted) return 'denied';
      await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
      await recorder.prepareToRecordAsync();
      recorder.record();
      setListening(true);
      onStart?.();

      const samples: number[] = [];
      const start = Date.now();
      let loud = 0;
      let result: AttemptResult = 'silence';
      while (Date.now() - start < maxMs) {
        await new Promise((r) => setTimeout(r, 100));
        const m = recorder.getStatus().metering;
        if (typeof m !== 'number') continue;
        samples.push(m);
        // Ruido de fondo = promedio de los primeros ~0.5 s.
        if (samples.length <= 5) continue;
        const base = samples.slice(0, 5).reduce((a, b) => a + b, 0) / 5;
        const threshold = Math.max(-35, base + 12);
        loud = m > threshold ? loud + 1 : 0;
        if (loud >= 3) {
          result = 'voice';
          break;
        }
      }
      await recorder.stop();
      return result;
    } catch {
      try {
        await recorder.stop();
      } catch {}
      return 'error';
    } finally {
      setListening(false);
      busy.current = false;
      try {
        await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true });
      } catch {}
    }
  }, [recorder, maxMs]);

  return { listen, listening };
}
