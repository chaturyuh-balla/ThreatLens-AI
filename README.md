# ThreatLens AI

Conversational SIEM investigation application for a B.Tech mini-project. The client is React/Vite and the API is Express. PostgreSQL stores accounts and investigations; ChromaDB retrieval, Groq generation, and Tavily web research are enabled through backend environment variables.

## Run locally

1. Install Node.js 20+ and PostgreSQL (or create a Neon database). Put a supported CSV threat-log dataset in `data/`.
2. Copy `backend/.env.example` to `backend/.env` and set `DATABASE_URL`, `JWT_SECRET`, and any optional service credentials.
3. From the repository root, run `npm install`, `npm install --prefix backend`, and `npm install --prefix frontend`. The backend install includes ChromaDB's default embedding package, which is needed when indexing logs.
4. Run `npm run db:migrate --prefix backend`, then `npm run dev` from the root.
5. Open `http://localhost:5173`. Create an account with an explicitly selected designation.

`npm run ingest --prefix backend` indexes the first CSV found in `data/` into ChromaDB. Set `DATASET_DIR` in `backend/.env` if your CSV is elsewhere; relative paths are resolved from the backend directory. For a large CSV, set `INGEST_LIMIT=5000` to index a quick sample; set it to `0` or omit it to index every row. The API can still run without optional AI services; it returns an honest unavailable response rather than fabricating investigation findings. ChromaDB requires a running server configured by `CHROMA_URL`. Knowledge search requires `TAVILY_API_KEY`, and narrative answers also use `GROQ_API_KEY`.

## Project layout

- `frontend/src`: responsive React experience and page views.
- `backend/routes`: REST endpoints and ownership-checked workflows.
- `backend/services`: database, retrieval, LLM, search, and PDF services.
- `backend/db/schema.sql`: repeatable PostgreSQL schema.
- `backend/scripts`: schema migration and dataset ingestion.
- `data/`: place the selected dataset here; source datasets are not bundled.

All credentials stay in the backend. The dashboard only reports measured record labels, and accuracy remains “Not yet evaluated” until independent labelled evaluation is available. Retention periods are configurable via environment variables; the API exposes a retention sweep script for scheduled execution.
