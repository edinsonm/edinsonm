import { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { BigButton, COLORS, Screen } from '../components/ui';
import { SONGS, Song } from '../data/content';
import { sleep, speak, stopSpeaking } from '../lib/speech';
import { record } from '../lib/progress';

export default function Canciones() {
  const [song, setSong] = useState<Song>(SONGS[0]);
  const [line, setLine] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const run = useRef(0);

  useEffect(() => () => {
    run.current++;
    stopSpeaking();
  }, []);

  const stop = () => {
    run.current++;
    stopSpeaking();
    setPlaying(false);
    setLine(-1);
  };

  const choose = (s: Song) => {
    stop();
    setSong(s);
  };

  // Frase por frase, con una pausa para que ella imite.
  const sing = async () => {
    const id = ++run.current;
    setPlaying(true);
    for (let i = 0; i < song.lines.length; i++) {
      if (run.current !== id) return;
      setLine(i);
      await speak(song.lines[i]);
      if (run.current !== id) return;
      await sleep(1800);
    }
    if (run.current !== id) return;
    record(song.id, 'heard');
    setPlaying(false);
    setLine(-1);
  };

  return (
    <Screen title="Canciones">
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabs}>
        {SONGS.map((s) => (
          <BigButton
            key={s.id}
            small
            emoji={s.emoji}
            label={s.title}
            color={s.id === song.id ? '#A8D8FF' : '#fff'}
            onPress={() => choose(s)}
          />
        ))}
      </ScrollView>
      <View style={styles.card}>
        <Text style={styles.emoji}>{song.emoji}</Text>
        {song.lines.map((l, i) => (
          <Text key={i} style={[styles.line, i === line && styles.active]}>
            {l}
          </Text>
        ))}
      </View>
      <View style={styles.footer}>
        <BigButton
          emoji={playing ? '⏹️' : '▶️'}
          label={playing ? 'Parar' : 'Cantemos juntos'}
          color={playing ? COLORS.red : COLORS.green}
          onPress={playing ? stop : sing}
        />
        <Text style={styles.note}>La app dice cada frase y espera para que tu peque la repita.</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  tabs: { paddingHorizontal: 16, gap: 10, paddingBottom: 8 },
  card: {
    flex: 1,
    margin: 16,
    backgroundColor: '#fff',
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  emoji: { fontSize: 100, marginBottom: 12 },
  line: { fontSize: 28, fontWeight: '700', color: COLORS.soft, textAlign: 'center', marginVertical: 4 },
  active: { color: COLORS.ink, fontSize: 34, fontWeight: '900' },
  footer: { paddingHorizontal: 16, paddingBottom: 16 },
  note: { textAlign: 'center', color: COLORS.soft, marginTop: 10 },
});
