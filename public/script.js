const socket = io(); // conecta automaticamente no mesmo host

const messagesEl = document.getElementById("messages");
const nameEl = document.getElementById("name");
const textEl = document.getElementById("text");
const sendBtn = document.getElementById("sendBtn");

// Recebe mensagens broadcast
socket.on("newMessage", (m) => {
  appendMessage(m);
});

// Adiciona mensagem ao DOM
function appendMessage(m){
  const li = document.createElement("li");
  const time = new Date(m.ts);
  li.innerHTML = `<div style="font-size:13px;color:#7b6b58;font-weight:600">${escapeHtml(m.author)} <span style="font-weight:400;color:#9a8b73;font-size:12px;margin-left:8px">${time.toLocaleTimeString()}</span></div>
                  <div style="margin-top:6px">${escapeHtml(m.text)}</div>`;
  messagesEl.appendChild(li);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function send(){
  const author = nameEl.value.trim() || "Anon";
  const text = textEl.value.trim();
  if(!text) return;
  const payload = { author, text };
  socket.emit("sendMessage", payload);
  textEl.value = "";
  textEl.focus();
}

// basic XSS escape
function escapeHtml(s){
  return String(s || "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

// optional: enter to send
textEl.addEventListener("keydown", (e) => {
  if(e.key === "Enter") send();
});
