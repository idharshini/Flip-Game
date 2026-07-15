# 🧠 Flip Game — Memory Card Matching

A stunning dark-neon themed memory card matching game built with **Next.js 15**, **TypeScript**, and **Tailwind CSS v4**. Flip cards, find matching pairs, and beat your best time!

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

- **3D Card Flip Animations** — Smooth CSS 3D transforms with perspective
- **Three Difficulty Levels** — Easy (4×4), Medium (4×6), Hard (6×6)
- **Move Counter & Timer** — Track your performance in real-time
- **Star Rating** — Earn 1-3 stars based on efficiency
- **Win Screen** — Celebratory modal with confetti animation and stats
- **Responsive Design** — Works seamlessly on mobile, tablet, and desktop
- **Dark Neon Theme** — Glassmorphism cards with cyan/magenta/green neon glows
- **Edge Case Handling** — Rapid clicks, double-clicks, and solved cards handled gracefully
- **Zero External Dependencies** — Pure React hooks (`useReducer` + `useCallback`)
- **Tech/Coding Emoji Icons** — Fun developer-themed card faces

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18.17 or later
- npm (comes with Node.js)

### Run Locally

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/flip-game.git
cd flip-game

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 🏗️ Project Structure

```
├── app/
│   ├── globals.css         # Tailwind + neon glow animations
│   ├── layout.tsx          # Root layout with Outfit font & metadata
│   └── page.tsx            # Main game page
├── components/
│   ├── Board.tsx           # Responsive card grid
│   ├── Card.tsx            # 3D flip card with glow effects
│   ├── DifficultySelector.tsx  # Easy/Medium/Hard toggle
│   ├── Header.tsx          # Title + controls
│   ├── MoveCounter.tsx     # Move count display
│   ├── Timer.tsx           # Elapsed time (MM:SS)
│   └── WinModal.tsx        # Victory overlay with confetti
├── hooks/
│   └── useGameState.ts     # Core game logic (useReducer)
├── lib/
│   ├── constants.ts        # Icons, difficulty configs
│   ├── types.ts            # TypeScript interfaces
│   └── utils.ts            # Shuffle, card generation, formatting
```

## 🎮 How to Play

1. Click any card to flip it face-up
2. Click a second card to try to find a match
3. If both cards match, they stay revealed with a green glow ✅
4. If they don't match, they flip back after a brief delay ❌
5. Find all pairs to win! Your time and moves are tracked
6. Try to get 3 stars by matching efficiently ⭐⭐⭐

## 🚢 Deployment

### Option A: Deploy via GitHub Import (Recommended)

1. Push your code to GitHub (see commands below)
2. Go to [vercel.com/new](https://vercel.com/new)
3. Click **"Import Git Repository"**
4. Select your `flip-game` repository
5. Click **"Deploy"** — Vercel auto-detects Next.js settings

### Option B: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy (follow the prompts)
vercel

# Deploy to production
vercel --prod
```

### Push to GitHub

```bash
# Initialize git and push to GitHub
git init
git add .
git commit -m "feat: initial flip game implementation"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/flip-game.git
git push -u origin main
```

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js 15](https://nextjs.org/) | React framework (App Router) |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Tailwind CSS v4](https://tailwindcss.com/) | Utility-first styling |
| [React Hooks](https://react.dev/reference/react/hooks) | State management (`useReducer`) |

## 📄 License

MIT — feel free to use this project for learning and portfolio purposes!
