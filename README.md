# Daily Habit Tracker

A premium-feel, responsive habit tracker built with React + Tailwind CSS.

## Features

- Habit CRUD with category, color, and target frequency
- Daily check-ins with streak + best streak tracking
- Weekly 7-column grid with past/future week navigation
- Monthly heatmap history with day detail modal
- Dashboard summary cards + motivational quote
- Analytics charts (4-week trend, top habits, streak leaderboard)
- Light/Dark mode with localStorage persistence
- JSON export + full reset in settings
- Confetti celebration for streak milestones

## Tech Stack

- React 18
- React Router
- Tailwind CSS
- Recharts
- date-fns
- canvas-confetti
- Vite

## Run locally

```powershell
npm install
npm run dev
```

## Production build

```powershell
npm run build
npm run preview
```

## Data shape (localStorage)

```json
{
  "habits": [{ "id": "", "name": "", "category": "", "color": "", "createdAt": "", "targetDays": "daily|weekly" }],
  "completions": { "YYYY-MM-DD": { "habitId": true } },
  "settings": { "darkMode": false, "userName": "User" }
}
```
