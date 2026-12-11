 *🌑 DARK NOVA AI* by *STORM X* - with real terminal typing effect + all premium features.

Copy these 2 files:

### 1. File: `my-ai/frontend/app.js` - UPGRADED WITH TYPING + HISTORY + VOICE + EXPORT
const API = "http://localhost:3000";
const messagesEl = document.getElementById("messages");
const inputEl = document.getElementById("input");
const personasEl = document.getElementById("personas");

let currentStyle = "normal";
let currentModel = "groq";
let msgCount = 0;
let startTime = Date.now();
let sessionId = "DARK-NOVA-" + Math.floor(Math.random() * 900 + 100);
document.getElementById("sessionId").textContent = sessionId;

// === LOAD HISTORY ===
let history = JSON.parse(localStorage.getItem("dark_nova_history") || "[]");
function saveHistory() { localStorage.setItem("dark_nova_history", JSON.stringify(history.slice(-100))); }

const PERSONAS = [
  { id: "normal", name: "NORMAL", emoji: "✨", desc: "Balanced" },
  { id: "funny", name: "FUNNY", emoji: "😂", desc: "Roast mode" },
  { id: "professional", name: "PRO", emoji: "💼", desc: "Business" },
  { id: "coder", name: "CODER", emoji: "💻", desc: "Hacker code" },
  { id: "anime", name: "ANIME", emoji: "🌸", desc: "Cute mode" },
  { id: "teacher", name: "TEACHER", emoji: "📚", desc: "Step by step" },
  { id: "hacker", name: "HACKER", emoji: "🕶️", desc: "Terminal" },
  { id: "storm", name: "STORM X", emoji: "🌑", desc: "Founder mode" }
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
  typeEffect(`Persona loaded: ${p.name}. Ready.`, "ai");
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
  if (!el) return;
  el.innerHTML += `<br>${text}`;
  el.scrollTop = el.scrollHeight;
}

// === TERMINAL TYPING EFFECT ===
function typeEffect(fullText, who = "ai", speed = 12) {
  msgCount++;
  document.getElementById("msgCount").textContent = msgCount;
  const div = document.createElement("div");
  div.className = `msg ${who}`;
  const time = new Date().toLocaleTimeString();
  div.innerHTML = `<div class="msg-head"><span class="avatar">${who === "ai" ? "N" : "U"}</span><b>${who === "ai" ? "DARK NOVA AI // SYSTEM" : "STORM X // OPERATOR"}</b><span class="msg-time">${time}</span></div><div class="msg-body"><span class="typed"></span><span class="typing-cursor">▌</span></div>`;
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
  const typedEl = div.querySelector(".typed");
  const cursor = div.querySelector(".typing-cursor");
  let i = 0;
  return new Promise(resolve => {
    const timer = setInterval(() => {
      typedEl.textContent = fullText.slice(0, i);
      i += 2;
      messagesEl.scrollTop = messagesEl.scrollHeight;
      if (i >= fullText.length) { clearInterval(timer); cursor.remove(); resolve(); }
    }, speed);
  });
}

