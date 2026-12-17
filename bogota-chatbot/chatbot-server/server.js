import "dotenv/config";
import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE = path.resolve(__dirname, "..", "..");         // raíz del repo (donde está index.html)
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.ANTHROPIC_API_KEY?.trim();
const MODEL = process.env.CLAUDE_MODEL || "claude-sonnet-5-5";

// Una sola fuente de verdad: lee la misma base de conocimiento que usa el navegador.
const src = fs.readFileSync(path.join(SITE, "bogota-chatbot", "chatbot", "chatbot-data.js"), "utf8");
const sandbox = {};
new Function("window", src)(sandbox);
const KB = sandbox.CHATBOT_DATA;

const SYSTEM =
  `Eres la guía virtual del sitio "Bogotá en el Tiempo", un recorrido interactivo por la historia y el patrimonio de Bogotá. ` +
  `Responde en el idioma del usuario, de forma breve, cálida y clara. Usa SOLO la base de conocimiento de abajo; ` +
  `si la respuesta no está ahí, responde: "${KB.sinRespuesta}". ` +
  `No tienes acceso a internet ni puedes buscar o navegar: no inventes precios, horarios ni cifras que no estén en la base. ` +
  `Precios y horarios son de referencia (${KB.actualizado || "fecha de la base"}); recuerda confirmarlos en los sitios oficiales cuando los menciones. ` +
  `El sitio se centra en los cambios de Bogotá entre 2020 y 2026, sus cuatro lugares y opciones de tour con costos, días y temporadas.\n\n` +
  KB.faqs.map((f) => `P: ${f.pregunta}\nR: ${f.respuesta}`).join("\n\n");

const app = express();
app.use(express.json({ limit: "20kb" }));

// No exponer el servidor, dependencias ni el repositorio como archivos estáticos.
// Se decodifica la ruta para que variantes como "chatbot%2Dserver" no esquiven el filtro.
app.use((req, res, next) => {
  let p;
  try { p = decodeURIComponent(req.path); } catch { return res.status(400).end(); }
  if (/^\/(bogota-chatbot\/chatbot-server|node_modules|\.git)(\/|$)/i.test(p)) return res.status(404).end();
  next();
});
app.use(express.static(SITE)); // dotfiles (.env) se ignoran por defecto

// Límite simple por IP: protege tu clave y tu saldo.
const hits = new Map();
const limit = (req, res, next) => {
  const now = Date.now();
  const arr = (hits.get(req.ip) || []).filter((t) => now - t < 60_000);
  if (arr.length >= 20) return res.status(429).json({ error: "Demasiadas preguntas, espera un minuto." });
  arr.push(now); hits.set(req.ip, arr); next();
};

app.post("/api/chat", limit, async (req, res) => {
  if (!API_KEY) return res.status(501).json({ error: "Sin ANTHROPIC_API_KEY: el sitio usa el modo local." });
  const { message, history = [] } = req.body || {};
  if (typeof message !== "string" || !message.trim()) return res.status(400).json({ error: "Mensaje vacío." });

  let msgs = [...history.slice(-6), { role: "user", content: message.slice(0, 300) }]
    .filter((m) => m && ["user", "assistant"].includes(m.role) && typeof m.content === "string");
  while (msgs.length && msgs[0].role !== "user") msgs.shift();

  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": API_KEY, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: MODEL, max_tokens: 500, system: SYSTEM, messages: msgs }),
    });
    if (!r.ok) throw new Error(`API ${r.status}`);
    const data = await r.json();
    res.json({ reply: data.content.filter((b) => b.type === "text").map((b) => b.text).join("\n") });
  } catch (e) {
    console.error("[chatbot]", e.message);
    res.status(502).json({ error: "Error con la API." }); // el navegador cae al modo local
  }
});

app.listen(PORT, () =>
  console.log(`Sitio en http://localhost:${PORT}  (asistente: ${API_KEY ? "Claude" : "modo local"})`)
);
