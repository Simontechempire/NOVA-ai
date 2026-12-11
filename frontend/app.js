const API = "http://localhost:3000";
const messagesEl = document.getElementById("messages");
const inputEl = document.getElementById("input");
const personasEl = document.getElementById("personas");

let currentStyle = "normal";
let currentModel = "groq";
let msgCount = 0;
let startTime = Date.now();
let sessionId = "NOVA-" + Math.floor(Math.random() * 900 + 100);
document.getElementById("sessionId").textContent = sessionId;

const PERSONAS = [
  { id: "normal", name: "NORMAL", emoji: "✨", desc: "Balanced" },
  { id: "funny", name: "FUNNY", emoji: "😂", desc: "Roast mode" },
  { id: "professional", name: "PRO", emoji: "💼", desc: "Business" },
  { id: "coder", name: "CODER", emoji: "💻", desc: "Hacker code" },
  { id: "anime", name: "ANIME", emoji: "🌸", desc: "Cute mode" },
  { id: "teacher", name: "TEACHER", emoji: "📚", desc: "Step by step" }
];

function renderPersonas() {
  personasEl.innerHTML = PERSONAS.map(p =>
    `<button class="persona-btn ${p.id === currentStyle ? 'active' : ''}" onclick="setPersona('${p.id}')">${p.emoji} ${p.name}<small>${p.desc}</small></button>`
  ).join("");
}
renderPersonas();

function setPersona(id) {
  currentStyle = id;
  const p = PERSONAS.find(x => x.id === id);
  document.getElementById("currentPersona").innerHTML = `${p.emoji} ${p.name} MODE <span class="cursor">_</span>`;
  document.getElementById("modeStat").textContent = p.name;
  renderPersonas();
  log(`> persona switched: ${p.name}`);
}

function setModel(model, btn) {
  currentModel = model;
  document.querySelectorAll(".model-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById("coreStatus").textContent = model === "groq" ? "GROQ // FAST" : "GEMINI // SMART";
  log(`> core switched: ${model.toUpperCase()}`);
}

function log(text) {
  const el = document.getElementById("sysLog");
  el.innerHTML += `<br>${text}`;
  el.scrollTop = el.scrollHeight;
}

function addMsg(text, who = "ai") {
  msgCount++;
  document.getElementById("msgCount").textContent = msgCount;
  const div = document.createElement("div");
  div.className = `msg ${who}`;
  const time = new Date().toLocaleTimeString();
  div.innerHTML = `<div class="msg-head"><span class="avatar">${who === "ai" ? "N" : "U"}</span><b>${who === "ai" ? "NOVA_AI // SYSTEM" : "OPERATOR // YOU"}</b><span class="msg-time">${time}</span></div><div class="msg-body"></div>`;
  div.querySelector(".msg-body").textContent = text;
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
  return div;
}

function quickAsk(text) { inputEl.value = text; send(); }
function clearChat() { messagesEl.innerHTML = ""; addMsg("TERMINAL CLEARED. Nova ready for new mission.", "ai"); log("> terminal cleared"); }

async function send() {
  const msg = inputEl.value.trim();
  if (!msg) return;
  addMsg(msg, "user");
  inputEl.value = "";
  const start = performance.now();
  const typing = addMsg("NOVA is hacking the answer...", "ai");
  log(`> executing: ${msg.slice(0, 30)}...`);
  try {
    const res = await fetch(`${API}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: msg, style: currentStyle, model: currentModel })
    });
    const data = await res.json();
    const ms = Math.round(performance.now() - start);
    document.getElementById("latency").textContent = ms + " ms";
    typing.remove();
    addMsg(data.reply, "ai");
    log(`> response received [${ms}ms]`);
  } catch {
    typing.remove();
    addMsg("ERROR: Backend offline. Run: cd backend && npm start", "ai");
  }
}

inputEl.addEventListener("keydown", e => { if (e.key === "Enter") send(); });

// Clock + fake stats
setInterval(() => {
  document.getElementById("clock").textContent = new Date().toLocaleTimeString();
  const elapsed = Math.floor((Date.now() - startTime) / 1000);
  document.getElementById("uptime").textContent = `${String(Math.floor(elapsed / 60)).padStart(2, "0")}:${String(elapsed % 60).padStart(2, "0")}`;
  const cpu = 28 + Math.floor(Math.random() * 45);
  const mem = 55 + Math.floor(Math.random() * 30);
  document.getElementById("cpuBar").style.width = cpu + "%";
  document.getElementById("memBar").style.width = mem + "%";
  document.getElementById("cpuText").textContent = cpu + "%";
  document.getElementById("memText").textContent = mem + "%";
}, 1000);

// Matrix rain
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");
function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
resize(); addEventListener("resize", resize);
const chars = "01NOVA<>/$#@";
let drops = Array(Math.floor(innerWidth / 16)).fill(0);
setInterval(() => {
  ctx.fillStyle = "rgba(3,8,4,0.1)"; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#00ff88"; ctx.font = "14px monospace";
  drops.forEach((y, i) => {
    const t = chars[Math.floor(Math.random() * chars.length)];
    ctx.fillText(t, i * 16, y * 16);
    if (y * 16 > canvas.height && Math.random() > 0.98) drops[i] = 0;
    drops[i]++;
  });
}, 50);
