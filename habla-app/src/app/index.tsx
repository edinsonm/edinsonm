import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { BigButton, COLORS, Screen } from '../components/ui';

export default function Home() {
  const [gate, setGate] = useState(false);
  const [{ a, b }] = useState(() => ({
    a: 3 + Math.floor(Math.random() * 6),
    b: 3 + Math.floor(Math.random() * 6),
  }));
  const [answer, setAnswer] = useState('');

  const options = Array.from(new Set([a + b, a + b + 2, a + b - 3, a + b + 4])).sort(
    (x, y) => ((x * 7) % 5) - ((y * 7) % 5),
  );

  const choose = (n: number) => {
    if (n === a + b) {
      setGate(false);
      setAnswer('');
      router.push('/padres');
    } else {
      setAnswer('Intenta otra vez');
    }
  };

  return (
    <Screen back={false}>
      <View style={styles.wrap}>
        <Text style={styles.hello}>Habla con Shani 👋</Text>
        <View style={styles.grid}>
          <BigButton
            emoji="🗣️"
            label="Palabras"
            color="#FFB3C7"
            onPress={() => router.push('/palabras')}
            style={styles.tile}
          />
          <BigButton
            emoji="🐶"
            label="Sonidos"
            color="#FFD98A"
            onPress={() => router.push('/sonidos')}
            style={styles.tile}
          />
          <BigButton
            emoji="🎵"
            label="Canciones"
            color="#A8D8FF"
            onPress={() => router.push('/canciones')}
            style={styles.tile}
          />
        </View>
        <Pressable onPress={() => setGate(true)} style={styles.parents} hitSlop={12}>
          <Text style={styles.parentsTxt}>🔒 Papás</Text>
        </Pressable>
      </View>

      <Modal visible={gate} transparent animationType="fade" onRequestClose={() => setGate(false)}>
        <View style={styles.backdrop}>
          <View style={styles.modal}>
            <Text style={styles.q}>Solo para adultos</Text>
            <Text style={styles.q2}>
              ¿Cuánto es {a} + {b}?
            </Text>
            <View style={styles.opts}>
              {options.map((n) => (
                <Pressable key={n} style={styles.opt} onPress={() => choose(n)}>
                  <Text style={styles.optTxt}>{n}</Text>
                </Pressable>
              ))}
            </View>
            <Text style={styles.err}>{answer}</Text>
            <Pressable onPress={() => setGate(false)}>
              <Text style={styles.cancel}>Cancelar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, padding: 20 },
  hello: { fontSize: 34, fontWeight: '900', color: COLORS.ink, textAlign: 'center', marginVertical: 12 },
  grid: { flex: 1, gap: 16, justifyContent: 'center' },
  tile: { flex: 1 },
  parents: { alignSelf: 'center', padding: 12, marginTop: 8 },
  parentsTxt: { color: COLORS.soft, fontWeight: '700', fontSize: 16 },
  backdrop: { flex: 1, backgroundColor: '#0008', alignItems: 'center', justifyContent: 'center' },
  modal: { backgroundColor: '#fff', borderRadius: 24, padding: 24, width: '85%', alignItems: 'center' },
  q: { fontSize: 18, color: COLORS.soft, fontWeight: '700' },
  q2: { fontSize: 32, fontWeight: '900', color: COLORS.ink, marginVertical: 12 },
  opts: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center' },
  opt: { backgroundColor: COLORS.bg, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 22 },
  optTxt: { fontSize: 24, fontWeight: '800', color: COLORS.ink },
  err: { color: COLORS.red, marginTop: 10, height: 22, fontWeight: '700' },
  cancel: { color: COLORS.soft, fontSize: 16, padding: 8 },
});
