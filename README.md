# leetcode-tracker-extension

Frontend website for the LeetCode Process Tracker research demo. Despite the repo name, this is **not** the browser extension — it's the React/Vite frontend that visualizes how students code (process signals: paste behavior, attempt patterns, edit cadence), not just what they solved.

## Related repos
- Chrome extension (telemetry collector): https://github.com/Jivan-Patel/leetcode-track-extension
- Backend API (Node/Express + MongoDB): https://github.com/Jivan-Patel/leetcode-tracker-backend

## Setup

```bash
npm install
cp .env.example .env   # set VITE_API_BASE_URL if not using the default localhost:3001
npm run dev
```

The app works standalone with mock data if the backend isn't running — see `src/api/` for which endpoints are real (with network-unreachable fallback to mock) vs. always mocked (`getLeaderboard`, `getProcessScore` — no backend endpoint exists yet for either).

## Stack
React + Vite + TypeScript, React Router v6, Tailwind CSS v4, TanStack Query v5, Recharts, react-calendar-heatmap.