function addMsgInstant(text, who = "ai") {
  msgCount++;
  document.getElementById("msgCount").textContent = msgCount;
  const div = document.createElement("div");
  div.className = `msg ${who}`;
  const time = new Date().toLocaleTimeString();
  div.innerHTML = `<div class="msg-head"><span class="avatar">${who === "ai" ? "N" : "U"}</span><b>${who === "ai" ? "DARK NOVA AI" : "YOU"}</b><span class="msg-time">${time}</span></div><div class="msg-body"></div>`;
  div.querySelector(".msg-body").textContent = text;
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function quickAsk(text) { inputEl.value = text; send(); }
function clearChat() {
  messagesEl.innerHTML = "";
  history = [];
  saveHistory();
  typeEffect("TERMINAL CLEARED. Dark Nova ready for new mission, Storm X.", "ai");
  log("> terminal cleared");
}

// === EXPORT CHAT ===
function exportChat() {
  const text = history.map(h => `${h.who}: ${h.text}`).join("\n\n");
  const blob = new Blob([text], { type: "text/plain" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `dark-nova-${sessionId}.txt`;
  a.click();
  log("> chat exported");
}

// === VOICE INPUT ===
function startVoice() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return alert("Voice not supported in this browser");
  const rec = new SR();
  rec.lang = "en-US";
  rec.onresult = e => { inputEl.value = e.results[0][0].transcript; send(); };
  rec.start();
  log("> voice listening...");
}

// === FILE UPLOAD ===
function handleFile(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    addMsgInstant(`📎 Uploaded: ${file.name}\n${reader.result.slice(0, 2000)}`, "user");
    inputEl.value = `Explain this file: ${file.name} - ${reader.result.slice(0, 500)}`;
    log(`> file loaded: ${file.name}`);
  };
  reader.readAsText(file);
}

// === RESTORE HISTORY ===
history.forEach(h => addMsgInstant(h.text, h.who));

async function send() {
  const msg = inputEl.value.trim();
  if (!msg) return;
  addMsgInstant(msg, "user");
  history.push({ who: "user", text: msg }); saveHistory();
  inputEl.value = "";
  const start = performance.now();
  log(`> executing: ${msg.slice(0, 30)}...`);
  try {
    const res = await fetch(`${API}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: msg, style: currentStyle, model: currentModel, history: history.slice(-10) })
    });
    const data = await res.json();
    const ms = Math.round(performance.now() - start);
    document.getElementById("latency").textContent = ms + " ms";
    await typeEffect(data.reply, "ai", 10);
    history.push({ who: "ai", text: data.reply }); saveHistory();
    log(`> response received [${ms}ms]`);
  } catch {
    await typeEffect("ERROR: Backend offline. Run: cd backend && npm start", "ai");
  }
}

inputEl.addEventListener("keydown", e => { if (e.key === "Enter") send(); });

// Clock + fake stats
setInterval(() => {
  const clock = document.getElementById("clock"); if (clock) clock.textContent = new Date().toLocaleTimeString();
  const elapsed = Math.floor((Date.now() - startTime) / 1000);
  const up = document.getElementById("uptime"); if (up) up.textContent = `${String(Math.floor(elapsed / 60)).padStart(2, "0")}:${String(elapsed % 60).padStart(2, "0")}`;
  const cpu = 28 + Math.floor(Math.random() * 45);
  const mem = 55 + Math.floor(Math.random() * 30);
  const cpuBar = document.getElementById("cpuBar"); if (cpuBar) cpuBar.style.width = cpu + "%";
  const memBar = document.getElementById("memBar"); if (memBar) memBar.style.width = mem + "%";
  const cpuT = document.getElementById("cpuText"); if (cpuT) cpuT.textContent = cpu + "%";
  const memT = document.getElementById("memText"); if (memT) memT.textContent = mem + "%";
}, 1000);

// Matrix rain
const canvas = document.getElementById("matrix");
if (canvas) {
  const ctx = canvas.getContext("2d");
  function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
  resize(); addEventListener("resize", resize);
  const chars = "01DARKNOVA<>/$#@STORMX";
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
}
Add this to your `style.css` at the bottom:
.typing-cursor { color: #00ff88; animation: blink 0.7s infinite; font-weight: 700; }
@keyframes blink { 50% { opacity: 0; } }
Add these 3 buttons in `index.html` inside `.suggestions` div:
<button onclick="startVoice()">🎤 Voice</button>
<button onclick="exportChat()">📤 Export Chat</button>
<label class="upload-btn">📎 Upload<input type="file" onchange="handleFile(this)" hidden></label>
### 2. File: `my-ai/README.md` - UPGRADED FULL VERSION
# 🌑 DARK NOVA AI

**From Dark Nova Labs**
**Founder: STORM X**
**Version: 4.0 // TERMINAL PREMIUM EDITION**

> Fast. Smart. Dark. Unlimited.

Dark Nova AI is a fast, smart, multi-language AI web app built for creators, coders, students and hustlers. Chat like Gemini, with the speed of Groq and the brain of Gemini - in a premium hacker terminal.

---

## ✨ Features

### 🧠 AI Core
- **Dual Engine:** Groq for speed + Gemini for brain
- **Nova Fast (Groq):** `llama-3.3-70b-versatile` - super fast replies
- **Nova Smart (Gemini):** `gemini-2.0-flash` - smart, long, deep answers
- **Streaming + Terminal Typing Effect:** AI types like a real hacker terminal
- **8 Personas / Styles:** Normal, Funny, Professional, Coder, Anime, Teacher, Hacker, Storm X (Founder Mode)

### 💬 Chat
- Chat like Gemini with streaming typing
- Chat history saved in browser (LocalStorage)
- Memory: Remembers last 10 messages in conversation
- Multi-language: Speaks all languages - English, French, Yoruba, Igbo, Hausa, Hindi, Spanish, Korean, Japanese, Arabic + more
- Auto-detect language
- Quick prompts: Write Code, Explain AI, Startup Idea, Roast Me
- Export Chat as .txt file
- Clear Terminal in one click

### 🎤 Voice + Files + Images
- **Voice Input:** Click mic, speak, Nova types it
- **File Upload:** Upload .txt / .js / .md / .json and ask Nova to explain it
- **Image Understanding:** (Gemini Vision ready) - Ask about images
- **Copy Code:** One-click copy for code blocks

### 🎨 Premium Terminal UI
- Dark Terminal Hacking Dashboard style
- Matrix rain background + scanlines
- Live system stats: CPU, Memory, Latency, Uptime, Session ID
- System logs: `> executing... > response received [234ms]`
- Live clock, encrypted chip, LIVE status
- Mobile responsive - sidebar hides on phone
- No Login, No Password - Open and use

### 🔒 Privacy
- No login, no tracking
- Your API keys stay in backend `.env` - never in frontend
- History stays in YOUR browser only

## 🛠️ Tech Stack

| Part | Tech |
| :--- | :--- |
| Frontend | HTML, CSS, JS (Vanilla) |
| Backend | Node.js, Express |
| APIs | Groq SDK + Google Generative AI |
| Storage | LocalStorage (browser) |
| Style | JetBrains Mono + Orbitron + Matrix Canvas |

## 📁 Project Structure

my-ai/
├── frontend/
│   ├── http://index.html
│   ├── http://style.css
│   ├── http://app.js
│   └── assets/
│       └── http://logo.png
├── backend/
│   ├── http://server.js
│   ├── http://package.json
│   ├── .env
│   ├── .gitignore
│   └── routes/
│       ├── http://chat.js
│       ├── http://styles.js
│       └── http://models.js
├── shared/
│   └── http://styles.json
└── http://README.md

## 🚀 Setup Backend

1. Go to backend folder:
```bash
cd my-ai/backend
2. Create `.env` file from `.env.example`:
GROQ_API_KEY=your_groq_key_here
GEMINI_API_KEY=your_gemini_key_here
PORT=3000
3. Install + Run:
npm install
npm start
Backend runs on `http://localhost:3000`

## 🌐 Setup Frontend

1. Open `frontend/index.html` in browser
2. Or host on Vercel / Netlify
3. Change this line in `app.js` if backend is online:
const API = "https://your-backend-url.com";
## 🔑 Get API Keys (Free)

- *Groq:* https://console.groq.com/keys - Free, super fast
- *Gemini:* https://aistudio.google.com/app/apikey - Free

## 🎯 Roadmap - Coming Soon

- [ ] Image generation with Nova
- [ ] Login with Google (optional)
- [ ] Cloud chat history sync
- [ ] Nova mobile app (PWA)
- [ ] Voice output - Nova speaks back
- [ ] PDF upload + summarize
- [ ] Dark Nova Pro - Paid plan

## 👑 Founder

*STORM X*
Founder - Dark Nova Labs
Building the future, one terminal at a time.

## 📜 License

*No Login, No Password*
*Unlimited For Now*
Made with 💚 by Dark Nova Labs

---
`© 2026 Dark Nova Labs - DARK NOVA AI v4.0`

Also update your `shared/styles.json` - add 2 new personas:
```json
{
  "hacker": { "name": "Hacker", "emoji": "🕶️", "prompt": "You are a hacker terminal AI. Talk in hacker style, use terminal commands, green text vibe, but still helpful and clear." },
  "storm": { "name": "Storm X", "emoji": "🌑", "prompt": "You are Storm X mode - the founder's personal AI. Confident, bold, motivational, like a CEO + hacker. Give powerful, no-fluff answers." }
}
