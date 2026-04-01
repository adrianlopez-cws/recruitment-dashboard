# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server at http://localhost:5173
npm run build    # Production build
npm run preview  # Preview the built app
```

## Architecture

Frontend-only React 18 SPA (no backend). All state lives in `src/context/AppContext.jsx` via React Context + useState. No database — data is seeded from `src/data/mockClients.js`.

**Routes:**
- `/` — Dashboard (stat cards + recent activity)
- `/clients` — Client list
- `/clients/:clientId` — Client detail + their job descriptions
- `/jobs` — All job descriptions with status filter
- `/jobs/:jobId` — Job detail + AI matching flow
- `/jobs/:jobId/report` — Compensation analysis report (viewable + PDF export)

**Key flows:**

1. **Job matching** (`src/pages/JobDetailPage.jsx`): User submits a Draft JD → 1.8s simulated delay → `computeMatching()` scores the JD against the 2 knowledge base profiles using keyword matching (`src/utils/matchingAlgorithm.js`). Score ≥80% auto-suggests the profile; otherwise user picks manually. Scores can be overridden via inline edit in `MatchEditor`.

2. **Compensation report** (`src/pages/ReportPage.jsx`): After accepting a match, a report is rendered via `ReportView` (ref-able div) with Recharts charts. PDF export uses `html2canvas` + `jsPDF` (`src/utils/pdfExport.js`).

**Knowledge base** (`src/data/knowledgeBase.js`): Two profiles — `kb1` (Fullstack Junior, 10 keywords) and `kb2` (Fullstack Middle, 15 keywords). Compensation data is in `src/data/mockCompensation.js` keyed by `salaryProfileId`.

**Job status flow:** `Draft` → `Pending Analysis` → `Matched` → `Report Ready`

## Tech Stack
- React 18 + Vite 5
- React Router v6
- Recharts (bar charts, horizontal bar chart)
- jsPDF 2.x + html2canvas 1.4.x (PDF export)
- CSS Modules + CSS custom properties (no Tailwind)
