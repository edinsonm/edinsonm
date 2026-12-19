export type Word = {
  id: string;
  text: string;
  emoji: string;
  syllables: string;
  category: CategoryId;
};

export type CategoryId = 'familia' | 'animales' | 'comida' | 'cuerpo' | 'cosas';

export const CATEGORIES: { id: CategoryId; label: string; emoji: string; color: string }[] = [
  { id: 'familia', label: 'Familia', emoji: '👪', color: '#FFB3C7' },
  { id: 'animales', label: 'Animales', emoji: '🐶', color: '#FFD98A' },
  { id: 'comida', label: 'Comida', emoji: '🍎', color: '#B6E3A0' },
  { id: 'cuerpo', label: 'Cuerpo', emoji: '🖐️', color: '#A8D8FF' },
  { id: 'cosas', label: 'Cosas', emoji: '⚽', color: '#D5C2FF' },
];

// Primeras palabras típicas a los 2 años: sílabas simples (ma, pa, ba, ta, ca…)
export const WORDS: Word[] = [
  // Familia
  { id: 'mama', text: 'mamá', emoji: '👩', syllables: 'ma-má', category: 'familia' },
  { id: 'papa', text: 'papá', emoji: '👨', syllables: 'pa-pá', category: 'familia' },
  { id: 'abuela', text: 'abuela', emoji: '👵', syllables: 'a-bue-la', category: 'familia' },
  { id: 'abuelo', text: 'abuelo', emoji: '👴', syllables: 'a-bue-lo', category: 'familia' },
  { id: 'bebe', text: 'bebé', emoji: '👶', syllables: 'be-bé', category: 'familia' },
  // Animales
  { id: 'perro', text: 'perro', emoji: '🐶', syllables: 'pe-rro', category: 'animales' },
  { id: 'gato', text: 'gato', emoji: '🐱', syllables: 'ga-to', category: 'animales' },
  { id: 'pato', text: 'pato', emoji: '🦆', syllables: 'pa-to', category: 'animales' },
  { id: 'vaca', text: 'vaca', emoji: '🐮', syllables: 'va-ca', category: 'animales' },
  { id: 'pollito', text: 'pollito', emoji: '🐥', syllables: 'po-lli-to', category: 'animales' },
  { id: 'pez', text: 'pez', emoji: '🐟', syllables: 'pez', category: 'animales' },
  // Comida
  { id: 'agua', text: 'agua', emoji: '💧', syllables: 'a-gua', category: 'comida' },
  { id: 'leche', text: 'leche', emoji: '🥛', syllables: 'le-che', category: 'comida' },
  { id: 'pan', text: 'pan', emoji: '🍞', syllables: 'pan', category: 'comida' },
  { id: 'manzana', text: 'manzana', emoji: '🍎', syllables: 'man-za-na', category: 'comida' },
  { id: 'platano', text: 'plátano', emoji: '🍌', syllables: 'plá-ta-no', category: 'comida' },
  { id: 'galleta', text: 'galleta', emoji: '🍪', syllables: 'ga-lle-ta', category: 'comida' },
  // Cuerpo
  { id: 'mano', text: 'mano', emoji: '🖐️', syllables: 'ma-no', category: 'cuerpo' },
  { id: 'pie', text: 'pie', emoji: '🦶', syllables: 'pie', category: 'cuerpo' },
  { id: 'ojos', text: 'ojos', emoji: '👀', syllables: 'o-jos', category: 'cuerpo' },
  { id: 'nariz', text: 'nariz', emoji: '👃', syllables: 'na-riz', category: 'cuerpo' },
  { id: 'boca', text: 'boca', emoji: '👄', syllables: 'bo-ca', category: 'cuerpo' },
  { id: 'pelo', text: 'pelo', emoji: '💇', syllables: 'pe-lo', category: 'cuerpo' },
  // Cosas
  { id: 'pelota', text: 'pelota', emoji: '⚽', syllables: 'pe-lo-ta', category: 'cosas' },
  { id: 'carro', text: 'carro', emoji: '🚗', syllables: 'ca-rro', category: 'cosas' },
  { id: 'zapato', text: 'zapato', emoji: '👟', syllables: 'za-pa-to', category: 'cosas' },
  { id: 'cama', text: 'cama', emoji: '🛏️', syllables: 'ca-ma', category: 'cosas' },
  { id: 'luna', text: 'luna', emoji: '🌙', syllables: 'lu-na', category: 'cosas' },
  { id: 'sol', text: 'sol', emoji: '☀️', syllables: 'sol', category: 'cosas' },
  { id: 'casa', text: 'casa', emoji: '🏠', syllables: 'ca-sa', category: 'cosas' },
  { id: 'libro', text: 'libro', emoji: '📖', syllables: 'li-bro', category: 'cosas' },
];

export type AnimalSound = { id: string; animal: string; emoji: string; sound: string };

export const SOUNDS: AnimalSound[] = [
  { id: 's-perro', animal: 'el perro', emoji: '🐶', sound: 'guau guau' },
  { id: 's-gato', animal: 'el gato', emoji: '🐱', sound: 'miau miau' },
  { id: 's-vaca', animal: 'la vaca', emoji: '🐮', sound: 'muuu muuu' },
  { id: 's-pollito', animal: 'el pollito', emoji: '🐥', sound: 'pío pío' },
  { id: 's-oveja', animal: 'la oveja', emoji: '🐑', sound: 'beee beee' },
  { id: 's-pato', animal: 'el pato', emoji: '🦆', sound: 'cuac cuac' },
  { id: 's-cerdo', animal: 'el cerdito', emoji: '🐷', sound: 'oink oink' },
  { id: 's-caballo', animal: 'el caballo', emoji: '🐴', sound: 'iiiju ju ju' },
  { id: 's-carro', animal: 'el carro', emoji: '🚗', sound: 'brum brum' },
  { id: 's-tren', animal: 'el tren', emoji: '🚂', sound: 'chu chu' },
];

export type Song = { id: string; title: string; emoji: string; lines: string[] };

// Canciones infantiles tradicionales (dominio público), en frases cortas para imitar.
export const SONGS: Song[] = [
  {
    id: 'pollitos',
    title: 'Los pollitos dicen',
    emoji: '🐥',
    lines: [
      'Los pollitos dicen',
      'pío, pío, pío',
      'cuando tienen hambre',
      'cuando tienen frío',
    ],
  },
  {
    id: 'arroz',
    title: 'Arroz con leche',
    emoji: '🍚',
    lines: [
      'Arroz con leche',
      'me quiero casar',
      'con una señorita',
      'de la capital',
    ],
  },
  {
    id: 'cucu',
    title: 'Caracol col col',
    emoji: '🐌',
    lines: [
      'Caracol, col, col',
      'sal de tu casita',
      'que ya salió el sol',
      'y la luna también',
    ],
  },
];

export const TIPS: string[] = [
  'Siéntate frente a ella, a su altura, para que vea cómo mueves la boca.',
  'Di la palabra despacio y repítela sin presionarla. Celebra cualquier intento.',
  'Nombra lo que hacen juntos: "Mira, la pelota. ¡Pelota!" durante el día.',
  'Si dice "ba" por "agua", responde con la palabra completa: "¡Sí, agua!".',
  'Sesiones cortas (5 a 10 minutos) y sin pantalla el resto del tiempo rinden más.',
  'Leer cuentos juntos, cantar y señalar dibujos es la mejor práctica.',
];
