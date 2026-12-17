Update the root `README.md` for BharatSetu to make it competition-ready and technically accurate.

The README must cover the following sections:

### 1. Project Overview
- What BharatSetu does.
- Who it is designed for.
- The problem it solves.
- Its key features and use cases.

### 2. Technology Stack
Document the actual technologies used:
- Frontend framework and libraries.
- FastAPI backend.
- PostgreSQL and pgvector.
- BharatGen Param 2 Embedding.
- Any other technologies actually present in the repository.

### 3. How to Run Locally
Provide complete, step-by-step setup instructions:
- Prerequisites.
- Repository cloning.
- Frontend installation and startup.
- Backend installation and startup.
- PostgreSQL database setup.
- Environment variable configuration.
- Database migrations or initialization.
- How to access the running application.

Verify every command against the actual project files. Do not invent commands.

### 4. AI Model Usage and Every Model Call
Document every AI/model API call in the application.

For BharatGen Param 2 Embedding, include:
- Provider: BharatGen.
- Model: `param2-embedding`.
- Endpoint: `https://api-3cf4b59f.bharatgen.com/v1/embeddings`
- Method: POST.
- Authentication: Bearer API key.
- Request format:
  `{"model":"param2-embedding","input":"your text here"}`
- Purpose: Convert user queries and scheme documents into embeddings for semantic search.
- Explain how embeddings are stored and searched using pgvector.

Search the entire repository for model calls and document each one. BharatGen Param 2 Embedding must be the only AI model used inside the product. Do not introduce LLMs, other embedding models, translation models or neural rerankers.

### 5. Search Results and Demonstration
Document actual search tests:
- English query: `students`
- Hindi query: `विद्यार्थी छात्रवृत्ति योजना`
- Marathi query: `मला शिक्षणासाठी शिष्यवृत्ती हवी आहे`

Explain that these tests returned relevant scholarship schemes, including Post-Matric Scholarship and PM-YASASVI.

Include screenshots only if available. Clearly distinguish verified test results from expected functionality. Do not invent accuracy percentages or performance benchmarks.

### 6. Language Support and Testing
Document the intended 11 languages:
- English
- Hindi
- Marathi
- Bengali
- Tamil
- Telugu
- Kannada
- Gujarati
- Malayalam
- Odia
- Sanskrit

Clearly distinguish:
- Languages actually tested.
- Languages with available scheme translations.
- Languages whose API/search/UI plumbing is implemented but whose translations are pending review.

Do not claim all 11 languages have been fully tested unless they have.

### 7. Scheme Database
Document the actual number of schemes in the repository (currently reported as 34).
Explain how scheme information is stored, indexed and retrieved.

Mention that missing translations are explicitly marked for manual review. Do not present missing translations as completed.

### 8. Credits and API Costs
Document the Param 2 Embedding pricing shown in the BharatGen portal:
- 0.10 credits per 1,000 tokens.

Mention that the available account credit balance was displayed as unknown (`—`) and that actual usage and remaining credits must be checked in the BharatGen portal.

Do not invent usage totals or claim free API access.

### 9. Security
Explain that API keys are stored in backend environment variables and never exposed in frontend code.

### 10. Future Scope
Mention expansion of verified translations, additional government schemes, improved search relevance, eligibility-based discovery and reliable government data integration.

### Environment File
Create a root `.env.example` containing ONLY the environment variable names and safe placeholder values required by the actual project.

For example:
`BHARATGEN_API_KEY=`
`DATABASE_URL=`

Inspect the code first and include every required variable, using the exact names expected by the application. Do not guess variable names.

CRITICAL SECURITY RULES:
- Never include the real API key.
- Never read or copy secrets into README.md.
- Never commit `.env`.
- Ensure `.env` is listed in `.gitignore`.
- Commit `.env.example` with variable names only and empty values or safe placeholders.

Finally:
1. Verify that README instructions match the actual code.
2. Check that no unsupported features are claimed.
3. Check that no secrets are exposed.
4. Summarize all files changed and any remaining documentation gaps.
