from typing import Protocol


class EmbeddingProviderNotConfigured(RuntimeError):
    pass


class EmbeddingProvider(Protocol):
    async def embed(self, text: str, language: str) -> list[float]:
        """Return a Param 2 embedding after its official API contract is configured."""
        ...


class Param2EmbeddingProvider:
    async def embed(self, text: str, language: str) -> list[float]:
        raise EmbeddingProviderNotConfigured(
            "BharatGen Param 2 Embedding is not configured. "
            "The official API documentation is required before search can run."
        )


embedding_provider: EmbeddingProvider = Param2EmbeddingProvider()
