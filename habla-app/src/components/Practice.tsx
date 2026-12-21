import { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { BigButton, COLORS } from './ui';
import { speak, stopSpeaking } from '../lib/speech';
import { record } from '../lib/progress';
import { useVoiceAttempt } from '../lib/useVoiceAttempt';

export type PracticeItem = {
  id: string;
  emoji: string;
  title: string; // texto grande
  hint?: string; // sílabas
  say: string; // lo que dice la app
};

const LISTEN_MS = 6000;
const NAME = 'Shani';

type Phase = 'speaking' | 'listening' | 'success' | 'retry' | 'denied';

export function Practice({ items, color }: { items: PracticeItem[]; color: string }) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>('speaking');
  const { listen } = useVoiceAttempt(LISTEN_MS);
  const bounce = useRef(new Animated.Value(1)).current;
  const bar = useRef(new Animated.Value(0)).current;
  const run = useRef(0); // invalida ciclos antiguos al cambiar de tarjeta o salir
  const item = items[index];

  const pulse = useCallback(() => {
    bounce.setValue(0.85);
    Animated.spring(bounce, { toValue: 1, friction: 3, useNativeDriver: true }).start();
  }, [bounce]);

  // Ciclo: dice la palabra → "ahora repítela" → barra + micrófono →
  // éxito (permite continuar) o "vamos a intentar de nuevo" y vuelve a empezar.
  const cycle = useCallback(async () => {
    const id = ++run.current;
    const alive = () => run.current === id;
    while (alive()) {
      bar.stopAnimation();
      bar.setValue(0);
      setPhase('speaking');
      pulse();
      record(item.id, 'heard');
      await speak(item.say);
      if (!alive()) return;
      await speak(`Ahora repítela, ${NAME}`);
      if (!alive()) return;

      setPhase('listening');
      const res = await listen(() =>
        Animated.timing(bar, {
          toValue: 1,
          duration: LISTEN_MS,
          easing: Easing.linear,
          useNativeDriver: false,
        }).start(),
      );
      bar.stopAnimation();
      if (!alive()) return;

      if (res === 'denied') return setPhase('denied');
      if (res === 'voice') {
        setPhase('success');
        record(item.id, 'tried');
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
        pulse();
        await speak(`¡Muy bien, ${NAME}!`, false);
        return;
      }
      setPhase('retry');
      await speak(`Vamos a intentar de nuevo, ${NAME}`);
    }
  }, [item, listen, bar, pulse]);

  useEffect(() => {
    const t = setTimeout(cycle, 400);
    return () => {
      clearTimeout(t);
      run.current++;
      stopSpeaking();
    };
  }, [cycle]);

  const next = () => setIndex((i) => (i + 1) % items.length);

  const barWidth = bar.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });
  const canContinue = phase === 'success';

  return (
    <View style={styles.wrap}>
      <Pressable onPress={cycle} style={[styles.card, { backgroundColor: color }]}>
        <Animated.Text style={[styles.emoji, { transform: [{ scale: bounce }] }]}>
          {item.emoji}
        </Animated.Text>
        <Text style={styles.word}>{item.title}</Text>
        {item.hint ? <Text style={styles.hint}>{item.hint}</Text> : null}
      </Pressable>

      <Text style={styles.feedback}>
        {phase === 'speaking' && '👂 Escucha…'}
        {phase === 'listening' && `🎤 ¡Ahora tú, ${NAME}!`}
        {phase === 'success' && `⭐ ¡Muy bien, ${NAME}!`}
        {phase === 'retry' && '🙂 Vamos otra vez'}
        {phase === 'denied' && 'Activa el micrófono en Ajustes'}
      </Text>

      <View style={styles.track}>
        <Animated.View
          style={[
            styles.fill,
            { width: barWidth, backgroundColor: phase === 'listening' ? COLORS.red : COLORS.green },
          ]}
        />
      </View>

      <BigButton
        emoji="➡️"
        label="Siguiente"
        color={canContinue ? COLORS.green : '#E5E0EC'}
        onPress={() => canContinue && next()}
        style={{ ...styles.next, opacity: canContinue ? 1 : 0.5 }}
      />
      <Pressable onPress={next} hitSlop={12} style={styles.skip}>
        <Text style={styles.skipTxt}>Saltar (adultos)</Text>
      </Pressable>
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
  feedback: { fontSize: 26, fontWeight: '800', color: COLORS.ink, marginTop: 12, height: 36 },
  track: {
    width: '100%',
    height: 20,
    borderRadius: 10,
    backgroundColor: '#E5E0EC',
    overflow: 'hidden',
    marginVertical: 10,
  },
  fill: { height: '100%', borderRadius: 10 },
  next: { width: '100%', minHeight: 80 },
  skip: { padding: 8, marginTop: 4 },
  skipTxt: { color: COLORS.soft, fontSize: 13 },
  counter: { color: COLORS.soft, fontWeight: '700' },
});
