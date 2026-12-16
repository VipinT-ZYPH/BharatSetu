from datetime import date, datetime
from typing import Any

from pgvector.sqlalchemy import Vector
from sqlalchemy import (
    Boolean,
    Date,
    DateTime,
    ForeignKey,
    Index,
    Integer,
    String,
    Text,
    UniqueConstraint,
    func,
)
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class Scheme(Base):
    __tablename__ = "schemes"

    id: Mapped[str] = mapped_column(String(120), primary_key=True)
    slug: Mapped[str] = mapped_column(String(180), unique=True, index=True)
    title: Mapped[str] = mapped_column(Text)
    department: Mapped[str] = mapped_column(Text)
    ministry: Mapped[str] = mapped_column(Text)
    category: Mapped[str] = mapped_column(String(100), index=True)
    applicable_state: Mapped[str] = mapped_column(String(120), index=True)
    government_level: Mapped[str] = mapped_column(String(80), index=True)
    benefit_type: Mapped[str] = mapped_column(String(100))
    benefit_headline: Mapped[str] = mapped_column(Text)
    short_description: Mapped[str] = mapped_column(Text)
    full_description: Mapped[str] = mapped_column(Text)
    eligibility_criteria: Mapped[list[str]] = mapped_column(JSONB)
    benefits: Mapped[list[str]] = mapped_column(JSONB)
    required_documents: Mapped[list[str]] = mapped_column(JSONB)
    application_procedure: Mapped[list[str]] = mapped_column(JSONB)
    official_url: Mapped[str] = mapped_column(Text)
    last_verified_date: Mapped[date] = mapped_column(Date)
    featured: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    translations: Mapped[dict[str, Any]] = mapped_column(JSONB)
    eligibility_rules: Mapped[dict[str, Any]] = mapped_column(JSONB)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )

    documents: Mapped[list["MultilingualDocument"]] = relationship(
        back_populates="scheme", cascade="all, delete-orphan"
    )


class MultilingualDocument(Base):
    __tablename__ = "multilingual_documents"
    __table_args__ = (
        UniqueConstraint("scheme_id", "language", name="uq_scheme_document_language"),
        Index("ix_multilingual_documents_language", "language"),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    scheme_id: Mapped[str] = mapped_column(
        ForeignKey("schemes.id", ondelete="CASCADE"), index=True
    )
    language: Mapped[str] = mapped_column(String(8))
    content: Mapped[str] = mapped_column(Text)
    embedding: Mapped[list[float] | None] = mapped_column(Vector(), nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )

    scheme: Mapped[Scheme] = relationship(back_populates="documents")
