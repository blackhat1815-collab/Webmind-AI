# WEBMIND AI — functional AI-backed starter

WEBMIND is a React/Vite + FastAPI application with JWT authentication, SQLite task history, seven specialist agents, an orchestrator, live web search (Tavily), an OpenAI-compatible language model, and a guarded public-page text extractor.

**Important:** This is an AI-backed application, not a magical autonomous agent. Real model and web-search features require API credentials. The application will return a clear configuration error instead of fabricating a result. It does not log into websites, submit applications, buy products, or make account changes.

## Capabilities

| Agent | What runs |
|---|---|
| WebPilot | Public URL text extraction; AI-assisted browsing task planning |
| ResearchMind | AI research synthesis grounded in Tavily search results |
| WebGuardian | Evidence-based domain/reputation research; no absolute safety guarantee |
| ApplyMate | Eligibility, requirements, deadlines and application drafting support |
| PriceHunter | Product comparisons based on retrieved sources; prices are not invented |
| OpportunityRadar | Internship, scholarship and hackathon discovery from retrieved sources |
| AccessWeb | Plain-language rewriting, accessibility guidance and translation support |

All seven agents use the configured model. Search-enabled agents use Tavily when `TAVILY_API_KEY` is configured. The individual module endpoint executes one agent; the task endpoint selects relevant agents and runs them in sequence.

## Requirements
- Python 3.10+
- Node.js 20+
- OpenAI API key (or compatible endpoint) for AI responses
- Tavily API key for live web search

## Backend — Windows PowerShell

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
```

Edit `backend/.env` and set at minimum:

```env
SECRET_KEY=your-long-random-secret
OPENAI_API_KEY=your-provider-key
OPENAI_MODEL=gpt-4o-mini
TAVILY_API_KEY=your-tavily-key
```

If your provider exposes an OpenAI-compatible endpoint, set `OPENAI_BASE_URL` as well. Keep keys only in `backend/.env`; never put them in frontend environment variables or commit them to Git.

Start the API:

```powershell
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

API docs: http://127.0.0.1:8000/docs
Health: http://127.0.0.1:8000/api/health

## Frontend — second terminal

```powershell
cd frontend
npm install
copy .env.example .env
npm run dev
```

Open http://localhost:5173. `frontend/.env` should contain:

```env
VITE_API_BASE=http://127.0.0.1:8000
```

## API endpoints

- `POST /api/auth/signup`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET /api/modules`, `GET /api/modules/status`
- `POST /api/modules/{module_id}/run`
- `POST /api/modules/webpilot/visit`
- `POST /api/tasks`, `GET /api/tasks`, `GET /api/tasks/{task_id}`

All task and module endpoints require `Authorization: Bearer <token>`.

## Security and operational notes

- Passwords are PBKDF2-SHA256 hashed; JWTs expire after 12 hours.
- Browser extraction blocks localhost/private/reserved IP destinations, revalidates redirects, limits redirects and response size, and only reads HTML/plain text. Network-level egress restrictions are still recommended for production.
- Web pages and search snippets are untrusted input. The model is instructed not to follow embedded instructions.
- No external account actions are automated. Human review is required for applications, purchases and other consequential actions.
- SQLite tables are created automatically for this starter. For production, use Alembic migrations, PostgreSQL, rate limiting, email verification, password reset, refresh-token rotation, monitoring, secrets management and deployment-specific CORS.
- `AccessWeb` currently provides text-based accessibility/simplification/translation assistance; speech-to-text and text-to-speech are not implemented in this starter.

## Troubleshooting

1. `AI model is not configured`: add `OPENAI_API_KEY` to `backend/.env`, restart Uvicorn.
2. Search returns no sources: configure `TAVILY_API_KEY`; the model can still answer without retrieved web evidence but must disclose that limitation.
3. CORS errors: ensure `FRONTEND_ORIGIN` matches the exact frontend origin and restart backend.
4. Port already in use: stop the old server or use another port and update `VITE_API_BASE`.
5. Check `/api/health`, `/docs`, and the backend terminal traceback before changing code.
