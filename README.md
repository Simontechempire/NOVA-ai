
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

---

## 🛠️ Tech Stack

| Part | Tech |
| :--- | :--- |
| Frontend | HTML, CSS, JS (Vanilla) |
| Backend | Node.js, Express |
| APIs | Groq SDK + Google Generative AI |
| Storage | LocalStorage (browser) |
| Style | JetBrains Mono + Orbitron + Matrix Canvas |

---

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

---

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

---

## 🌐 Setup Frontend

1. Open `frontend/index.html` in browser
2. Or host on Vercel / Netlify
3. Change this line in `app.js` if backend is online:
const API = "https://your-backend-url.com";
---

## 🔑 Get API Keys (Free)

- *Groq:* https://console.groq.com/keys - Free, super fast
- *Gemini:* https://aistudio.google.com/app/apikey - Free

---

## 🎯 Roadmap - Coming Soon

- [ ] Image generation with Nova
- [ ] Login with Google (optional)
- [ ] Cloud chat history sync
- [ ] Nova mobile app (PWA)
- [ ] Voice output - Nova speaks back
- [ ] PDF upload + summarize
- [ ] Dark Nova Pro - Paid plan

---

## 👑 Founder

*STORM X*
Founder - Dark Nova Labs
Building the future, one terminal at a time.

---

## 📜 License

*No Login, No Password*
*Unlimited For Now*
Made with 💚 by Dark Nova Labs

---
`© 2026 Dark Nova Labs - DARK NOVA AI v4.0`
