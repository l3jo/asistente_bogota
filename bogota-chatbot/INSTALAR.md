# Cómo agregar el asistente flotante a "Bogotá en el Tiempo"

## 1. Copiar archivos
Copia la carpeta `bogota-chatbot/` a la raíz de tu proyecto (junto a `index.html`). Contiene:
- `chatbot/` → el widget (obligatorio)
- `chatbot-server/` → servidor opcional para responder con Claude

> Importante: el servidor espera esta estructura exacta (`index.html` en la raíz y el chatbot dentro de `bogota-chatbot/`). Si mueves carpetas, ajusta las rutas al inicio de `chatbot-server/server.js`.

## 2. Conectarlo (3 líneas en `index.html`)
En el `<head>`, junto a tu `style.css`:
```html
<link rel="stylesheet" href="bogota-chatbot/chatbot/chatbot.css">
```
Antes de `</body>`, junto a tu `script.js`:
```html
<script src="bogota-chatbot/chatbot/chatbot-data.js" defer></script>
<script src="bogota-chatbot/chatbot/chatbot.js" defer></script>
```
No hay que tocar `style.css` ni `script.js`. Sigue funcionando al abrir `index.html` directo.

## 3. Ajustar
- Respuestas: edita `bogota-chatbot/chatbot/chatbot-data.js` y cámbialas para que coincidan con el texto de tu página.
  Pon en `enlace` las anclas reales de tus secciones (ej. `#museo`); el parque quedó sin enlace.
- Precios y horarios: están consultados en **noviembre de 2026** y cambian (Museo del Oro, Monserrate, TransMilenio). Actualízalos en `chatbot-data.js` y el campo `actualizado`. Los totales de los tours son la suma de esos precios más 4 viajes de TransMilenio por día.
- El asistente solo informa: no busca en internet. Si quieres que las respuestas traigan un botón "Ir a la sección", pon `mostrarEnlaces: true`.
- Colores: variables al inicio de `chatbot/chatbot.css` (`.cb-root`).
- Si el visor de fotos o el menú móvil quedan debajo del botón, sube su `z-index` por encima de 900 (o baja `--cb-z`).

## 4. Opcional: respuestas con Claude
```bash
cd bogota-chatbot/chatbot-server
npm install
cp .env.example .env      # Windows: copy .env.example .env  → pega tu ANTHROPIC_API_KEY
npm start
```
Abre http://localhost:3000. Sin clave, el servidor solo sirve el sitio y el asistente usa el modo local.

## 5. GitHub
Tu `.gitignore` ya debe incluir:
```
node_modules/
.env
```
Quien clone el repo solo abre `index.html` y el asistente ya funciona. Para el modo Claude, repite el paso 4 con su propia clave.
