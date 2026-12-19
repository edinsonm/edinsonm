import { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { BigButton, COLORS } from './ui';
import { pickPraise, sleep, speak, stopSpeaking } from '../lib/speech';
import { record } from '../lib/progress';
import { useVoiceAttempt } from '../lib/useVoiceAttempt';

export type PracticeItem = {
  id: string;
  emoji: string;
  title: string; // texto grande
  hint?: string; // sílabas
  say: string; // lo que dice la app
  prompt?: string; // frase para invitarla a repetir
};

type Feedback = 'idle' | 'listening' | 'good' | 'again' | 'denied';

export function Practice({ items, color }: { items: PracticeItem[]; color: string }) {
  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState<Feedback>('idle');
  const { listen, listening } = useVoiceAttempt();
  const bounce = useRef(new Animated.Value(1)).current;
  const alive = useRef(true);
  const item = items[index];

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      stopSpeaking();
    };
  }, []);

  const pulse = useCallback(() => {
    bounce.setValue(0.85);
    Animated.spring(bounce, { toValue: 1, friction: 3, useNativeDriver: true }).start();
  }, [bounce]);

  const hear = useCallback(async () => {
    pulse();
    setFeedback('idle');
    record(item.id, 'heard');
    await speak(item.say);
  }, [item, pulse]);

  // Al cambiar de tarjeta, la app dice la palabra automáticamente.
  useEffect(() => {
    setFeedback('idle');
    const t = setTimeout(() => {
      if (alive.current) hear();
    }, 350);
    return () => clearTimeout(t);
  }, [index]); // eslint-disable-line react-hooks/exhaustive-deps

  const tryIt = useCallback(async () => {
    await stopSpeaking();
    setFeedback('listening');
    const res = await listen();
    if (!alive.current) return;
    if (res === 'denied') return setFeedback('denied');
    if (res === 'voice') {
      setFeedback('good');
      record(item.id, 'tried');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      pulse();
      await speak(pickPraise(), false);
    } else {
      setFeedback('again');
      await speak(item.prompt ?? `Dilo conmigo: ${item.say}`);
    }
  }, [item, listen, pulse]);

  const go = (d: number) => setIndex((i) => (i + d + items.length) % items.length);

  return (
    <View style={styles.wrap}>
      <Pressable onPress={hear} style={[styles.card, { backgroundColor: color }]}>
        <Animated.Text style={[styles.emoji, { transform: [{ scale: bounce }] }]}>
          {item.emoji}
        </Animated.Text>
        <Text style={styles.word}>{item.title}</Text>
        {item.hint ? <Text style={styles.hint}>{item.hint}</Text> : null}
        <Text style={styles.tap}>👆 Toca para escuchar</Text>
      </Pressable>

      <Text style={styles.feedback}>
        {feedback === 'listening' && '🎤 Te escucho…'}
        {feedback === 'good' && '⭐ ¡Muy bien!'}
        {feedback === 'again' && '🙂 ¡Inténtalo otra vez!'}
        {feedback === 'denied' && 'Activa el micrófono en Ajustes'}
        {feedback === 'idle' && ' '}
      </Text>

      <View style={styles.row}>
        <BigButton small emoji="◀️" color="#fff" onPress={() => go(-1)} style={styles.nav} />
        <BigButton
          emoji={listening ? '🎙️' : '🎤'}
          label={listening ? 'Escuchando' : '¡Ahora tú!'}
          color={listening ? COLORS.red : COLORS.green}
          onPress={tryIt}
          style={styles.mic}
        />
        <BigButton small emoji="▶️" color="#fff" onPress={() => go(1)} style={styles.nav} />
      </View>
      <Text style={styles.counter}>
        {index + 1} / {items.length}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, padding: 16, alignItems: 'center' },
  card: {
    width: '100%',
    flex: 1,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  emoji: { fontSize: 150 },
  word: { fontSize: 52, fontWeight: '900', color: COLORS.ink, marginTop: 8 },
  hint: { fontSize: 28, color: COLORS.ink, opacity: 0.6, fontWeight: '700' },
  tap: { marginTop: 16, fontSize: 16, color: COLORS.ink, opacity: 0.6 },
  feedback: { fontSize: 26, fontWeight: '800', color: COLORS.ink, marginVertical: 10, height: 36 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, width: '100%' },
  nav: { width: 72 },
  mic: { flex: 1 },
  counter: { marginTop: 8, color: COLORS.soft, fontWeight: '700' },
});
