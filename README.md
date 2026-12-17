# BharatSetu 🇮🇳
### Multilingual AI-Powered Government Scheme Discovery Platform

LIVE DEMO - https://bharat-setu-xi.vercel.app/

BharatSetu is a multilingual government welfare scheme discovery platform that helps Indian citizens find relevant government schemes using natural-language search in their preferred language.

Powered by **BharatGen Param 2 Embedding**, BharatSetu uses semantic search to understand the meaning behind a user's query rather than relying only on exact keyword matches.

The goal is simple: make government welfare information easier to discover, understand and access, regardless of a citizen's language or technical background.

---

## 1. The Problem

India has numerous central and state government welfare schemes covering education, agriculture, healthcare, employment, housing, financial assistance and social welfare.

However, citizens often face several barriers:

- Lack of awareness about available government schemes.
- Difficulty finding schemes relevant to their personal circumstances.
- Language barriers when information is available primarily in English.
- Complicated eligibility requirements and application procedures.
- Government information distributed across multiple websites and portals.
- Traditional keyword searches failing to understand the intent behind a query.

A student searching for financial assistance, for example, may not know the official name of a scholarship scheme.

BharatSetu addresses this discovery problem through multilingual semantic search.

---

## 2. What BharatSetu Does

BharatSetu allows users to describe what they need in natural language and discover potentially relevant government schemes.

### Key Features

- **Multilingual Search:** Search using supported Indian languages.
- **Semantic Search:** Understands query meaning using BharatGen Param 2 Embedding.
- **Cross-Lingual Discovery:** Designed to retrieve relevant scheme information even when the query and indexed document use different supported languages.
- **Scheme Discovery:** Explore schemes across multiple welfare categories.
- **Eligibility Information:** Understand scheme eligibility requirements.
- **Benefits Information:** View the assistance and benefits offered by schemes.
- **Application Guidance:** Find information about how to apply.
- **Vector Search:** Uses PostgreSQL with pgvector for similarity-based retrieval.
- **Translation Transparency:** Displays translated scheme information only when an approved translation is available.

### Example

A user can search:

`I need a scholarship for my education`

Or:

`विद्यार्थी छात्रवृत्ति योजना`

Or:

`मला शिक्षणासाठी शिष्यवृत्ती हवी आहे`

BharatSetu converts the query into an embedding and searches the available scheme documents for semantically relevant results.

---

## 3. Who Is It For?

BharatSetu is designed for Indian citizens looking for government assistance.

Its intended users include:

- Students looking for scholarships and educational assistance.
- Farmers searching for agricultural subsidies and support.
- Women looking for welfare and financial assistance schemes.
- Job seekers searching for employment and skill-development programmes.
- Small business owners and entrepreneurs seeking financial support.
- Low-income families looking for housing, healthcare and social welfare assistance.
- Rural communities with limited access to government information.
- Senior citizens looking for relevant welfare benefits.

The platform aims to make scheme discovery accessible to citizens who may be eligible for government assistance but do not know which schemes are available.

---

## 4. Technology Stack

| Component | Technology |
|---|---|
| Frontend | React |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| Vector Search | pgvector |
| ORM | SQLAlchemy |
| Embedding Model | BharatGen Param 2 Embedding |
| API Communication | REST API |

*Confirm the frontend build tool, database deployment provider and other dependencies against the current repository before final submission.*

---

## 5. System Architecture

BharatSetu follows a frontend-backend architecture with a vector-based retrieval pipeline.

### Search Flow

1. The user enters a query in their preferred language.
2. The frontend sends the query to the FastAPI backend.
3. The backend sends the query to the BharatGen Param 2 Embedding API.
4. The API returns a numerical embedding representing the query's semantic meaning.
5. The backend searches the stored scheme embeddings using PostgreSQL and pgvector.
6. Relevant scheme documents are retrieved based on vector similarity.
7. Results are returned to the frontend.
8. The user can explore the available scheme information.

### Scheme Indexing Flow

1. Scheme information is stored as structured records.
2. Available language-specific scheme documents are prepared for indexing.
3. Documents are converted into embeddings using Param 2.
4. Embeddings are stored in PostgreSQL using pgvector.
5. Documents can be retrieved through semantic similarity search.

Each scheme is associated with a canonical scheme record, while language-specific documents can be indexed separately.

This allows the platform to expand its language coverage without duplicating the underlying scheme identity.

---

## 6. BharatGen Param 2 Embedding Integration

BharatSetu uses **BharatGen Param 2 Embedding** as its AI model for semantic retrieval.

### Model Information

