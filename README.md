# In-House Chat Application

Real-time internal chat built with **React**, **Node.js/Express**, **Socket.io**, and **MongoDB**. Supports rooms, typing indicators, read receipts, and offline backfill. Secure by design with **JWT** (JSON Web Token) auth, **RBAC** (Role-Based Access Control), rate limiting, and sanitized content. Responsive **Tailwind CSS** UI, production-ready APIs, and Redis-friendly scaling.

## ✨ Features
- Realtime messaging (Socket.io) with rooms & presence
- Typing indicators, delivered/read receipts, offline backfill
- JWT auth (access + refresh), password hashing, CORS configured
- RBAC: user/admin, per-room membership checks
- Message search & pagination; optional TTL for ephemeral rooms
- Clean Tailwind UI, dark-mode ready
- Ready for horizontal scaling (Redis adapter)

## 🧱 Tech Stack
- **Frontend:** React + Vite, Tailwind CSS
- **Server:** Node.js, Express, Socket.io
- **Database:** MongoDB (+ optional Redis for multi-instance sockets)
- **Auth:** JWT (HttpOnly cookies), bcrypt
- **Tooling:** ESLint/Prettier, nodemon

## 📁 Monorepo Layout
root/
├─ src/ # server
│ ├─ index.js
│ ├─ routes/
│ ├─ controllers/
│ ├─ models/
│ └─ sockets/
└─ client/ # frontend
├─ index.html
├─ src/
└─ vite.config.js
