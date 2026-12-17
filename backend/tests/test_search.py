import asyncio
from types import SimpleNamespace
from unittest.mock import AsyncMock

import pytest

from app.schemas import LanguageCode, SUPPORTED_LANGUAGES, SearchRequest
from app.services.embedding_provider import EmbeddingIndexUnavailable
from app.services.search import search_schemes
from app.services.similarity import find_similar_schemes


class EmptyScalarResult:
    def all(self) -> list[int]:
        return []


@pytest.mark.parametrize(
    "expected_language", [code for code, _, _ in SUPPORTED_LANGUAGES]
)
def test_search_passes_original_query_and_requires_persisted_embeddings(
    expected_language: LanguageCode, monkeypatch: pytest.MonkeyPatch
) -> None:
    class Provider:
        async def embed(self, text: str, language: str) -> list[float]:
            assert (text, language) == (
                "original multilingual query",
                expected_language,
            )
            return [0.1, 0.2]

    monkeypatch.setattr("app.services.search.embedding_provider", Provider())
    session = SimpleNamespace(
        scalars=AsyncMock(return_value=EmptyScalarResult()),
        execute=AsyncMock(),
    )
    request = SearchRequest(
        query="original multilingual query", language=expected_language
    )

    with pytest.raises(EmbeddingIndexUnavailable, match="No Param 2 embeddings"):
        asyncio.run(search_schemes(session, request))

    session.execute.assert_not_awaited()


def test_similar_schemes_do_not_fall_back_to_metadata_scores() -> None:
    session = SimpleNamespace(
        scalar=AsyncMock(return_value=None),
        execute=AsyncMock(),
    )

    with pytest.raises(EmbeddingIndexUnavailable, match="no Param 2 embedding"):
        asyncio.run(
            find_similar_schemes(session, SimpleNamespace(id="scheme-1"), limit=3)
        )

    session.execute.assert_not_awaited()
