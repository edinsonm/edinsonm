import { Practice, PracticeItem } from '../components/Practice';
import { Screen } from '../components/ui';
import { SOUNDS } from '../data/content';

const items: PracticeItem[] = SOUNDS.map((s) => ({
  id: s.id,
  emoji: s.emoji,
  title: s.sound,
  hint: s.animal,
  say: s.sound,
  prompt: `${s.animal} dice ${s.sound}. ¡Dilo conmigo!`,
}));

export default function Sonidos() {
  return (
    <Screen title="Sonidos">
      <Practice items={items} color="#FFD98A" />
    </Screen>
  );
}
