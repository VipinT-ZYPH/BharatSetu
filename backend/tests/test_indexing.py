import asyncio

import pytest
from sqlalchemy.exc import SQLAlchemyError

from app.services.indexing import index_existing_documents
from app.services.indexing import EmbeddingIndexDatabaseError


class FakeResult:
    def __init__(self, rows: list[object] | None = None, rowcount: int = 0) -> None:
        self._rows = rows or []
        self.rowcount = rowcount

    def all(self) -> list[object]:
        return self._rows


class FakeSession:
    def __init__(self, factory: "FakeSessionFactory") -> None:
        self.factory = factory

    async def __aenter__(self) -> "FakeSession":
        return self

    async def __aexit__(self, *_: object) -> None:
        return None

    async def scalar(self, _: object) -> int:
        return len(self.factory.documents)

    async def scalars(self, _: object) -> FakeResult:
        return FakeResult(self.factory.dimensions)

    async def execute(self, statement: object) -> FakeResult:
        if getattr(statement, "is_select", False):
            self.factory.read_statement = statement
            return FakeResult(self.factory.documents)
        self.factory.update_statements.append(statement)
        return FakeResult(rowcount=1)

    async def commit(self) -> None:
        self.factory.committed = True


class FakeSessionFactory:
    def __init__(self, documents: list[object]) -> None:
        self.documents = documents
        self.dimensions: list[int] = []
        self.update_statements: list[object] = []
        self.read_statement: object | None = None
        self.committed = False
        self.sessions = 0

    def __call__(self) -> FakeSession:
        self.sessions += 1
        return FakeSession(self)


class FakeEmbeddingProvider:
    def __init__(self) -> None:
        self.calls: list[tuple[str, str]] = []

    async def embed(self, text: str, language: str) -> list[float]:
        self.calls.append((text, language))
        return [0.1, 0.2]


class FailingSession:
    async def __aenter__(self) -> "FailingSession":
        return self

    async def __aexit__(self, *_: object) -> None:
        return None

    async def scalar(self, _: object) -> int:
        raise SQLAlchemyError("database unavailable")


def test_indexing_updates_existing_documents_without_inserting_rows(
    monkeypatch,
) -> None:
    documents = [
        (1, "en", "English scheme"),
        (2, "hi", "हिंदी योजना"),
        (3, "mr", "मराठी योजना"),
    ]
    factory = FakeSessionFactory(documents)
    provider = FakeEmbeddingProvider()
    monkeypatch.setattr("app.services.indexing.SessionFactory", factory)

    count = asyncio.run(index_existing_documents(provider=provider))

    assert count == len(documents)
    assert provider.calls == [
        ("English scheme", "en"),
        ("हिंदी योजना", "hi"),
        ("मराठी योजना", "mr"),
    ]
    assert len(factory.update_statements) == len(documents)
    assert all(statement.is_update for statement in factory.update_statements)
    assert "embedding IS NULL" in str(factory.read_statement)
    assert factory.committed


def test_indexing_reports_database_read_errors(monkeypatch) -> None:
    monkeypatch.setattr("app.services.indexing.SessionFactory", FailingSession)

    with pytest.raises(
        EmbeddingIndexDatabaseError, match="Could not read multilingual documents"
    ):
        asyncio.run(index_existing_documents(provider=FakeEmbeddingProvider()))
