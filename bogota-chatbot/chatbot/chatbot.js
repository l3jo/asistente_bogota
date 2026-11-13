/* Asistente flotante para "Bogotá en el Tiempo". Solo informa: no navega ni busca en internet.
   - Funciona sin servidor: busca la mejor respuesta en chatbot-data.js.
   - Si corres chatbot-server (con ANTHROPIC_API_KEY), responde con Claude automáticamente.
   - No depende de script.js ni de style.css; solo inserta su propio widget. */
(() => {
  "use strict";

  const D = window.CHATBOT_DATA;
  if (!D) { console.error("[chatbot] No se cargó chatbot-data.js"); return; }

  const API_URL = "/api/chat";
  const MAX_HISTORY = 6;

  /* ---------- Búsqueda local ---------- */
  const STOP = new Set(["el","la","los","las","de","del","al","que","y","e","o","en","un","una","unos","unas","es","por","para","con","mi","me","se","su","sus","lo","como","cual","cuales","son","hay","puedo","quiero","saber","sobre","algo","este","esta","esto","ese","esa"]);
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\s]/g, " ");
  const stem = (w) => (w.length > 3 && w.endsWith("s") ? w.slice(0, -1) : w);
  const tokens = (s) => norm(s).split(/\s+/).filter((w) => (w.length > 1 || /\d/.test(w)) && !STOP.has(w)).map(stem);

  const index = D.faqs.map((f) => ({
    f,
    q: new Set(tokens(f.pregunta)),
    k: new Set((f.palabras_clave || []).flatMap(tokens)),
  }));

  function localAnswer(question) {
    const t = new Set(tokens(question));
    let best = null, bestScore = 0;
    for (const e of index) {
      let score = 0;
      for (const w of t) score += e.k.has(w) ? 2 : e.q.has(w) ? 1 : 0;
      if (score > bestScore) { bestScore = score; best = e.f; }
    }
    return bestScore >= 2
      ? { text: best.respuesta, link: best.enlace || "" }
      : { text: D.sinRespuesta, link: "" };
  }

  /* ---------- Claude (opcional, solo si hay servidor) ---------- */
  const history = [];
  let apiState = location.protocol.startsWith("http") ? "unknown" : "off";

  async function ask(question) {
    if (apiState !== "off") {
      try {
        const r = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: question, history: history.slice(-MAX_HISTORY) }),
        });
        if (r.ok) {
          const d = await r.json();
          if (d.reply) { apiState = "on"; return { text: d.reply, link: "" }; }
        } else if ([404, 405, 501].includes(r.status)) {
          apiState = "off";
        }
      } catch {
        if (apiState === "unknown") apiState = "off";
      }
    }
    return localAnswer(question);
  }

  /* ---------- Interfaz ---------- */
  const h = (tag, attrs = {}, text) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    if (text) e.textContent = text;
    return e;
  };

  const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/></svg>';

  const root = h("div", { class: "cb-root" });
  const toggle = h("button", { class: "cb-toggle", type: "button", "aria-label": "Abrir asistente virtual", "aria-expanded": "false", "aria-controls": "cb-panel" });
  toggle.innerHTML = ICON; // SVG estático, sin datos del usuario

  const panel = h("section", { class: "cb-panel", id: "cb-panel", role: "dialog", "aria-label": D.nombre });
  panel.hidden = true;

  const head = h("div", { class: "cb-head" });
  const title = h("h2", { class: "cb-title" }, D.nombre);
  const closeBtn = h("button", { class: "cb-close", type: "button", "aria-label": "Cerrar asistente" }, "×");
  head.append(title, closeBtn);

  const log = h("div", { class: "cb-log", role: "log", "aria-live": "polite" });

  const chips = h("div", { class: "cb-chips" });
  (D.sugerencias || []).forEach((s) => {
    const b = h("button", { class: "cb-chip", type: "button" }, s);
    b.addEventListener("click", () => send(s));
    chips.append(b);
  });

  const form = h("form", { class: "cb-form" });
  const input = h("input", { class: "cb-input", type: "text", placeholder: "Escribe tu pregunta…", autocomplete: "off", "aria-label": "Tu pregunta", maxlength: "300" });
  const sendBtn = h("button", { class: "cb-send", type: "submit" }, "Enviar");
  form.append(input, sendBtn);

  panel.append(head, log, chips, form);
  root.append(toggle, panel);
  document.body.append(root);

  let welcomed = false;

  function render(m, text, link) {
    m.textContent = text;
    if (link && D.mostrarEnlaces === true) {
      const a = h("a", { class: "cb-link", href: link }, "Ir a la sección →");
      a.addEventListener("click", () => { if (window.innerWidth < 640) closePanel(false); });
      m.append(document.createElement("br"), a);
    }
    log.scrollTop = log.scrollHeight;
  }

  function addMsg(text, who, link) {
    const m = h("div", { class: "cb-msg cb-" + who });
    log.append(m);
    render(m, text, link);
    return m;
  }

  async function send(text) {
    text = text.trim();
    if (!text) return;
    addMsg(text, "user");
    const pending = addMsg("…", "bot");
    const [res] = await Promise.all([ask(text), new Promise((r) => setTimeout(r, 350))]);
    render(pending, res.text, res.link);
    history.push({ role: "user", content: text }, { role: "assistant", content: res.text });
  }

  function openPanel() {
    panel.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    if (!welcomed) { welcomed = true; addMsg(D.bienvenida, "bot"); }
    input.focus();
  }
  function closePanel(returnFocus = true) {
    panel.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    if (returnFocus) toggle.focus();
  }

  toggle.addEventListener("click", () => (panel.hidden ? openPanel() : closePanel()));
  closeBtn.addEventListener("click", () => closePanel());
  // Escape solo se escucha dentro del panel: no interfiere con el menú ni con el visor de fotos.
  panel.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { e.stopPropagation(); closePanel(); }
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = input.value;
    input.value = "";
    send(v);
  });
})();
