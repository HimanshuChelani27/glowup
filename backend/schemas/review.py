from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class ReviewCreate(BaseModel):
    booking_id: int
    rating: float
    comment: Optional[str] = None


class ReviewOut(BaseModel):
    id: int
    booking_id: int
    customer_id: int
    professional_id: int
    rating: float
    comment: Optional[str] = None
    created_at: datetime
    customer_name: Optional[str] = None

    model_config = {"from_attributes": True}
