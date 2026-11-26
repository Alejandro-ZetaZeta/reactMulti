# MultiReact

Aplicación de ejercicios para **Android** creada con **React Native + Expo** y
estilizada con **styled-components**. Un menú principal abre ocho
miniherramientas independientes. También funciona en iOS y web, pero Android
es el objetivo principal.

## Ejecutar en Android

1. Instala **Expo Go** desde Play Store en un teléfono o inicia un emulador
   desde Android Studio.
2. Instala las dependencias y arranca el servidor de desarrollo:

   ```bash
   npm install
   npx expo start
   ```

3. Pulsa `a` para abrir la app en el emulador o dispositivo conectado, o
   escanea el código QR con Expo Go.

### Crear una app instalable

Con Android Studio y un dispositivo o emulador conectado:

```bash
npx expo run:android
```

Esto genera el proyecto nativo (ya incluido en `.gitignore`) y compila el APK
de depuración. Para un APK/AAB de publicación firmado, usa EAS:

```bash
npx eas-cli@latest build -p android
```

El identificador de paquete de Android es `com.multireact.app`.

## Ejercicios

| # | Ejercicio | Qué hace | Foco |
|---|-----------|----------|------|
| 01 | Área y perímetro | Círculo, rectángulo y triángulo (fórmula de Herón) | Radio buttons, fórmulas |
| 02 | Temperatura | Celsius ↔ Fahrenheit | Selector, fórmulas |
| 03 | Multiplicación | Tabla de cualquier número, del 1 al 10 | Bucle `for` |
| 04 | Calculadora de IMC | Valor del IMC y categoría | Condicionales |
| 05 | Números primos | Criba de Eratóstenes hasta 20.000 | Bucles, lógica booleana |
| 06 | Adivina el número | Aleatorio del 1 al 100 con pistas de mayor/menor e intentos | Aleatoriedad, contadores |
| 07 | Interés compuesto | Monto final y una fila por cada periodo de capitalización | Bucles, potencias |
| 08 | Conversor de divisas | USD, EUR, GBP, MXN y JPY con intercambio | Tasas cruzadas |

Todos los cálculos están en `src/lib/calc.js` y tienen pruebas unitarias.

## Estructura

```
src/
  app/            Pantallas de Expo Router (una por ejercicio)
  components/     Contenedor de pantalla + componentes visuales
  lib/calc.js     Lógica de cálculo pura
  exercises.js    Datos del menú
  theme.js        Colores y acentos
tests/            Pruebas unitarias de calc.js con Node
```

La navegación usa Expo Router, así que cada ejercicio también tiene su propia
ruta enlazable.

## Pruebas

```bash
npm test
```

## Informe

El informe en Word, con capturas y explicaciones de cada módulo, se entrega
por separado y no se versiona en el repositorio. La copia local está en
`docs/Informe-MultiReact.docx` (y su exportación a PDF, si existe). Incluye
espacios para los nombres de los integrantes y un recuadro para añadir el
enlace del repositorio.

## Notas

- Las tasas de cambio son valores de referencia estáticos, no datos de
  mercado en vivo.
- No hay estado global ni backend; cada pantalla controla sus propios datos.
