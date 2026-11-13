# Contexto del proyecto: Bogotá en el Tiempo

## Objetivo

Sitio web informativo e interactivo en español para recorrer la historia, el patrimonio y algunos lugares representativos de Bogotá. Presenta contenido editorial y recursos visuales sobre el Museo del Oro, la Plaza de Bolívar, Monserrate y el Parque Metropolitano Simón Bolívar.

## Stack y ejecución

- HTML5, CSS3 y JavaScript vanilla; no se observa framework, empaquetador ni dependencia de JavaScript.
- `index.html` carga `style.css` y `script.js` (con `defer`).
- Se puede abrir `index.html` directamente en un navegador; no se requiere servidor para las funciones actuales.
- Las fuentes DM Sans y Playfair Display se solicitan a Google Fonts, así que su disponibilidad depende de la conexión a internet. Hay fuentes de respaldo en CSS.
- El video de portada está silenciado, se reproduce en bucle y se pausa cuando la pestaña queda oculta.

## Estructura

- `index.html`: portada, introducción, secciones de los cuatro lugares, cierre, navegación, pie de página y marcado inicial del visor de fotografías.
- `style.css`: diseño editorial, componentes, estados interactivos y adaptación a distintos tamaños de pantalla.
- `script.js`: menú, animaciones de entrada, barra de lectura, visor de fotos y componentes que se insertan dinámicamente.
- `imagenes/`: fotografías usadas por las galerías, secciones y comparaciones.
- `videos/video inicio.mp4`: video de fondo de la portada.
- `historia.json` y `datos/historia.json`: archivos presentes, actualmente vacíos y no consumidos por el código de la página.

## Endpoints e integración

- No hay backend, API ni endpoints propios. El contenido y el estado de las interacciones se manejan en el navegador.
- Los enlaces internos usan anclas (`#inicio`, `#museo`, `#plaza`, `#monserrate`, `#ciudad`, entre otras).
- Hay enlaces externos al Museo del Oro/BanRep Cultural y a Monserrate.
- Google Fonts es la única integración externa visible para recursos de estilo. No se usa `fetch` ni se leen los archivos JSON.

## Lógica de los modos e interacciones

1. **Navegación:** el menú móvil se abre y cierra con su botón; se cierra al elegir un enlace, pulsar Escape o volver a un ancho de escritorio.
2. **Lectura y aparición:** elementos `.reveal` aparecen al entrar en pantalla mediante `IntersectionObserver`; la barra superior indica el avance del desplazamiento.
3. **Galerías:** las figuras `.gallery-item` abren un visor con pie de foto y contador. Se puede cerrar con el botón, Escape o clic en el fondo, y cambiar de foto con flechas, botones o gesto horizontal táctil. El foco vuelve al elemento que abrió el visor.
4. **Exploradores históricos:** JavaScript añade acordeones y tarjetas de datos a las secciones de los lugares. Solo se mantiene abierto un acordeón a la vez.
5. **Línea del tiempo:** se inserta tras la introducción. Sus cinco pestañas (territorio muisca, época colonial, siglo XIX, siglo XX y actualidad) actualizan el texto descriptivo.
6. **Comparador visual:** se inserta después de la línea del tiempo y ofrece tarjetas para alternar entre dos imágenes. El propio contenido aclara que las vistas no siempre son comparaciones históricas fechadas.
7. **Cuestionario:** aparece antes del cierre; tiene cinco preguntas de selección única, explica cada respuesta, lleva el puntaje y permite volver a intentarlo al terminar.
8. **Detalles adicionales:** se registran errores de carga de imágenes en la consola; algunas tarjetas tienen un efecto de puntero en dispositivos compatibles, desactivado cuando se prefiere movimiento reducido. El año del pie de página se actualiza al año actual.

## Decisiones de diseño y accesibilidad

- Dirección visual editorial/cultural: fondo claro, verde oscuro, terracota y dorado; Playfair Display para titulares y DM Sans para texto de interfaz.
- Se priorizan fotografías grandes, espacios amplios, tipografía expresiva y una experiencia de desplazamiento vertical.
- Hay reglas para pantallas pequeñas, navegación móvil, atributos ARIA en controles y diálogos, y manejo de teclado para menú y visor.
- Mantener textos alternativos descriptivos en imágenes, etiquetas accesibles y controles utilizables con teclado al agregar o cambiar interacciones.

## Pendiente

Anota aquí cambios, dudas o decisiones que quieras abordar:

- 
