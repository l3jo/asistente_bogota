# Contexto del proyecto: Bogotá en el Tiempo

## Objetivo

Sitio web informativo e interactivo en español para recorrer la historia, el patrimonio y algunos lugares representativos de Bogotá. Presenta contenido editorial y recursos visuales sobre el Museo del Oro, la Plaza de Bolívar, Monserrate y el Parque Metropolitano Simón Bolívar. Incluye un asistente virtual flotante que SOLO da información (no navega ni busca en internet) sobre tres ejes: (1) los cambios de Bogotá entre 2020 y 2026, después de la pandemia; (2) los lugares del sitio; y (3) opciones de tour por esos lugares con costos, días y temporadas alta y baja.

## Stack y ejecución

- HTML5, CSS3 y JavaScript vanilla; no hay framework ni empaquetador en el sitio.
- `index.html` carga `style.css`, `script.js`, `chatbot/chatbot.css`, `chatbot/chatbot-data.js` y `chatbot/chatbot.js` (los scripts con `defer`).
- Se puede abrir `index.html` directamente en un navegador; no se requiere servidor, tampoco para el asistente en modo local.
- Opcional: `chatbot-server/` (Node >= 18, Express, dotenv) sirve el sitio y habilita respuestas con Claude. Se corre con `cd chatbot-server && npm install && npm start`.
- Las fuentes DM Sans y Playfair Display se solicitan a Google Fonts (con fuentes de respaldo en CSS).
- El video de portada está silenciado, se reproduce en bucle y se pausa cuando la pestaña queda oculta.

## Estructura

- `index.html`: portada, introducción, secciones de los cuatro lugares, cierre, navegación, pie de página y marcado inicial del visor de fotografías.
- `style.css`: diseño editorial, componentes, estados interactivos y adaptación a distintos tamaños de pantalla.
- `script.js`: menú, animaciones de entrada, barra de lectura, visor de fotos y componentes que se insertan dinámicamente.
- `imagenes/`: fotografías usadas por las galerías, secciones y comparaciones.
- `videos/video inicio.mp4`: video de fondo de la portada.
- `historia.json` y `datos/historia.json`: presentes, vacíos y no consumidos por el código.
- `chatbot/chatbot.js`: widget flotante (se inserta solo en el DOM; clases con prefijo `cb-`; sin dependencias).
- `chatbot/chatbot.css`: estilos del widget; colores en variables de `.cb-root`.
- `chatbot/chatbot-data.js`: base de conocimiento (`window.CHATBOT_DATA`: nombre, actualizado, mostrarEnlaces, bienvenida, sinRespuesta, sugerencias, faqs con pregunta, respuesta, palabras_clave y enlace). Tiene ~38 respuestas: lugares, historia, cambios 2020–2026, tours, temporadas y uso del sitio. Precios y horarios son de referencia, consultados en noviembre de 2026 (se actualizan a mano). Es .js y no .json porque `fetch` de archivos locales falla al abrir con `file://`.
- `chatbot-server/server.js`, `package.json`, `.env.example`: servidor opcional.

## Endpoints e integración

- El sitio no tiene backend propio. El contenido y las interacciones se manejan en el navegador.
- Los enlaces internos usan anclas (`#inicio`, `#museo`, `#plaza`, `#monserrate`, `#ciudad`, entre otras). Las respuestas del asistente pueden incluir un botón "Ir a la sección" a esas anclas, pero está desactivado por defecto (`mostrarEnlaces: false`) porque el asistente solo debe informar.
- Enlaces externos al Museo del Oro/BanRep Cultural y a Monserrate.
- Google Fonts es la única integración externa de estilo.
- Solo con `chatbot-server`: `POST /api/chat` (body `{ message, history }`, respuesta `{ reply }`). Sin `ANTHROPIC_API_KEY` responde 501; con la clave llama a la API de Anthropic (`CLAUDE_MODEL`, max_tokens 500, últimos 6 mensajes de historial) usando `chatbot-data.js` como única fuente de conocimiento. El prompt de sistema le prohíbe buscar o navegar en internet y le exige no inventar precios, horarios ni cifras. Límite de 20 solicitudes por minuto por IP. El servidor no expone `chatbot-server/`, `node_modules/` ni `.git/` como archivos estáticos.

