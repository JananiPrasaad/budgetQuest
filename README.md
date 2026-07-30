# BudgetQuest: India Edition ⚔️🇮🇳

A mobile-first, gamified RPG expense tracker web application built with **React**, **Vite**, **Tailwind CSS**, and **Lucide Icons**.

---

## 🚀 Features

- 🎯 **Daily Target Budget**: Define your daily spending limit in Indian Rupees (₹).
- ⚡ **Single-Tap Quick Logging**: Touch-friendly pre-configured buttons for instant expense entry (🍛 Food ₹150, ☕ Chai ₹20, 🛺 Auto ₹80, 🍿 Movies ₹250, 🛒 Kirana ₹200, 🥤 Snacks ₹50, ⚡ Recharge ₹199, 🛢️ Petrol ₹100).
- 🔥 **Streak Multiplier Engine**: Earn 100 Gold Points per day. Every 3 consecutive successful days boosts your point multiplier by **+0.5x** (up to **2.0x**).
- 🛡️ **Cyber Armoury (Freeze Shield Shop)**: Spend 500 Gold Points to buy a Freeze Shield (max 2 inventory slots). If you overspend your daily budget, the shield auto-consumes on **End Day**, protecting your active streak and multiplier from resetting.
- 🏦 **Savings Vault**: Bank unspent daily Rupees into a permanent vault with complete quest history timeline tracking.
- 🔊 **Web Audio Synthesizer**: Retro arcade sound effects for taps, coin gains, shield power-ups, victory fanfares, and defeat alerts.
- 💾 **Local Storage Persistence**: Persists streaks, multipliers, item inventory, vault balances, and logs in browser `localStorage`.

---

## 📁 Project Architecture

```
budget-quest-india/
├── package.json               # Dependencies & scripts
├── vite.config.js             # Vite configuration
├── tailwind.config.js         # Cyber theme tokens & animations
├── postcss.config.js          # PostCSS configuration
├── index.html                 # HTML entry point
├── src/
│   ├── main.jsx               # React DOM root
│   ├── App.jsx                # Layout & Tab view manager
│   ├── styles/
│   │   └── index.css          # Tailwind CSS & Glassmorphic utilities
│   ├── services/
│   │   ├── soundFx.js         # Web Audio API sound synthesizer
│   │   └── storage.js         # LocalStorage manager
│   ├── hooks/
│   │   └── useBudgetQuest.js  # Game state hook
│   └── components/
│       ├── Header.jsx         # App bar & level badge
│       ├── HeroStats.jsx      # Streak, Points, Shields & XP bar
│       ├── BudgetGauge.jsx    # Spending gauge meter
│       ├── QuickLogGrid.jsx   # Quick tap preset grid & custom log modal
│       ├── ExpenseFeed.jsx    # Expense feed list
│       ├── EndDayModal.jsx    # End-of-day summary report modal
│       ├── ItemShop.jsx       # Cyber Armoury & Freeze Shield shop
│       ├── SavingsVault.jsx   # Banked Rupees vault & quest history
│       └── BottomNav.jsx      # Bottom tab navigation bar
```

---

## 🛠️ Getting Started

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm or yarn

### Installation
```bash
# Clone or navigate to project folder
cd /path/to/Budget

# Install dependencies
npm install
```

### Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
```bash
npm run build
```
Builds static assets into the `dist/` folder.

### Preview Build
```bash
npm run preview
```
