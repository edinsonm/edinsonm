import { useCallback, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { COLORS, Screen } from '../components/ui';
import { CATEGORIES, TIPS, WORDS } from '../data/content';
import { Progress, loadProgress, resetProgress, setKnown, todayKey } from '../lib/progress';

function lastDays(n: number) {
  const out: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    out.push(todayKey(d));
  }
  return out;
}

export default function Padres() {
  const [p, setP] = useState<Progress>({ words: {}, days: {} });

  const reload = useCallback(() => {
    loadProgress().then(setP);
  }, []);
  useFocusEffect(reload);

  const days = lastDays(7);
  const max = Math.max(1, ...days.map((d) => p.days[d]?.tried ?? 0));
  const known = WORDS.filter((w) => p.words[w.id]?.known).length;
  const totalTried = Object.values(p.days).reduce((a, d) => a + d.tried, 0);
  const practice = WORDS.map((w) => ({ w, s: p.words[w.id] }))
    .filter((x) => x.s && !x.s.known && x.s.heard > 0)
    .sort((a, b) => b.s.heard - a.s.heard)
    .slice(0, 5);

  const toggle = async (id: string, v: boolean) => {
    await setKnown(id, v);
    reload();
  };

  const reset = () =>
    Alert.alert('Borrar progreso', '¿Seguro? Esto no se puede deshacer.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Borrar',
        style: 'destructive',
        onPress: async () => {
          await resetProgress();
          reload();
        },
      },
    ]);

  return (
    <Screen title="Panel para papás">
      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.stats}>
          <Stat n={known} label="palabras que ya dice" />
          <Stat n={totalTried} label="intentos en total" />
          <Stat n={p.days[todayKey()]?.tried ?? 0} label="intentos hoy" />
        </View>

        <Text style={styles.h}>Intentos, últimos 7 días</Text>
        <View style={styles.chart}>
          {days.map((d) => {
            const v = p.days[d]?.tried ?? 0;
            return (
              <View key={d} style={styles.barCol}>
                <Text style={styles.barNum}>{v || ''}</Text>
                <View style={[styles.bar, { height: 8 + (v / max) * 90 }]} />
                <Text style={styles.barDay}>{d.slice(8)}</Text>
              </View>
            );
          })}
        </View>

        {practice.length > 0 && (
          <>
            <Text style={styles.h}>Para seguir practicando</Text>
            <Text style={styles.line}>
              {practice.map((x) => `${x.w.emoji} ${x.w.text}`).join('   ')}
            </Text>
          </>
        )}

        <Text style={styles.h}>Marca las palabras que ya dice</Text>
        {CATEGORIES.map((c) => (
          <View key={c.id} style={styles.cat}>
            <Text style={styles.catTitle}>
              {c.emoji} {c.label}
            </Text>
            {WORDS.filter((w) => w.category === c.id).map((w) => (
              <View key={w.id} style={styles.row}>
                <Text style={styles.rowTxt}>
                  {w.emoji} {w.text}
                </Text>
                <Text style={styles.rowSub}>
                  🔊 {p.words[w.id]?.heard ?? 0} · 🎤 {p.words[w.id]?.tried ?? 0}
                </Text>
                <Switch
                  value={!!p.words[w.id]?.known}
                  onValueChange={(v) => toggle(w.id, v)}
                  trackColor={{ true: COLORS.green }}
                />
              </View>
            ))}
          </View>
        ))}

        <Text style={styles.h}>Consejos</Text>
        {TIPS.map((t) => (
          <Text key={t} style={styles.tip}>
            • {t}
          </Text>
        ))}
        <Text style={styles.disclaimer}>
          Cada niño tiene su ritmo. Si a los 24 meses dice menos de ~50 palabras o no combina dos
          palabras, consulta con su pediatra o un logopeda; la intervención temprana ayuda mucho.
          Esta app es un apoyo lúdico y no sustituye una evaluación profesional.
        </Text>

        <Pressable onPress={reset} style={styles.reset}>
          <Text style={styles.resetTxt}>Borrar progreso</Text>
        </Pressable>
      </ScrollView>
    </Screen>
  );
}

function Stat({ n, label }: { n: number; label: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statN}>{n}</Text>
      <Text style={styles.statL}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  body: { padding: 16, paddingBottom: 48 },
  stats: { flexDirection: 'row', gap: 10 },
  stat: { flex: 1, backgroundColor: '#fff', borderRadius: 20, padding: 14, alignItems: 'center' },
  statN: { fontSize: 32, fontWeight: '900', color: COLORS.ink },
  statL: { fontSize: 12, color: COLORS.soft, textAlign: 'center', fontWeight: '600' },
  h: { fontSize: 18, fontWeight: '800', color: COLORS.ink, marginTop: 24, marginBottom: 8 },
  chart: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 140, backgroundColor: '#fff', borderRadius: 20, padding: 12 },
  barCol: { alignItems: 'center', justifyContent: 'flex-end', flex: 1 },
  bar: { width: 20, backgroundColor: COLORS.blue, borderRadius: 8 },
  barNum: { fontSize: 12, color: COLORS.ink, fontWeight: '700' },
  barDay: { fontSize: 11, color: COLORS.soft, marginTop: 4 },
  line: { fontSize: 18, color: COLORS.ink },
  cat: { backgroundColor: '#fff', borderRadius: 20, padding: 12, marginBottom: 10 },
  catTitle: { fontSize: 16, fontWeight: '800', color: COLORS.ink, marginBottom: 4 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 4 },
  rowTxt: { flex: 1, fontSize: 17, color: COLORS.ink },
  rowSub: { fontSize: 12, color: COLORS.soft, marginRight: 10 },
  tip: { fontSize: 15, color: COLORS.ink, marginBottom: 6, lineHeight: 21 },
  disclaimer: { fontSize: 13, color: COLORS.soft, marginTop: 16, lineHeight: 19 },
  reset: { alignSelf: 'center', marginTop: 24, padding: 12 },
  resetTxt: { color: COLORS.red, fontWeight: '700' },
});