## Lógica de los modos e interacciones

1. **Navegación:** el menú móvil se abre y cierra con su botón; se cierra al elegir un enlace, pulsar Escape o volver a un ancho de escritorio.
2. **Lectura y aparición:** elementos `.reveal` aparecen al entrar en pantalla mediante `IntersectionObserver`; la barra superior indica el avance del desplazamiento.
3. **Galerías:** las figuras `.gallery-item` abren un visor con pie de foto y contador. Se cierra con el botón, Escape o clic en el fondo, y se cambia de foto con flechas, botones o gesto horizontal táctil. El foco vuelve al elemento que abrió el visor.
4. **Exploradores históricos:** JavaScript añade acordeones y tarjetas de datos a las secciones de los lugares. Solo se mantiene abierto un acordeón a la vez.
5. **Línea del tiempo:** se inserta tras la introducción. Cinco pestañas (territorio muisca, época colonial, siglo XIX, siglo XX y actualidad) actualizan el texto descriptivo.
6. **Comparador visual:** se inserta después de la línea del tiempo y alterna entre dos imágenes con tarjetas. El contenido aclara que las vistas no siempre son comparaciones históricas fechadas.
7. **Cuestionario:** aparece antes del cierre; cinco preguntas de selección única, explica cada respuesta, lleva el puntaje y permite reintentar.
8. **Detalles adicionales:** errores de carga de imágenes en consola; efecto de puntero en tarjetas (desactivado con movimiento reducido); el año del pie se actualiza solo.
9. **Asistente flotante:** botón fijo abajo a la derecha que abre un panel de chat con sugerencias rápidas. Modo local (por defecto): normaliza el texto (minúsculas, sin tildes, sin palabras vacías, singular simple; los números sueltos como "1" o "2020" cuentan como palabras) y puntúa cada FAQ (palabra clave = 2 puntos, palabra de la pregunta = 1); responde si el puntaje es >= 2, si no usa `sinRespuesta`. Modo Claude: solo si el navegador está en http(s) y `/api/chat` responde con éxito; si falla (404/405/501) se desactiva y vuelve al modo local sin errores visibles. Hay chips de sugerencias: Tours y costos, Temporada alta y baja, Bogotá 2020–2026 y los cuatro lugares. Escape cierra el panel (se escucha solo dentro del panel para no chocar con el menú ni el visor de fotos).

## Decisiones de diseño y accesibilidad

- Dirección visual editorial/cultural: fondo claro, verde oscuro, terracota y dorado; Playfair Display para titulares y DM Sans para texto de interfaz. El widget reutiliza esa paleta.
- Se priorizan fotografías grandes, espacios amplios, tipografía expresiva y desplazamiento vertical.
- Reglas para pantallas pequeñas, navegación móvil, atributos ARIA en controles y diálogos, y manejo de teclado para menú y visor. El widget usa `role="dialog"`, `aria-expanded`, `role="log"` con `aria-live`, foco al abrir y al cerrar, y respeta `prefers-reduced-motion`.
- Portabilidad: el sitio y el asistente funcionan sin instalar nada; el servidor es opcional. La clave de API vive solo en `chatbot-server/.env` (ignorado por git).
- Datos del asistente (noviembre de 2026): Museo del Oro $5.000 (domingos gratis, cierra lunes); Monserrate lunes a sábado ida y regreso $35.000, un trayecto $21.000; pasaje TransMilenio $3.550; Metro Línea 1 con 83,73 % de avance a septiembre de 2026 y operación prevista para marzo de 2028; cerca de 14 millones de visitantes en 2025. Tours de referencia por persona: 1 día ≈ $54.200, 2 días ≈ $68.400, 3 días ≈ $82.600 (solo entradas y TransMilenio, ≈ 4 viajes por día).
- Mantener textos alternativos descriptivos, etiquetas accesibles y controles utilizables con teclado al agregar o cambiar interacciones.

## Pendiente

Anota aquí cambios, dudas o decisiones que quieras abordar:

- Actualizar precios, horarios y temporadas de `chatbot-data.js` cuando cambien (el campo `actualizado` indica la fecha de los datos).
- Revisar que las respuestas de `chatbot-data.js` coincidan con el texto real de la página y poner las anclas correctas en `enlace` (el parque quedó sin enlace).
