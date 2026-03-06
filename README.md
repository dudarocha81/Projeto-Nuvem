# 💬 Chat em Tempo Real com Node.js e Socket.IO

Este projeto implementa um **chat simples em tempo real** utilizando **Node.js, Express e Socket.IO**, permitindo que múltiplos usuários se conectem e troquem mensagens instantaneamente através do navegador.

A aplicação foi preparada para **deploy em plataformas PaaS**, como o Render.

## 📋 Descrição

O sistema consiste em um servidor Node.js que gerencia as conexões dos usuários utilizando **WebSockets via Socket.IO**.

Quando um usuário envia uma mensagem, o servidor a distribui imediatamente para todos os outros clientes conectados, criando uma experiência de **chat em tempo real**.

Atualmente, o histórico das mensagens é mantido apenas em memória, ou seja, não há persistência em banco de dados.

## 🏗️ Estrutura do Projeto

```id="k0c7vi"
📁 Projeto/
├── public/                # Arquivos do frontend (HTML, CSS, JS)
├── server.js              # Servidor Node.js com Express e Socket.IO
├── package.json           # Dependências e scripts do projeto
├── Procfile               # Configuração para deploy
└── README.md
```

## 🚀 Como Executar

### Pré-requisitos

* Node.js 16 ou superior
* npm

Verifique a instalação com:

```bash id="1j9m9o"
node -v
```

### Rodando localmente

Instale as dependências:

```bash id="3o55mf"
npm install
```

Inicie o servidor:

```bash id="5pqme8"
npm start
```

Abra no navegador:

```id="w7i6o0"
http://localhost:3000
```

## 🌐 Deploy no Render

1. Suba o projeto para um repositório no **GitHub** (certifique-se de que a pasta `public/` está incluída).
2. No Render, clique em **New → Web Service**.
3. Conecte sua conta do GitHub e selecione o repositório.

Configurações:

```
Build Command: npm install
Start Command: node server.js
Plano: Free
```

Após o deploy, o Render fornecerá uma URL pública para acessar o chat.

## 📡 Endpoints

```
GET /        → serve public/index.html
GET /health  → endpoint de status da aplicação
```

## ⚡ Funcionalidades

* chat em tempo real com **Socket.IO**
* múltiplos usuários conectados simultaneamente
* comunicação instantânea via WebSockets
* interface acessível pelo navegador
* pronto para deploy em plataformas cloud

## 🛠️ Possíveis Melhorias

Algumas melhorias que podem ser adicionadas futuramente:

* persistência de mensagens em banco de dados
* autenticação de usuários
* lista de usuários online
* salas de chat
* envio de arquivos ou emojis

## 👩‍💻 Autores

**Eduarda Rocha e Nicolas Macedo**
