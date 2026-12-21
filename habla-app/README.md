# Habla con Shani 🗣️

App móvil (Expo / React Native) para estimular el habla de niños de ~2 años, en español.

## Funciones
- **Palabras**: tarjetas por categoría (familia, animales, comida, cuerpo, cosas). La app dice la palabra despacio y la invita a repetir.
- **Sonidos**: onomatopeyas de animales y vehículos.
- **Canciones**: rimas tradicionales frase por frase, con pausa para imitar.
- **Ciclo de práctica**: la app dice la palabra y "Ahora repítela, Shani"; una barra de 6 s corre mientras el micrófono escucha. Si detecta un sonido dice "¡Muy bien, Shani!" y habilita *Siguiente*; si no, "Vamos a intentar de nuevo, Shani" y repite la palabra. No reconoce palabras (no es fiable con niños de 2 años): premia el intento.
- **Panel para papás** (candado con suma): progreso de 7 días, marcar palabras que ya dice, consejos. Todo se guarda solo en el teléfono.

## Probar
```bash
npm install
npx expo start      # escanea el QR con Expo Go (Android/iOS)
```
Voz: usa la voz en español del sistema (`expo-speech`), por lo que no hace falta internet.
