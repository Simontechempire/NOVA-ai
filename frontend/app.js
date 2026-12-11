const API = "http://localhost:3000";
const messagesEl = document.getElementById("messages");
const inputEl = document.getElementById("input");
const styleEl = document.getElementById("style");
const modelEl = document.getElementById("model");

async function loadStyles() {
  try {
    const res = await fetch(`${API}/styles`);
    const styles = await res.json();
    styleEl.innerHTML = styles.map(s => `<option value="${s.id}">${s.emoji} ${s.name}</option>`).join("");
  } catch { styleEl.innerHTML = `<option value="normal">✨ Normal</option>`; }
}
loadStyles();

function addMsg(text, who = "ai") {
  const div = document.createElement("div");
  div.className = `msg ${who}`;
  div.innerHTML = `<b>${who === "ai" ? "Nova AI" : "You"}</b><span></span>`;
  div.querySelector("span").textContent = text;
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
  return div;
}

async function send() {
  const msg = inputEl.value.trim();
  if (!msg) return;
  addMsg(msg, "user");
  inputEl.value = "";
  const typing = addMsg("Nova is thinking...", "ai");
  typing.classList.add("typing");

  try {
    const res = await fetch(`${API}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: msg, style: styleEl.value, model: modelEl.value })
    });
    const data = await res.json();
    typing.remove();
    addMsg(data.reply, "ai");
  } catch (e) {
    typing.remove();
    addMsg("Error: Is backend running? Run npm start in backend folder.", "ai");
  }
}

inputEl.addEventListener("keydown", e => { if (e.key === "Enter") send(); });
