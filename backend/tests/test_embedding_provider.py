import asyncio

import pytest

from app.services.embedding_provider import (
    EmbeddingProviderNotConfigured,
    embedding_provider,
)


def test_param2_provider_fails_explicitly_until_official_contract_is_configured() -> None:
    with pytest.raises(EmbeddingProviderNotConfigured, match="official API documentation"):
        asyncio.run(embedding_provider.embed("scheme search", "en"))
