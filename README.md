# 🐾 CodePaw

**A Gamified Developer Pet Platform Powered by Xiaomi MiMo V2.5 Pro**

[![Next.js 16](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev)
[![TypeScript 5](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://typescriptlang.org)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![MiMo V2.5 Pro](https://img.shields.io/badge/MiMo-V2.5%20Pro-FF6900?logo=xiaomi)](https://github.com/XiaoMi/MiMo)
[![SSE Streaming](https://img.shields.io/badge/SSE-Streaming-10B981)](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

---

## ✨ Features

- **🐾 AI Pet Companion** — Raise a virtual pet that evolves through 5 stages as you code
- **⚔️ AI Coding Challenges** — MiMo V2.5 Pro generates personalized coding challenges
- **💬 Pet Chat** — Real AI conversations with your pet companion
- **📊 Progress Tracking** — Monitor commits, streaks, and achievements
- **🏆 Leaderboard** — Compete with other developers
- **🔗 GitHub Integration** — Connect your GitHub profile for real stats
- **🎨 Pixel Art Pets** — Pure CSS art with 5 evolution stages
- **🎯 10 Achievements** — Unlock rewards for your coding milestones
- **📈 Adaptive Difficulty** — Challenges scale with your level
- **⚡ SSE Streaming** — Real-time AI responses with reasoning support

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────┐
│                   Frontend                       │
│  ┌─────────┐  ┌──────────┐  ┌───────────────┐  │
│  │ Landing  │  │Dashboard │  │   Components  │  │
│  │  Page    │──│  (4 tabs)│──│  (11 total)   │  │
│  └─────────┘  └──────────┘  └───────────────┘  │
│                      │                           │
│  ┌───────────────────┴────────────────────────┐ │
│  │           Pet State Management              │ │
│  │         (localStorage + React State)         │ │
│  └─────────────────────────────────────────────┘ │
└──────────────────────┬──────────────────────────┘
                       │
              ┌────────┴────────┐
              │   /api/chat     │
              │   (Edge Route)  │
              └────────┬────────┘
                       │
              ┌────────┴────────┐
              │  MiMo V2.5 Pro  │
              │  SSE Streaming   │
              └─────────────────┘
```

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.2.6 | Framework & API routes |
| React | 19.2.4 | UI components |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 4.x | Utility-first styling |
| MiMo V2.5 Pro | - | AI challenges & chat |
| Edge Runtime | - | SSE streaming proxy |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- A MiMo API key from [Xiaomi MiMo](https://github.com/XiaoMi/MiMo)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/codepaw.git
cd codepaw

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your MIMO_API_KEY

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see CodePaw.

### Production Build

```bash
npm run build
npm start
```

## 📁 Project Structure

```
codepaw/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # MiMo V2.5 Pro SSE proxy
│   ├── dashboard/
│   │   └── page.tsx              # Main dashboard with 4 tabs
│   ├── globals.css               # Custom animations & styles
│   ├── layout.tsx                # Root layout with Google Fonts
│   └── page.tsx                  # Landing page
├── components/
│   ├── PixelPet.tsx              # 5-stage CSS pixel art pet
│   ├── XPBar.tsx                 # Animated XP progress bar
│   ├── MoodBadge.tsx             # Pet mood indicator
│   ├── StatCard.tsx              # Reusable stat display
│   ├── ActivityFeed.tsx          # Scrollable activity log
│   ├── GitHubConnect.tsx         # GitHub account linking
│   ├── Challenge.tsx             # AI challenge generator
│   ├── PetChat.tsx               # AI chat interface
│   ├── Achievements.tsx          # Achievement system
│   ├── EvolutionTimeline.tsx     # Evolution progression
│   └── Leaderboard.tsx           # Ranked player list
├── lib/
│   └── pet.ts                    # Pet state management
├── .env.example                  # Environment template
├── next.config.ts                # Next.js configuration
├── package.json                  # Dependencies
├── postcss.config.mjs            # Tailwind v4 config
├── tsconfig.json                 # TypeScript config
└── README.md                     # This file
```

## 📡 API Reference

### POST /api/chat

Proxies requests to MiMo V2.5 Pro with SSE streaming.

**Request Body:**
```json
{
  "messages": [
    { "role": "system", "content": "..." },
    { "role": "user", "content": "..." }
  ],
  "model": "mimo-v2.5-pro"  // optional
}
```

**Response:** SSE stream with `data:` lines:
```json
{
  "content": "token text",
  "reasoning": "thinking text"
}
```

## 🔐 Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `MIMO_API_KEY` | ✅ | - | Your MiMo API key |
| `MIMO_ENDPOINT` | ❌ | `https://token-plan-sgp.xiaomimimo.com/v1` | API endpoint |
| `MIMO_MODEL` | ❌ | `mimo-v2.5-pro` | Model name |

## 🎮 How It Works

1. **Create a Pet** — Start with an egg that evolves as you level up
2. **Earn XP** — Complete challenges, push commits, and interact with your pet
3. **Evolve** — Watch your pet grow through 5 stages:
   - 🥚 Egg (Lv. 1-5) → 🐣 Baby (Lv. 6-15) → 🚀 Junior (Lv. 16-30) → 🏆 Senior (Lv. 31-50) → 👑 Legend (Lv. 51-100)
4. **Chat** — Talk to your AI-powered pet for tips and motivation
5. **Compete** — Climb the leaderboard and unlock achievements

## 📜 License

MIT License - see [LICENSE](LICENSE) for details.

---

<div align="center">

**✨ Powered by Xiaomi MiMo V2.5 Pro ✨**

</div>
