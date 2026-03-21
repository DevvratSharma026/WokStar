# 🍜 WOKSTAR — Neo-Tokyo Cyberpunk Street Food

> Blazing Flavours. Zero Mercy. Maximum Heat.

A fully AI Vibe coded animated, production-grade restaurant website built with React + Vite.

## Tech Stack
- **React 18** + **Vite** — lightning-fast dev & build
- **Framer Motion** — page transitions & micro-animations
- **GSAP + ScrollTrigger** — scroll-driven section reveals & staggered entrances
- **Lenis** — buttery smooth scroll
- **Tailwind CSS v3** — utility-first styling
- **Anthropic Claude API** — AI Dish Recommender (streaming)

## Features
- 🌧 Rain canvas particle system (visibility-culled RAF)
- 🔥 Live Chaos Meter with real-time counters
- 📜 Draggable horizontal menu scroll
- 🤖 AI Dish Recommender with streaming Claude API
- 💻 Hacker terminal reservation form with ACCESS GRANTED animation
- 🖱 Custom magnetic cursor
- 📦 Code-split with lazy-loaded sections
- 🗜 Gzip + Brotli compression
- 📱 Fully responsive

## Setup

```bash
npm install
cp .env.example .env
# Add your Anthropic API key to .env (for AI Recommender)
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Project Structure
```
src/
  components/       # All UI components (lazy-loaded where possible)
  hooks/            # useLenis, useCursor, useInView
  data/             # menu.js — all dish data
  styles/           # globals.css (Tailwind + custom)
  App.jsx           # Root with Suspense boundaries
  main.jsx          # Entry point
```
