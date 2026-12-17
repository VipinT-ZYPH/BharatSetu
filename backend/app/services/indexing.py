from sqlalchemy import func, select, update
from sqlalchemy.exc import SQLAlchemyError

from app.database import SessionFactory
from app.models import MultilingualDocument
from app.services.embedding_provider import (
    EmbeddingIndexUnavailable,
    EmbeddingProvider,
    EmbeddingProviderInvalidResponse,
    embedding_provider,
)


class EmbeddingIndexDatabaseError(RuntimeError):
    pass


async def index_existing_documents(
    *,
    reindex: bool = False,
    provider: EmbeddingProvider | None = None,
) -> int:
    provider = provider or embedding_provider

    try:
        async with SessionFactory() as session:
            total_documents = int(
                await session.scalar(
                    select(func.count()).select_from(MultilingualDocument)
                )
                or 0
            )
            dimension_rows = (
                await session.scalars(
                    select(
                        func.distinct(
                            func.vector_dims(MultilingualDocument.embedding)
                        )
                    ).where(MultilingualDocument.embedding.is_not(None))
                )
            ).all()
            existing_dimensions = {
                int(dimension) for dimension in dimension_rows if dimension is not None
            }
            statement = select(
                MultilingualDocument.id,
                MultilingualDocument.language,
                MultilingualDocument.content,
            )
            if not reindex:
                statement = statement.where(MultilingualDocument.embedding.is_(None))
            documents = (
                await session.execute(statement.order_by(MultilingualDocument.id))
            ).all()
    except SQLAlchemyError as error:
        raise EmbeddingIndexDatabaseError(
            "Could not read multilingual documents from PostgreSQL."
        ) from error

    if total_documents == 0:
        raise EmbeddingIndexUnavailable(
            "No multilingual documents were found. Run `python -m app.seed` first."
        )
    if not reindex and len(existing_dimensions) > 1:
        raise EmbeddingIndexUnavailable(
            "Existing Param 2 embeddings have inconsistent dimensions. "
            "Run this command with --reindex."
        )
    if not documents:
        return 0

    generated: list[tuple[int, list[float]]] = []
    for document_id, language, content in documents:
        vector = await provider.embed(content, language)
        generated.append((document_id, vector))

    generated_dimensions = {len(vector) for _, vector in generated}
    if len(generated_dimensions) != 1:
        raise EmbeddingProviderInvalidResponse(
            "Param 2 returned embeddings with inconsistent dimensions."
        )
    if (
        not reindex
        and existing_dimensions
        and generated_dimensions != existing_dimensions
    ):
        raise EmbeddingProviderInvalidResponse(
            "New Param 2 embeddings do not match the stored vector dimension; "
            "run this command with --reindex."
        )

    updated = 0
    try:
        async with SessionFactory() as session:
            for document_id, vector in generated:
                statement = update(MultilingualDocument).where(
                    MultilingualDocument.id == document_id
                )
                if not reindex:
                    statement = statement.where(
                        MultilingualDocument.embedding.is_(None)
                    )
                result = await session.execute(
                    statement.values(embedding=vector)
                )
                updated += max(result.rowcount or 0, 0)
            await session.commit()
    except SQLAlchemyError as error:
        raise EmbeddingIndexDatabaseError(
            "Could not persist Param 2 embeddings to PostgreSQL."
        ) from error

    return updated
