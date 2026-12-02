# WORLD TIME · Reloj mundial interactivo

Aplicación web hecha solo con HTML5, CSS3 y JavaScript vanilla. Muestra la hora real de 11 ciudades,
con video de fondo por ciudad, mapa, comparador, alarmas, cronómetro, temporizador y cuenta regresiva.

## Cómo ejecutarla
1. Abre la carpeta `WORLD_TIME` en Visual Studio Code.
2. Instala la extensión **Live Server**.
3. Clic derecho en `index.html` → **Open with Live Server**.

Necesita internet para el mapa (Leaflet + mapas de CARTO con datos de OpenStreetMap) y las fuentes. El resto funciona sin conexión.

## Estructura
| Archivo | Responsabilidad |
|---|---|
| `index.html` | Estructura de todas las secciones |
| `css/styles.css` | Diseño, tema claro/oscuro y responsive |
| `js/cities.js` | Datos de las ciudades (zona horaria, coordenadas, video, texto) |
| `js/xmatrix.js` | Dibuja las horas como matrices 5x5 de X |
| `js/clock.js` | Cálculo de horas con `Intl.DateTimeFormat` (maneja el horario de verano) |
| `js/storage.js` | Lectura y escritura en LocalStorage |
| `js/tools.js` | Alarmas, cronómetro, temporizador, cuenta regresiva, avisos y sonido |
| `js/app.js` | Navegación, fondo de video, tarjetas, favoritas, comparador y mapa |

## Funcionalidades
- **Reloj mundial**: hora con segundos, fecha, país, bandera, zona horaria, diferencia con Lima, fase del día (amanecer, día, atardecer, noche). El color de acento cambia entre ámbar (día) y azul (noche).
- **Explorar ciudades**: tarjetas con hora en vivo, búsqueda sin importar tildes y favoritas.
- **Mapa mundial**: marcadores con nombre y hora, color según día/noche, zoom y desplazamiento.
- **Comparar horarios**: elige ciudades e indica una hora de Lima para ver qué hora es en cada una (avisa si cambia el día).
- **Alarmas**: crear, activar/apagar y eliminar, por ciudad. Suenan solo con la página abierta.
- **Cronómetro**, **Temporizador** y **Cuenta regresiva** (se guarda en LocalStorage).
- **Ajustes** (arriba a la derecha): tema claro/oscuro, 12/24 h, video de fondo y sonido. Se recuerdan al volver.

## Cómo añadir los videos
1. Consigue clips cortos en MP4 (10–20 s, 1080p o menos, de preferencia menos de 15 MB), por ejemplo en Pexels o Pixabay (revisa su licencia).
2. Guárdalos en `assets/videos/` con estos nombres: `lima.mp4`, `tokyo.mp4`, `new-york.mp4`, `london.mp4`, `paris.mp4`, `rome.mp4`, `dubai.mp4`, `seoul.mp4`, `madrid.mp4`, `rio.mp4`, `sydney.mp4`.
3. Recarga la página. Si falta un video, se muestra una imagen opcional `assets/images/<id>.jpg` (por ejemplo `paris.jpg`) o, si tampoco existe, el gradiente de la ciudad.

## Cómo añadir una ciudad
Copia un bloque de `js/cities.js`, cambia `id`, nombre, `tz` (lista de zonas IANA, p. ej. `Europe/Berlin`), coordenadas y `video`. La tarjeta, el mapa, las alarmas y el comparador la incluyen automáticamente.

## Nombres de las fotos y videos
Guarda las fotos en `assets/images/` (formato `.jpg`, `.jpeg`, `.png` o `.webp`) y los videos en `assets/videos/` (`.mp4`, H.264), con el nombre de cada ciudad:

| Ciudad | Nombre del archivo |
|---|---|
| Lima | `lima` |
| Tokio | `tokyo` |
| Nueva York | `new-york` |
| Londres | `london` |
| París | `paris` |
| Roma | `rome` |
| Dubái | `dubai` |
| Seúl | `seoul` |
| Madrid | `madrid` |
| Río de Janeiro | `rio` |
| Sídney | `sydney` |

Ejemplo: `assets/images/paris.jpg` y `assets/videos/paris.mp4`. Se escriben en minúsculas y sin tildes.

## Música y sonido de alarma
- **Música por ciudad:** guarda un `.mp3` por ciudad en `assets/sounds/music/` con el mismo nombre de la tabla de arriba (`lima.mp3`, `tokyo.mp3`, …). En la página principal, el botón **♫ Música** la activa; al cambiar de ciudad la canción cambia con un fundido. El navegador exige un clic para permitir audio, por eso empieza apagada.
- **Sonido de la alarma:** guarda `assets/sounds/alarm.mp3`. Si no existe, suena un pitido generado por el navegador. La alarma, el temporizador y la cuenta regresiva muestran una pantalla con campana animada y ondas, hacen parpadear el título de la pestaña y pausan la música hasta que pulses **Detener**.
- Usa música sin derechos de autor (por ejemplo de Pixabay Music o YouTube Audio Library) y respeta su licencia.

## Extras interactivos
- **Personaje caminante** (`js/walker.js`): un muñequito de píxeles hecho con X camina por el suelo del escenario, da media vuelta en los bordes y va más lento de noche. En cada ciudad lleva un objeto distinto (campo `icon` de `js/cities.js`). Al cambiar de ciudad entra caminando; si le haces clic salta y habla (saludo según la hora local, un dato de la ciudad y cuánto falta para la medianoche).
- **Barra del día**: un sol o luna se mueve según la hora local de la ciudad.
- **Reloj 3D**: el marco del reloj se inclina siguiendo el mouse.
- **Atajos**: ← → cambian de ciudad, M activa o apaga la música.
- **Desafío horario** (`js/game.js`): quiz de 10 preguntas sobre husos horarios con puntos, bono por rapidez, racha y récord guardado en LocalStorage. Las respuestas se calculan con `Clock`, no están escritas a mano.
- **Mejor hora para reunirse** (`js/planner.js`): en Comparar horarios, una línea de 24 horas por ciudad que marca el horario laboral (9–18 h) y en verde las horas en que todos coinciden.
- **Vuelta al mundo** (`js/fx.js`): botón que recorre las ciudades solo cada 9 segundos, con el personaje comentando cada una. Ideal para la exposición. También incluye el confeti.
- **Pantalla completa** (⛶), hora en la pestaña del navegador y confeti al terminar una cuenta regresiva o ganar el desafío.
- **Logros** (`js/achievements.js`): 12 insignias que se desbloquean al usar la app (visitar ciudades, crear una alarma, hablar con el personaje, sacar buena nota en el desafío…). Se guardan en LocalStorage y el personaje celebra cada una.
- **Sombra de la noche real en el mapa** (`js/sun.js`): calcula la posición del Sol con fórmulas astronómicas y dibuja la línea que separa el día de la noche.
- **Clima y amanecer/atardecer** (`js/weather.js`): temperatura, estado del cielo y horas de salida y puesta del sol de cada ciudad (API gratuita Open-Meteo; requiere internet).
- **Reloj analógico** en el escenario, personaje que comenta cosas por su cuenta y un código secreto escondido 🕹️.
