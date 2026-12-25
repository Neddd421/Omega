# PROJECT OMEGA — CIVILIZATION-MAX

Offline-first PWA foundation for a personal intelligence and research operating system.

## Included modules
- Command Center dashboard
- Human Intelligence and cognitive experiment registry
- Academy curriculum map
- Metrics and benchmark log
- Research Lab project and experiment tracking
- AI Agent role registry and task dispatch
- Knowledge System notes
- Long-term Civilization Roadmap
- Daily Operations task board
- Local settings, JSON backup and restore

## Run locally
Serve this folder over HTTP. A service worker generally requires HTTPS or localhost.

For example, with Python installed:
```bash
python -m http.server 8000
```
Then open `http://localhost:8000`.

## Install on Android
1. Deploy the folder to an HTTPS host (for example GitHub Pages, Netlify, or your own server).
2. Open the HTTPS URL in Chrome.
3. Use Chrome menu → Install app / Add to Home screen.

## Important implementation notes
- This is a working local-first PWA prototype.
- User data is stored in browser localStorage. Export JSON backups regularly.
- It does not yet include cloud sync, user accounts, PostgreSQL, real AI model connections, or server-side agent execution.
- Never put private API keys in frontend JavaScript. Real AI agents require a backend proxy, authentication, rate limits, permission checks, audit logs, and secret management.

## Suggested next backend phase
- FastAPI backend
- PostgreSQL + pgvector
- Authentication and per-user authorization
- Agent orchestration service
- Model provider adapters
- Background task queue
- Object storage for documents and experiment artifacts
- Automated evaluation and audit trail
