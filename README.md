# 🗓️ Wall Calendar

> *A beautifully crafted interactive wall calendar — built with React, powered by AI.*

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-wall--calendar--flame.vercel.app-e8652a?style=for-the-badge)](https://wall-calendar-flame.vercel.app/)
[![YouTube](https://img.shields.io/badge/▶_Video_Demo-YouTube-FF0000?style=for-the-badge)](https://youtu.be/Xez1U9YOZ7Y)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel)](https://wall-calendar-flame.vercel.app/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)](https://react.dev)
[![Tailwind](https://img.shields.io/badge/Tailwind-CSS-38BDF8?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com)

---

## ✨ Features

| Feature | Description |
|---|---|
| 🖼️ **Wall Calendar Aesthetic** | Physical spiral-bound look with a seasonal hero image per month |
| 📅 **Date Range Selector** | Click start → end with smooth hover preview & visual states |
| 📝 **Monthly Notes** | Lined notebook panel — auto-saved per month via `localStorage` |
| 🎉 **India Holidays** | Public holidays marked with red dots + tooltip on every date |
| 🤖 **AI Trip Planner** | Powered by Claude — ask for trip ideas, packing lists & more |
| 🎨 **Smooth Animations** | Crossfade hero images, slide-in calendar grid, bouncing AI loader |
| 📱 **Fully Responsive** | Side-by-side on desktop · stacked gracefully on mobile |

---

## 🖥️ Preview

> 📺 Watch the full demo → **[youtu.be/Xez1U9YOZ7Y](https://youtu.be/Xez1U9YOZ7Y)**

---

## 🚀 Run Locally

**Prerequisites:** Node.js 18+ and npm

```bash
# 1. Clone the repository
git clone https://github.com/your-username/wall-calendar.git
cd wall-calendar

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open **http://localhost:5173** in your browser. That's it. 🎉

---

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Calendar.jsx       # Root — orchestrates all state
│   ├── HeroImage.jsx      # Seasonal photo + crossfade animation
│   ├── Header.jsx         # Month nav + range display
│   ├── CalendarGrid.jsx   # Animated 7-column day grid
│   ├── DayCell.jsx        # Individual day — range, today, holiday states
│   └── NotesPanel.jsx     # Notes · Holidays · AI Planner tabs
└── utils/
    ├── dateUtils.js        # Calendar grid generator (Mon-start)
    └── holidays.js         # India public holidays 2024–2028
```

---

## 🛠️ Tech Stack

- **React 18** + Vite
- **Tailwind CSS** — utility styling
- **Framer Motion** — animations & transitions
- **date-fns** — date manipulation
- **Claude API** (`claude-haiku-4-5`) — AI Planner feature
- **Unsplash** — 12 seasonal hero photos

---

## ⚙️ Configuration

**To swap the monthly hero images**, edit `src/components/HeroImage.jsx`:

```js
const MONTH_IMAGES = {
  January:  "https://your-image-url.jpg",
  February: "https://your-image-url.jpg",
  // ... one per month
};
```

**To update the AI API key**, edit `src/components/NotesPanel.jsx`:

```js
const ANTHROPIC_API_KEY = "your-key-here";
```

---

## ▲ Deploy on Vercel

The fastest way to get this live:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/wall-calendar)

**Or manually via CLI:**

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy from project root
vercel
```

> 🌐 Live at → **[wall-calendar-flame.vercel.app](https://wall-calendar-flame.vercel.app/)**

---

## 📦 Build for Production

```bash
npm run build       # outputs to /dist
npm run preview     # preview the production build locally
```

---

<div align="center">

Made with ♥ &nbsp;|&nbsp; Deployed on **Vercel** &nbsp;|&nbsp; [Live Demo →](https://wall-calendar-flame.vercel.app/)

</div>
