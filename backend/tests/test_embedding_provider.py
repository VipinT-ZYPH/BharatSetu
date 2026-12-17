import asyncio
import json

import httpx
import pytest
from pydantic import SecretStr

from app.config import Settings
from app.services.embedding_provider import (
    EmbeddingProviderAPIError,
    EmbeddingProviderInvalidResponse,
    EmbeddingProviderNotConfigured,
    Param2EmbeddingProvider,
)

API_URL = "https://api-3cf4b59f.bharatgen.com/v1/embeddings"


def _settings(api_key: str | None = "test-token") -> Settings:
    return Settings(
        _env_file=None,
        param2_api_key=SecretStr(api_key) if api_key is not None else None,
        param2_api_url=API_URL,
    )


def test_param2_provider_sends_documented_request_and_parses_embedding() -> None:
    observed: dict[str, object] = {}

    def handle(request: httpx.Request) -> httpx.Response:
        observed["url"] = str(request.url)
        observed["authorization"] = request.headers.get("Authorization")
        observed["body"] = json.loads(request.content)
        return httpx.Response(
            200,
            json={
                "object": "list",
                "data": [
                    {
                        "object": "embedding",
                        "index": 0,
                        "embedding": [0.25, -0.5, 1],
                    }
                ],
                "model": "param2-embedding",
            },
        )

    async def run() -> list[float]:
        async with httpx.AsyncClient(
            transport=httpx.MockTransport(handle)
        ) as client:
            provider = Param2EmbeddingProvider(
                settings=_settings(),
                http_client=client,
            )
            return await provider.embed("scheme search", "en")

    assert asyncio.run(run()) == [0.25, -0.5, 1.0]
    assert observed == {
        "url": API_URL,
        "authorization": "Bearer test-token",
        "body": {"model": "param2-embedding", "input": "scheme search"},
    }


def test_param2_provider_reports_missing_api_key() -> None:
    async def run() -> None:
        async with httpx.AsyncClient() as client:
            provider = Param2EmbeddingProvider(
                settings=_settings(api_key=None),
                http_client=client,
            )
            with pytest.raises(
                EmbeddingProviderNotConfigured, match="PARAM2_API_KEY"
            ):
                await provider.embed("query", "en")

    asyncio.run(run())


def test_param2_provider_reports_api_status_failure() -> None:
    def handle(_: httpx.Request) -> httpx.Response:
        return httpx.Response(401)

    async def run() -> None:
        async with httpx.AsyncClient(
            transport=httpx.MockTransport(handle)
        ) as client:
            provider = Param2EmbeddingProvider(
                settings=_settings(),
                http_client=client,
            )
            with pytest.raises(EmbeddingProviderAPIError, match="HTTP 401"):
                await provider.embed("query", "en")

    asyncio.run(run())


def test_param2_provider_retries_temporary_connection_failure() -> None:
    attempts = 0

    def handle(request: httpx.Request) -> httpx.Response:
        nonlocal attempts
        attempts += 1
        if attempts == 1:
            raise httpx.ConnectError("Temporary DNS failure", request=request)
        return httpx.Response(200, json={"data": [{"embedding": [0.25]}]})

    async def run() -> list[float]:
        async with httpx.AsyncClient(
            transport=httpx.MockTransport(handle)
        ) as client:
            provider = Param2EmbeddingProvider(
                settings=_settings(),
                http_client=client,
            )
            return await provider.embed("query", "en")

    assert asyncio.run(run()) == [0.25]
    assert attempts == 2


def test_param2_provider_reports_exhausted_connection_retries() -> None:
    attempts = 0

    def handle(request: httpx.Request) -> httpx.Response:
        nonlocal attempts
        attempts += 1
        raise httpx.ConnectError("DNS unavailable", request=request)

    async def run() -> None:
        async with httpx.AsyncClient(
            transport=httpx.MockTransport(handle)
        ) as client:
            provider = Param2EmbeddingProvider(
                settings=_settings(),
                http_client=client,
            )
            with pytest.raises(
                EmbeddingProviderAPIError, match="after 3 attempts"
            ):
                await provider.embed("query", "en")

    asyncio.run(run())
    assert attempts == 3


def test_param2_provider_rejects_malformed_embedding_response() -> None:
    def handle(_: httpx.Request) -> httpx.Response:
        return httpx.Response(200, json={"data": [{"embedding": [0.1, "bad"]}]})

    async def run() -> None:
        async with httpx.AsyncClient(
            transport=httpx.MockTransport(handle)
        ) as client:
            provider = Param2EmbeddingProvider(
                settings=_settings(),
                http_client=client,
            )
            with pytest.raises(EmbeddingProviderInvalidResponse, match="invalid"):
                await provider.embed("query", "en")

    asyncio.run(run())
