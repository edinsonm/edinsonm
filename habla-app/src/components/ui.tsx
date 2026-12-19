import { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { Stack, router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export const COLORS = {
  bg: '#FFF8EC',
  ink: '#3B2F4A',
  soft: '#8A7F99',
  green: '#7ED957',
  red: '#FF6B6B',
  yellow: '#FFD93D',
  blue: '#5AB2FF',
};

export function Screen({
  title,
  children,
  back = true,
}: {
  title?: string;
  children: ReactNode;
  back?: boolean;
}) {
  return (
    <SafeAreaView style={styles.screen}>
      <Stack.Screen options={{ headerShown: false }} />
      {(title || back) && (
        <View style={styles.header}>
          {back ? (
            <Pressable
              onPress={() => router.back()}
              accessibilityLabel="Volver"
              style={styles.backBtn}
              hitSlop={12}
            >
              <Text style={styles.backTxt}>←</Text>
            </Pressable>
          ) : (
            <View style={styles.backBtn} />
          )}
          <Text style={styles.title}>{title}</Text>
          <View style={styles.backBtn} />
        </View>
      )}
      {children}
    </SafeAreaView>
  );
}

export function BigButton({
  label,
  emoji,
  color,
  onPress,
  style,
  small,
}: {
  label?: string;
  emoji?: string;
  color: string;
  onPress: () => void;
  style?: ViewStyle;
  small?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.big,
        small && styles.bigSmall,
        { backgroundColor: color, transform: [{ scale: pressed ? 0.96 : 1 }] },
        style,
      ]}
    >
      {emoji ? <Text style={small ? styles.bigEmojiSmall : styles.bigEmoji}>{emoji}</Text> : null}
      {label ? <Text style={styles.bigLabel}>{label}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.bg },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8 },
  backBtn: { width: 56, height: 56, alignItems: 'center', justifyContent: 'center' },
  backTxt: { fontSize: 32, color: COLORS.ink, fontWeight: '700' },
  title: { flex: 1, textAlign: 'center', fontSize: 24, fontWeight: '800', color: COLORS.ink },
  big: {
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    minHeight: 120,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  bigSmall: { minHeight: 72, borderRadius: 24, paddingVertical: 8, paddingHorizontal: 20 },
  bigEmoji: { fontSize: 64 },
  bigEmojiSmall: { fontSize: 32 },
  bigLabel: { fontSize: 24, fontWeight: '800', color: COLORS.ink, marginTop: 4 },
});
