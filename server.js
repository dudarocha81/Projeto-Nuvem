// server.js
const express = require("express");
const path = require("path");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;
const HOST = "0.0.0.0";

app.use(express.static(path.join(__dirname, "public")));

// optional health
app.get("/health", (req, res) => res.json({ status: "ok" }));

io.on("connection", (socket) => {
  console.log("nova conexao:", socket.id);

  // opcional: enviar histórico simples em memória
  // socket.emit("history", historyArray);

  socket.on("sendMessage", (payload) => {
    // payload: { author, text, ts? }
    const msg = {
      author: payload.author || "Anon",
      text: payload.text || "",
      ts: new Date().toISOString(),
      id: Date.now() + "-" + Math.floor(Math.random() * 10000)
    };
    io.emit("newMessage", msg);
  });

  socket.on("disconnect", () => {
    console.log("desconectou:", socket.id);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