| Property | Value |
|---|---|
| Provider | BharatGen |
| Model | `param2-embedding` |
| Model Type | Text Embedding |
| API Method | POST |
| Endpoint | `https://api-3cf4b59f.bharatgen.com/v1/embeddings` |
| Authentication | Bearer Token |

### API Request

The backend sends requests in the following format:

```http
POST https://api-3cf4b59f.bharatgen.com/v1/embeddings
Authorization: Bearer YOUR_API_KEY
Content-Type: application/json
```

Request body:

```json
{
  "model": "param2-embedding",
  "input": "I need a scholarship for my education"
}
```

The API returns an embedding representing the semantic meaning of the input text.

### How It Is Used

Param 2 Embedding is used for:

- Generating embeddings for scheme documents.
- Generating embeddings for user search queries.
- Enabling semantic similarity search.
- Supporting multilingual and cross-lingual retrieval where the model and indexed content support it.

### AI Model Policy

BharatSetu uses BharatGen Param 2 Embedding as its only AI model for product-level AI functionality.

No additional LLM, third-party embedding model or neural reranking model is intended to be used in the product's retrieval pipeline.

Scheme eligibility information is handled through structured data and deterministic application logic rather than LLM-generated decisions.

---

## 7. Supported Languages

BharatSetu is being designed for India's multilingual population.

The planned language coverage includes:

| Language | Code | Status |
|---|---|---|
| English | `en` | Tested |
| Hindi | `hi` | Tested |
| Marathi | `mr` | Tested |
| Bengali | `bn` | Tested |
| Tamil | `ta` | Tested |
| Telugu | `te` | Tested |
| Kannada | `kn` | Tested |
| Gujarati | `gu` | Tested |
| Malayalam | `ml` | Tested |
| Odia | `or` | Tested |
| Sanskrit | `sa` | Tested |

**Important:** Language interface support, search support, indexed documents and verified translations are different things.

The platform is being extended to support all 11 languages in its application architecture. However, a language should only be considered fully supported for scheme discovery when its actual search and content workflows have been tested.

Scheme translations that have not been reviewed are marked as missing or pending review. English text is never presented as though it were an approved translation.

The long-term goal is to expand coverage to all 22 scheduled Indian languages.

---

## 8. Government Scheme Coverage

BharatSetu currently contains a dataset of 34 government schemes.

The schemes cover several welfare categories, including:

- Education and scholarships.
- Agriculture and farming.
- Women and child welfare.
- Employment and skill development.
- Housing.
- Healthcare.
- Financial inclusion.
- Entrepreneurship.
- Insurance and pensions.
- Rural development.

The scheme dataset is being expanded to include additional verified central and state government programmes.

Scheme information should be verified against official government sources before being published.

The platform aims to provide the following information wherever available:

- Scheme name.
- Description.
- Benefits.
- Eligibility criteria.
- Application procedure.
- Official application or information link.
- Available language versions.

---

## 9. Evaluation

This section documents the current search evaluation and provides a reproducible basis for comparing semantic search with traditional keyword search.

### 9.1 Test Queries

The following queries have been used for initial functional testing.

| Language | Test Query | Expected Search Intent |
|---|---|---|
| English | `students` | Student scholarships and educational assistance |
| Hindi | `विद्यार्थी छात्रवृत्ति योजना` | Student scholarship schemes |
| Marathi | `मला शिक्षणासाठी शिष्यवृत्ती हवी आहे` | Scholarships for education |

### 9.2 Observed Results

During initial functional testing, the following relevant schemes appeared in scholarship-related search results:

| Test Query | Relevant Retrieved Schemes |
|---|---|
| `students` | National Post-Matric Scholarship Scheme, PM-YASASVI |
| `विद्यार्थी छात्रवृत्ति योजना` | National Post-Matric Scholarship Scheme, PM-YASASVI |
| `मला शिक्षणासाठी शिष्यवृत्ती हवी आहे` | National Post-Matric Scholarship Scheme, PM-YASASVI |

These results demonstrate that the platform can retrieve relevant scholarship information for the tested English, Hindi and Marathi queries.

They represent initial functional observations, not a statistically validated accuracy benchmark.

### 9.3 Evaluation Metrics

The following metrics can be used for a more rigorous evaluation:

**Precision@K**

Measures the proportion of relevant schemes among the top K retrieved results.

`Precision@K = Relevant results in top K / K`

**Recall@K**

Measures the proportion of all known relevant schemes retrieved in the top K results.

`Recall@K = Relevant results in top K / Total known relevant schemes`

**Mean Reciprocal Rank (MRR)**

Measures how highly the first relevant result appears.

