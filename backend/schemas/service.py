from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime


class CategoryOut(BaseModel):
    id: int
    name: str
    icon: Optional[str] = None
    description: Optional[str] = None
    sort_order: int

    model_config = {"from_attributes": True}


class ServiceOut(BaseModel):
    id: int
    category_id: int
    name: str
    description: Optional[str] = None
    price: float
    duration_mins: int
    image: Optional[str] = None
    is_active: bool

    model_config = {"from_attributes": True}


class CategoryWithServices(CategoryOut):
    services: List[ServiceOut] = []
