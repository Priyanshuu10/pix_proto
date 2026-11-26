
from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


# Used when creating a new product
class ProductCreate(BaseModel):
    name: str = Field(min_length=1, max_length=200)
    description: str

    category: str
    sub_category: str | None = None

    sku: str = Field(min_length=1, max_length=50)
    url_slug: str = Field(min_length=1, max_length=220)

    original_price: float = Field(gt=0)
    discounted_price: float | None = Field(default=None, gt=0)

    tax_rate: float = Field(default=18, ge=0, le=100)
    gst_included: bool = True

    stock: int = Field(default=0, ge=0)
    low_stock_threshold: int = Field(default=10, ge=0)

    status: str = "Draft"

    tags: list = Field(default_factory=list)
    sizes: list = Field(default_factory=list)
    colors: list = Field(default_factory=list)
    images: list = Field(default_factory=list)

    weight: float | None = None
    length: float | None = None
    width: float | None = None
    height: float | None = None

    is_fragile: bool = False

    meta_title: str | None = None
    meta_description: str | None = None


# Used when updating an existing product
class ProductUpdate(ProductCreate):
    pass


# Used when returning product information to the frontend
class ProductResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID

    name: str
    description: str

    category: str
    sub_category: str | None

    sku: str
    url_slug: str

    original_price: float
    discounted_price: float | None

    tax_rate: float
    gst_included: bool

    stock: int
    low_stock_threshold: int

    status: str

    tags: list
    sizes: list
    colors: list
    images: list

    weight: float | None
    length: float | None
    width: float | None
    height: float | None

    is_fragile: bool

    meta_title: str | None
    meta_description: str | None

    created_at: datetime
    updated_at: datetime