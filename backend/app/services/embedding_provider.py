import asyncio
from math import isfinite
from typing import Protocol

import httpx

from app.config import Settings, get_settings


class EmbeddingProviderError(RuntimeError):
    status_code = 502


class EmbeddingProviderNotConfigured(EmbeddingProviderError):
    status_code = 503


class EmbeddingIndexUnavailable(EmbeddingProviderError):
    status_code = 503


class EmbeddingProviderAPIError(EmbeddingProviderError):
    pass


class EmbeddingProviderInvalidResponse(EmbeddingProviderError):
    pass


class EmbeddingProvider(Protocol):
    async def embed(self, text: str, language: str) -> list[float]:
        """Return a Param 2 embedding for the supplied text."""
        ...


class Param2EmbeddingProvider:
    model = "param2-embedding"
    connection_retries = 2

    def __init__(
        self,
        settings: Settings | None = None,
        http_client: httpx.AsyncClient | None = None,
    ) -> None:
        self.settings = settings or get_settings()
        self.http_client = http_client

    async def embed(self, text: str, language: str) -> list[float]:
        del language  # Param 2 detects language from the input text.
        api_key = self.settings.param2_api_key
        if api_key is None or not api_key.get_secret_value().strip():
            raise EmbeddingProviderNotConfigured(
                "BharatGen Param 2 API key is missing; configure PARAM2_API_KEY."
            )

        request = {
            "model": self.model,
            "input": text,
        }
        headers = {
            "Authorization": f"Bearer {api_key.get_secret_value()}",
        }

        try:
            if self.http_client is None:
                async with httpx.AsyncClient(
                    timeout=self.settings.param2_api_timeout_seconds
                ) as client:
                    response = await self._post_with_retries(
                        client, request, headers
                    )
            else:
                response = await self._post_with_retries(
                    self.http_client, request, headers
                )
            response.raise_for_status()
        except httpx.ConnectError as error:
            raise EmbeddingProviderAPIError(
                "Could not connect to the BharatGen Param 2 API after "
                f"{self.connection_retries + 1} attempts."
            ) from error
        except httpx.TimeoutException as error:
            raise EmbeddingProviderAPIError(
                "The BharatGen Param 2 API request timed out."
            ) from error
        except httpx.HTTPStatusError as error:
            raise EmbeddingProviderAPIError(
                f"The BharatGen Param 2 API returned HTTP "
                f"{error.response.status_code}."
            ) from error
        except httpx.RequestError as error:
            raise EmbeddingProviderAPIError(
                "The BharatGen Param 2 API request failed due to a network error."
            ) from error

        try:
            payload = response.json()
        except ValueError as error:
            raise EmbeddingProviderInvalidResponse(
                "The BharatGen Param 2 API returned invalid JSON."
            ) from error

        if not isinstance(payload, dict):
            raise EmbeddingProviderInvalidResponse(
                "The BharatGen Param 2 API response must be a JSON object."
            )
        data = payload.get("data")
        if not isinstance(data, list) or len(data) != 1:
            raise EmbeddingProviderInvalidResponse(
                "The BharatGen Param 2 API response must contain one embedding in data."
            )
        result = data[0]
        if not isinstance(result, dict):
            raise EmbeddingProviderInvalidResponse(
                "The BharatGen Param 2 API embedding entry must be an object."
            )
        values = result.get("embedding")
        if (
            not isinstance(values, list)
            or not values
            or any(
                isinstance(value, bool)
                or not isinstance(value, (int, float))
                or not isfinite(value)
                for value in values
            )
        ):
            raise EmbeddingProviderInvalidResponse(
                "The BharatGen Param 2 API returned an invalid embedding vector."
            )
        return [float(value) for value in values]

    async def _post_with_retries(
        self,
        client: httpx.AsyncClient,
        request: dict[str, str],
        headers: dict[str, str],
    ) -> httpx.Response:
        for attempt in range(self.connection_retries + 1):
            try:
                return await client.post(
                    self.settings.param2_api_url,
                    json=request,
                    headers=headers,
                )
            except (httpx.ConnectError, httpx.ConnectTimeout):
                if attempt == self.connection_retries:
                    raise
                await asyncio.sleep(0.25 * (2**attempt))
        raise RuntimeError("Param 2 connection retry loop ended unexpectedly.")


embedding_provider: EmbeddingProvider = Param2EmbeddingProvider()
