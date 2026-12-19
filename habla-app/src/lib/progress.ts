import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';

const KEY = 'hablemos:progress:v1';

export type WordStat = { heard: number; tried: number; known: boolean; last?: string };
export type DayStat = { heard: number; tried: number };
export type Progress = {
  words: Record<string, WordStat>;
  days: Record<string, DayStat>;
};

const EMPTY: Progress = { words: {}, days: {} };

export const todayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export async function loadProgress(): Promise<Progress> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? { ...EMPTY, ...JSON.parse(raw) } : { words: {}, days: {} };
  } catch {
    return { words: {}, days: {} };
  }
}

async function save(p: Progress) {
  await AsyncStorage.setItem(KEY, JSON.stringify(p));
}

// "heard": la app dijo la palabra. "tried": ella hizo un intento de voz.
export async function record(id: string, kind: 'heard' | 'tried') {
  const p = await loadProgress();
  const w = p.words[id] ?? { heard: 0, tried: 0, known: false };
  w[kind] += 1;
  w.last = todayKey();
  p.words[id] = w;
  const d = p.days[todayKey()] ?? { heard: 0, tried: 0 };
  d[kind] += 1;
  p.days[todayKey()] = d;
  await save(p);
}

export async function setKnown(id: string, known: boolean) {
  const p = await loadProgress();
  const w = p.words[id] ?? { heard: 0, tried: 0, known: false };
  w.known = known;
  p.words[id] = w;
  await save(p);
}

export async function resetProgress() {
  await AsyncStorage.removeItem(KEY);
}

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(EMPTY);
  const [loading, setLoading] = useState(true);
  const reload = useCallback(async () => {
    setProgress(await loadProgress());
    setLoading(false);
  }, []);
  useEffect(() => {
    reload();
  }, [reload]);
  return { progress, loading, reload };
}
