# Labmentix — AI Interview & Assessment Platform

An AI-powered interview prep platform featuring LeetCode-style coding challenges, role-based mock interviews, and aptitude tests — all with instant AI feedback.

---

## Tech Stack

| Layer    | Technology                              |
|----------|-----------------------------------------|
| Frontend | React 18 + Vite 5                       |
| Backend  | Node.js + Express (ESM)                 |
| AI       | Groq API (llama-3.3-70b-versatile)      |
| Styling  | Custom CSS (no framework)               |
| Deploy   | Docker + Docker Compose / Vercel+Railway|

---

## Quick Start (Local Dev)

### Prerequisites
- Node.js 20+
- A free [Groq API key](https://console.groq.com) — no credit card required

### 1. Install dependencies

```bash
npm run install:all
```

### 2. Configure environment

```bash
cp backend/.env.example backend/.env
# Edit backend/.env and set GROQ_API_KEY=gsk_...
```

### 3. Run both servers

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:3001
- Health check: http://localhost:3001/health

---

## Project Structure

```
labmentix/
├── backend/
│   ├── src/
│   │   ├── index.js          # Express server entry
│   │   └── routes/
│   │       └── evaluate.js   # AI evaluation endpoint
│   ├── .env.example
│   ├── Dockerfile
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── index.css
│   │   ├── api.js
│   │   ├── data.js
│   │   └── components/
│   │       ├── NavLogo.jsx
│   │       ├── Landing.jsx
│   │       ├── Setup.jsx
│   │       ├── Interview.jsx
│   │       └── Results.jsx
│   ├── public/
│   ├── .env.example
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── vite.config.js
│   └── package.json
│
├── docker-compose.yml
├── package.json
└── README.md
```

---

## Deployment

### Option A: Docker Compose (VPS / any server)

```bash
# 1. Create a .env file at the project root
echo "GROQ_API_KEY=gsk_your_key_here" > .env

# 2. Build and start
docker compose up --build -d

# Frontend served at :80, API at :3001
```

### Option B: Vercel (Frontend) + Railway (Backend)

**Backend → Railway**
1. Create a new Railway project
2. Connect your repo, set root directory to `backend/`
3. Add environment variable: `GROQ_API_KEY=gsk_...`
4. Railway auto-detects Node.js and deploys

**Frontend → Vercel**
1. Import repo to Vercel, set root directory to `frontend/`
2. Add environment variable:
   - `VITE_API_URL=https://your-railway-backend-url.railway.app`
3. Deploy

### Option C: Render

**Backend:**
- Type: Web Service, Root: `backend/`, Build: `npm install`, Start: `npm start`
- Add env: `GROQ_API_KEY=gsk_...`

**Frontend:**
- Type: Static Site, Root: `frontend/`, Build: `npm run build`, Publish: `dist`
- Add env: `VITE_API_URL=https://your-render-backend-url.onrender.com`

---

## API Reference

### `POST /api/evaluate`

**Request body:**
```json
{
  "type": "leetcode" | "aptitude" | "interview",
  "config": { "role": "Software Engineer", "difficulty": "Mid" },
  "question": "string or { title, prompt, constraints } for leetcode",
  "answer": "candidate's answer text or code",
  "language": "Python"
}
```

**Response:**
```json
{
  "score": 8,
  "feedback": "Strong solution with correct time complexity...",
  "model_answer": "Use a HashMap to store complements...",
  "key_concepts": "HashMap, Two Pointers, O(n) time"
}
```

---

## Environment Variables

### Backend (`backend/.env`)

| Variable     | Required | Default               | Description                                      |
|--------------|----------|-----------------------|--------------------------------------------------|
| GROQ_API_KEY | ✅ Yes   | —                     | Free at console.groq.com — no credit card needed |
| PORT         | No       | 3001                  | Server port                                      |
| FRONTEND_URL | No       | http://localhost:5173 | CORS allowed origin                              |

### Frontend (`frontend/.env`)

| Variable     | Required | Default | Description                              |
|--------------|----------|---------|------------------------------------------|
| VITE_API_URL | No       | (proxy) | Backend URL for production builds only   |

In local dev, Vite's proxy handles `/api` automatically — `VITE_API_URL` is only needed in production.

---

## Features

- **10 Career Tracks** — SWE, Data Science, PM, Marketing, Finance, HR, DevOps, UI/UX, and more
- **LeetCode Coding** — Easy/Medium/Hard DSA problems with 6-language support
- **Aptitude Tests** — Quantitative, Logical Reasoning, Verbal Reasoning
- **AI Evaluation** — Instant scoring (1–10) with feedback and model answers powered by Groq
- **Voice Input** — Web Speech API for verbal answers
- **Camera Proctoring** — Optional webcam for realistic interview simulation
- **Timer** — Per-question countdown
- **Results Dashboard** — Grade, metrics, and per-question breakdown

---

© 2025 Labmentix · AI Interview & Assessment Platform
