# Bogotá en el Tiempo

Aplicación web interactiva que acerca la historia y el patrimonio de Bogotá a los visitantes mediante contenido visual y orientación turística, con un asistente conversacional integrado con Claude (API de Anthropic).

## Qué incluye

- Portada con video y recorrido por cuatro lugares: Museo del Oro, Plaza de Bolívar, Monserrate y Parque Metropolitano Simón Bolívar.
- Línea del tiempo de cinco etapas (territorio muisca, época colonial, siglo XIX, siglo XX y actualidad).
- Comparador fotográfico, visor de galerías y acordeones históricos por lugar.
- Cuestionario interactivo de cinco preguntas, con explicación de cada respuesta y puntaje.
- Asistente virtual flotante que informa sobre los cambios de Bogotá entre 2020 y 2026, los lugares del sitio y opciones de tour con costos, días y temporadas.

## Stack

- **Sitio:** HTML5, CSS3 y JavaScript sin frameworks.
- **Servidor opcional:** Node.js (18 o superior), Express y dotenv.
- **IA:** API de Anthropic Claude.

## Cómo ejecutarlo

### Opción 1: sin instalar nada (modo local)

Abre `index.html` en el navegador. El asistente funciona buscando la mejor respuesta en su base de conocimiento (`bogota-chatbot/chatbot/chatbot-data.js`).

### Opción 2: con respuestas de Claude

Necesitas Node.js 18 o superior y una API key de Anthropic.

```bash
cd bogota-chatbot/chatbot-server
npm install
cp .env.example .env        # en Windows: copy .env.example .env
# abre .env y pega tu ANTHROPIC_API_KEY
npm start
```

Luego abre <http://localhost:3000>. Si no hay clave, el servidor solo sirve el sitio y el asistente usa el modo local.

Variables de entorno (`bogota-chatbot/chatbot-server/.env`):

| Variable | Para qué sirve | Valor por defecto |
| --- | --- | --- |
| `ANTHROPIC_API_KEY` | Clave de la API de Anthropic | (vacía: modo local) |
| `CLAUDE_MODEL` | Modelo de Claude a usar | `claude-sonnet-5-5` |
| `PORT` | Puerto del servidor | `3000` |

## Cómo funciona el asistente

```
Navegador (chatbot.js)  →  POST /api/chat  →  Servidor Express  →  API de Claude
        ↑                                                              │
        └──────────────────────── respuesta ←──────────────────────────┘
```

1. El widget envía la pregunta y los últimos mensajes de la conversación al servidor.
2. El servidor arma las instrucciones de sistema con la base de conocimiento y llama a la API de Claude.
3. Si el servidor no responde, no hay clave o la API falla, el widget cae automáticamente al **modo local**: normaliza la pregunta (sin tildes ni palabras vacías) y puntúa cada respuesta de la base según las palabras clave que coincidan.

Decisiones de diseño:

- **La API key nunca llega al navegador:** la llamada a Claude pasa siempre por el servidor y la clave vive solo en `.env` (ignorado por git).
- **Respuestas ancladas a una fuente:** el prompt de sistema obliga a responder solo con la base de conocimiento y a no inventar precios, horarios ni cifras.
- **Protección de costos:** máximo 20 solicitudes por minuto por IP, mensajes de hasta 300 caracteres, últimos 6 mensajes de historial y 500 tokens por respuesta.
- **Degradación elegante:** el sitio y el asistente funcionan aunque el servidor o la API no estén disponibles.
- **Archivos privados protegidos:** el servidor no expone `bogota-chatbot/chatbot-server/`, `node_modules/` ni `.git/` como archivos estáticos.

## Estructura

```
index.html, style.css, script.js     Sitio principal
imagenes/, videos/                   Recursos visuales
bogota-chatbot/
├── chatbot/
│   ├── chatbot.js                   Widget flotante y lógica de los dos modos
│   ├── chatbot.css                  Estilos del widget
│   └── chatbot-data.js              Base de conocimiento (preguntas y respuestas)
└── chatbot-server/
    ├── server.js                    Servidor Express y conexión con Claude
    ├── package.json
    └── .env.example                 Plantilla de variables de entorno
```

## Limitaciones y posibles mejoras

- Los precios y horarios del asistente son de referencia (noviembre de 2026) y se actualizan a mano en `chatbot-data.js`.
- El historial de la conversación lo envía el navegador; una versión más robusta lo guardaría en el servidor.
- El límite de solicitudes por IP vive en memoria y se reinicia con el servidor.
- Las respuestas se entregan completas, sin streaming.