`MRR = Average of (1 / Rank of first relevant result)`

These metrics require manually verified relevance labels for each test query.

### 9.4 Comparison With Keyword Search

A traditional keyword-search baseline should be evaluated using the same dataset, queries, relevance labels and top-K setting as BharatSetu.

| Evaluation Aspect | Keyword Search | BharatSetu |
|---|---|---|
| Exact keyword matching | Yes | Not required |
| Meaning-based retrieval | Limited | Yes |
| Natural-language queries | Depends on implementation | Supported |
| Multilingual retrieval | Depends on indexed terms | Embedding-based |
| Cross-lingual retrieval | Generally limited | Designed for this |
| Search technology | Text matching | Param 2 + pgvector |

A quantitative comparison should be added after running both systems against the same manually labelled test set.

No accuracy percentage or performance advantage is claimed without measured results.

### 9.5 Current Evaluation Limitations

- The initial test set is small.
- Only English, Hindi and Marathi have been tested in the reported examples.
- Scheme translations are incomplete.
- Some search results may be less relevant than the top-ranked results.
- Larger datasets and manually labelled queries are required for reliable benchmarking.
- Cross-lingual retrieval must be tested independently for each supported language.

### 9.6 Future Evaluation Work

The next evaluation phase will include:

1. Building a manually verified dataset of 20–30 or more queries.
2. Including queries across different welfare categories.
3. Testing all languages as their translations become available.
4. Recording the top five retrieved schemes for every query.
5. Manually assigning relevance labels.
6. Calculating Precision@5, Recall@5 and MRR where ground-truth labels permit.
7. Comparing semantic search against a keyword-search baseline.
8. Measuring backend response time and embedding API latency.

Detailed test cases and results should be maintained in `docs/evaluation.md`.

---

## 10. Running the Project Locally

### Prerequisites

Install the following:

- Python 3.10 or a version supported by the backend dependencies.
- Node.js and npm.
- PostgreSQL.
- PostgreSQL with the pgvector extension.
- A BharatGen Param 2 API key.

### Step 1: Clone the Repository

```bash
git clone https://github.com/VipinT-ZYP/BharatSetu.git
cd BharatSetu
```

### Step 2: Configure Environment Variables

Create the backend environment file using the project's expected environment variable names.

For example:

```env
DATABASE_URL=
BHARATGEN_API_KEY=
```

These names are illustrative. Use the exact variable names referenced by the backend source code.

Never commit your actual `.env` file or API key.

### Step 3: Set Up the Backend

```bash
cd backend

python -m venv venv
```

Activate the virtual environment.

Windows:

```bash
venv\Scripts\activate
```

Linux/macOS:

```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the backend using the actual FastAPI application module configured in the repository.

For example, if the application entry point is `main.py`:

```bash
uvicorn main:app --reload
```

### Step 4: Set Up the Database

Create a PostgreSQL database and enable the pgvector extension.

```sql
CREATE EXTENSION IF NOT EXISTS vector;
```

Apply the database schema or migrations using the project's existing database setup procedure.

Configure the database connection in the backend environment file.

### Step 5: Start the Frontend

Open another terminal.

```bash
cd frontend
npm install
npm run dev
```

Open the local frontend address printed by the development server.

*Check the actual backend entry point, migration commands and frontend scripts before using these instructions. Replace any example commands that differ from the repository.*

---

## 11. API Credits and Usage

BharatGen Param 2 Embedding is accessed through the BharatGen API.

The displayed pricing during development was:

**0.10 credits per 1,000 tokens.**

The available credit balance was not confirmed at the time of documentation.

Actual consumption depends on the number of tokens processed during scheme indexing and user searches.

The API key must be stored securely on the backend and must never be exposed in frontend code.

---

## 12. Security and Data Integrity

BharatSetu follows these principles:

- API keys are stored in backend environment variables.
- Sensitive credentials are not committed to GitHub.
- Scheme eligibility is evaluated through deterministic application logic.
- Unreviewed translations are not presented as verified content.
- Scheme information should be sourced from official government publications.
- Missing language content is explicitly identified rather than silently replaced with another language.

---

## 13. Future Scope

BharatSetu aims to become a unified multilingual gateway for discovering Indian government welfare schemes.

Planned improvements include:

- Expanding from 11 languages towards all 22 scheduled Indian languages.
- Adding more verified central and state government

## 14. Acknowledgements

Built for the BharatGen Embeddathon 2026.

Powered by BharatGen Param 2 Embedding for multilingual semantic search.

The project aims to demonstrate how Indian-language AI infrastructure can help make public welfare information more accessible to citizens.
