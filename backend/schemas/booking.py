from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class BookingCreate(BaseModel):
    professional_id: int
    service_id: int
    scheduled_at: datetime
    address: str
    notes: Optional[str] = None


class BookingStatusUpdate(BaseModel):
    status: str


class BookingOut(BaseModel):
    id: int
    customer_id: int
    professional_id: int
    service_id: int
    scheduled_at: datetime
    address: str
    status: str
    total_price: float
    notes: Optional[str] = None
    created_at: datetime
    # Nested info
    customer_name: Optional[str] = None
    professional_name: Optional[str] = None
    service_name: Optional[str] = None

    model_config = {"from_attributes": True}
