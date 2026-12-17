# BharatSetu API

The backend is a separate FastAPI project and does not modify the React frontend. It uses PostgreSQL with the pgvector extension for Param 2 embedding storage and semantic retrieval. BharatGen Param 2 Embedding is the only AI model used by the product.

## Requirements

- Python 3.11+
- PostgreSQL 17 (the commands below use the default Windows installer path)
- pgvector built for the same PostgreSQL installation
- Git and Visual Studio C++ Build Tools for the native Windows pgvector build

## PostgreSQL and pgvector on Windows

The standard PostgreSQL Windows installation does not include pgvector. Install Visual Studio C++ Build Tools with the C++ workload, then open **x64 Native Tools Command Prompt for VS 2022** as Administrator and run the commands below. These follow the [pgvector Windows installation instructions](https://github.com/pgvector/pgvector/tree/v0.8.1#windows); adjust `PGROOT` if PostgreSQL is installed elsewhere.

```cmd
set "PGROOT=C:\Program Files\PostgreSQL\17"
cd %TEMP%
git clone --branch v0.8.1 https://github.com/pgvector/pgvector.git
cd pgvector
nmake /F Makefile.win
nmake /F Makefile.win install
```

In PowerShell, create the application database and enable the extension. `-W` prompts for the PostgreSQL `postgres` account password; it does not put the password in shell history.

```powershell
$psql = 'C:\Program Files\PostgreSQL\17\bin\psql.exe'
& $psql -h localhost -p 5432 -U postgres -d postgres -W -c "CREATE DATABASE bharatsetu;"
& $psql -h localhost -p 5432 -U postgres -d bharatsetu -W -c "CREATE EXTENSION IF NOT EXISTS vector;"
& $psql -h localhost -p 5432 -U postgres -d bharatsetu -W -c "SELECT extversion FROM pg_extension WHERE extname = 'vector';"
```

If the database already exists, skip its `CREATE DATABASE` command. The last command should return the installed vector extension version.

## Local setup

In PowerShell, from the repository root:

```powershell
Set-Location 'backend'
py -3 -m venv .venv
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
notepad .env
```

Replace `CHANGE_ME` in `DATABASE_URL` with the password for the PostgreSQL account you use. If the password contains URL-reserved characters (such as `@`, `:`, `/`, or `#`), percent-encode those characters in the URL. Set `CORS_ORIGINS` to the frontend origin if it differs from `http://localhost:3000`. `AUTO_CREATE_SCHEMA=true` lets the application create the extension and tables at startup; pgvector must already be installed in PostgreSQL, and the database account must have the needed permissions.

The backend environment variables are:

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `DATABASE_URL` | Yes for database endpoints | Local PostgreSQL URL with `CHANGE_ME` password | SQLAlchemy async PostgreSQL connection |
| `CORS_ORIGINS` | No | `http://localhost:3000` | Comma-separated allowed browser origins |
| `AUTO_CREATE_SCHEMA` | No | `true` | Create pgvector extension and SQLAlchemy tables at app startup |
| `PARAM2_API_KEY` | Yes for embedding/search | None | BharatGen API bearer token; keep it private and out of source control |
| `PARAM2_API_URL` | No | `https://api-3cf4b59f.bharatgen.com/v1/embeddings` | Param 2 embeddings endpoint |
| `PARAM2_API_TIMEOUT_SECONDS` | No | `30` | HTTP timeout for Param 2 requests |

There are currently no Alembic migrations. The idempotent seed command initializes the extension and tables as well as inserting/updating the bundled scheme records:

```powershell
python -m app.seed
```

It seeds the 17-scheme snapshot in `data\schemes.json` and one English, Hindi, and Marathi text document per scheme. It does not call an AI model or generate embeddings.

Copy the backend `.env.example` to `.env`, set `PARAM2_API_KEY`, and set `PARAM2_API_URL` if using a different official endpoint. The adapter sends `POST` requests with bearer authentication and `{"model":"param2-embedding","input":"text"}`. It parses the standard embeddings response from `data[0].embedding`, validates that it contains finite numeric values, and does not send language-specific fields or use another model.

Generate vectors for documents whose embeddings are missing:

```powershell
python -m app.index_embeddings
```

Re-embed every existing multilingual document in-place (no document rows are inserted):

```powershell
python -m app.index_embeddings --reindex
```

Indexing finishes API requests before writing and commits the updates together. A failed API call leaves the database unchanged; database read/write failures are reported explicitly.

Start the API from the `backend` directory:

```powershell
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

The API is available at `http://127.0.0.1:8000`; interactive documentation is at `http://127.0.0.1:8000/docs`. To direct the existing frontend to the backend, set `NEXT_PUBLIC_API_BASE_URL=http://localhost:8000` in the frontend's root `.env.local` and restart Next.js. The backend CORS origin must match the browser's frontend origin.

## Implemented endpoints

- `GET /api/schemes`: paginated scheme listing with `category`, `state`, `featured`, `search`, `page`, and `page_size` filters.
- `GET /api/schemes/{id}`: returns a scheme by ID or slug.
- `GET /api/schemes/{id}/similar`: ranks schemes by indexed Param 2 pgvector cosine similarity. It returns an explicit service-unavailable error when the target or multilingual index is not embedded; there is no metadata-scoring fallback.
- `POST /api/eligibility/check`: deterministic Python rules; it does not call an AI model.
- `POST /api/search`: embeds the query with Param 2 and ranks multilingual documents using pgvector cosine distance. It fails clearly if the API key is missing, the API response is invalid, or the document index is unavailable; there is no mock, lexical, metadata, or alternate-model fallback.
- `GET /api/evaluation`: returns the frontend's evaluation response shape using actual scheme/document counts. Quality metrics remain zero and `lastEvaluatedDate` is empty until a labeled evaluation set is integrated; no benchmark figures are fabricated.

All responses use the existing frontend camelCase fields and return `source: "fastapi"`. There are no public scheme write endpoints. Scheme content is populated only through the seed command.

## Multilingual documents and embeddings

Seeding stores one document for each available English, Hindi, and Marathi translation. Document vectors are nullable `vector` columns with no declared dimension; returned vector dimensions are validated against the existing index rather than hardcoded.

`app/services/embedding_provider.py` implements the asynchronous Param 2 HTTP client. Search embeds every query with Param 2 before running cosine similarity; the indexing command fills or reindexes the existing multilingual rows. Only the Param 2 model is used.

## Checks

Run unit tests (no PostgreSQL or embedding API is needed):

```powershell
python -m pytest
```
