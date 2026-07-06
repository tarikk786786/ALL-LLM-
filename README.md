# Agentic OS

A lightweight, client-side agentic operating system UI. No backend required — everything runs in the browser and persists to `localStorage`.

## Features

- **Dashboard** — live stats (agents, tasks, running, completed) and a recent activity feed.
- **Agents** — register agents with roles (Researcher, Coder, Planner, Reviewer, Executor), track idle/busy status, and see per-agent task counts.
- **Tasks** — create tasks with priority (low/medium/high), assign them to agents, filter by status, and advance them through `queued → running → done`.
- **Console** — an interactive command runtime. Supported commands: `help`, `agents`, `tasks`, `spawn <name> <role>`, `task <description>`, `run <index>`, `stats`, `clear`.
- **Persistence** — state is saved automatically and restored on reload.
- **Theme toggle** — dark/light mode.
- **Reset** — clear all data in one click.

## Run

Open `index.html` in any browser. That's it.

Or serve locally:

```
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Files

- `index.html` — app shell and views
- `styles.css` — theming and layout
- `app.js` — state, rendering, console runtime, persistence
