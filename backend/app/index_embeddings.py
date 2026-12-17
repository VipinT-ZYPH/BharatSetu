import argparse
import asyncio
import sys

from app.database import engine
from app.services.embedding_provider import EmbeddingProviderError
from app.services.indexing import (
    EmbeddingIndexDatabaseError,
    index_existing_documents,
)


async def _run(reindex: bool) -> int:
    try:
        return await index_existing_documents(reindex=reindex)
    finally:
        await engine.dispose()


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Generate and persist BharatGen Param 2 embeddings for scheme documents."
    )
    parser.add_argument(
        "--reindex",
        action="store_true",
        help="Re-embed every document, replacing existing vectors.",
    )
    args = parser.parse_args()

    try:
        count = asyncio.run(_run(reindex=args.reindex))
    except (EmbeddingProviderError, EmbeddingIndexDatabaseError) as error:
        print(f"Embedding indexing failed: {error}", file=sys.stderr)
        raise SystemExit(1) from None

    print(f"Embedded {count} multilingual document(s).")


if __name__ == "__main__":
    main()
