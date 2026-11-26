
import uuid

from datetime import datetime, timezone

from sqlalchemy import (
    Boolean,
    DateTime,
    Integer,
    Numeric,
    String,
    Text,
    JSON,
)
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column

from app.database.base import Base


class Product(Base):
    __tablename__ = "products"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
    )

    name: Mapped[str] = mapped_column(String(200), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)

    category: Mapped[str] = mapped_column(String(100), nullable=False)
    sub_category: Mapped[str | None] = mapped_column(String(100))

    sku: Mapped[str] = mapped_column(
        String(50), unique=True, nullable=False
    )
    url_slug: Mapped[str] = mapped_column(
        String(220), unique=True, nullable=False
    )

    original_price: Mapped[float] = mapped_column(
        Numeric(12, 2), nullable=False
    )
    discounted_price: Mapped[float | None] = mapped_column(
        Numeric(12, 2)
    )

    tax_rate: Mapped[float] = mapped_column(
        Numeric(5, 2), default=18
    )
    gst_included: Mapped[bool] = mapped_column(
        Boolean, default=True
    )

    stock: Mapped[int] = mapped_column(Integer, default=0)
    low_stock_threshold: Mapped[int] = mapped_column(
        Integer, default=10
    )

    status: Mapped[str] = mapped_column(
        String(20), default="Draft"
    )

    tags: Mapped[list] = mapped_column(JSON, default=list)
    sizes: Mapped[list] = mapped_column(JSON, default=list)
    colors: Mapped[list] = mapped_column(JSON, default=list)
    images: Mapped[list] = mapped_column(JSON, default=list)

    weight: Mapped[float | None] = mapped_column(Numeric(10, 2))
    length: Mapped[float | None] = mapped_column(Numeric(10, 2))
    width: Mapped[float | None] = mapped_column(Numeric(10, 2))
    height: Mapped[float | None] = mapped_column(Numeric(10, 2))

    is_fragile: Mapped[bool] = mapped_column(
        Boolean, default=False
    )

    meta_title: Mapped[str | None] = mapped_column(String(200))
    meta_description: Mapped[str | None] = mapped_column(Text)

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
    )

    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc),
    )