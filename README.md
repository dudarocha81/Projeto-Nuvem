# Chat em Tempo Real — Projeto Nuvem (Render)

Chat simples em tempo real usando Node.js + Express + Socket.IO, pronto para deploy em PaaS (Render).

## Rodar localmente
1. `npm install`
2. `npm start`
3. Abrir `http://localhost:3000`

## Deploy no Render
1. Suba o repo no GitHub (certifique-se de que a pasta `public/` existe).
2. No Render: New → Web Service → Conecte no GitHub → selecione repo.
3. Build Command: `npm install`
4. Start Command: `node server.js`
5. Plano: Free

## Endpoints
- `GET /` → serve `public/index.html`
- `GET /health` → status

Observação: histórico não é persistido (em memória no cliente/servidor). Para persistência, usar DB gerenciado.
