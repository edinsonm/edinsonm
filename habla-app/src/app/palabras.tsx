import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Practice, PracticeItem } from '../components/Practice';
import { COLORS, Screen } from '../components/ui';
import { CATEGORIES, CategoryId, WORDS } from '../data/content';

export default function Palabras() {
  const [cat, setCat] = useState<CategoryId>('familia');
  const meta = CATEGORIES.find((c) => c.id === cat)!;

  const items: PracticeItem[] = useMemo(
    () =>
      WORDS.filter((w) => w.category === cat).map((w) => ({
        id: w.id,
        emoji: w.emoji,
        title: w.text,
        hint: w.syllables,
        say: w.text,
        prompt: `Dilo conmigo: ${w.text}`,
      })),
    [cat],
  );

  return (
    <Screen title="Palabras">
      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {CATEGORIES.map((c) => (
            <Pressable
              key={c.id}
              onPress={() => setCat(c.id)}
              style={[styles.chip, { backgroundColor: c.color, opacity: c.id === cat ? 1 : 0.5 }]}
            >
              <Text style={styles.chipEmoji}>{c.emoji}</Text>
              <Text style={styles.chipTxt}>{c.label}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>
      <Practice key={cat} items={items} color={meta.color} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  chips: { paddingHorizontal: 16, gap: 10, paddingBottom: 8 },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, borderRadius: 24, paddingVertical: 10, paddingHorizontal: 16 },
  chipEmoji: { fontSize: 24 },
  chipTxt: { fontSize: 18, fontWeight: '800', color: COLORS.ink },
});
