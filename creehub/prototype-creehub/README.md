# CREE Hub – Prototype

A high-fidelity front-end prototype of CREE Hub for recruiter-ready product demos. Built with React, TypeScript, Tailwind CSS v4, and shadcn/ui components.

## Quick start

```bash
npm install --legacy-peer-deps
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Features

- **Single-page app** – No router; navigation managed via state
- **Role-aware navigation** – Public, Partner, HQ roles with role switcher in sidebar
- **Design system** – CSS custom properties (tokens), light/dark mode, Okabe–Ito color mapping
- **Synthetic data** – Realistic datasets (90 companies, 220+ projects, 200+ knowledge items, etc.)
- **CREE BrAIn** – Persistent AI sidebar with simulated RAG responses
- **Modules** – Home, Portfolio, Projects, Configurator, Knowledge, Network, Companies, Users, Profile, Global Search
- **Background Check** – Simulated modal stepper with HubSpot integration demo

## Tech stack

- Vite + React + TypeScript
- Tailwind CSS v4
- shadcn/ui (Radix primitives)
- Recharts, react-simple-maps
- Lucide React, date-fns

## Acceptance checklist

- [x] App runs with `npm run dev`
- [x] Role switcher changes nav and access
- [x] Global search navigates and shows results
- [x] Projects table filters/search + detail panel
- [x] Create Project adds record, respects required fields
- [x] Configurator file linking updates state
- [x] Knowledge bookmarking works
- [x] Network map shows markers and opens detail overlay
- [x] Background Check modal works end-to-end (simulated)
- [x] BrAIn panel opens from topbar and inline prompts, shows sources + related content
- [x] Light/dark mode toggle works
- [x] No hardcoded colors; all use CSS tokens
