from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from ..database import get_db
from ..models.booking import Booking, BookingStatus, Professional
from ..models.service import Service
from ..models.user import User, UserRole
from ..schemas.booking import BookingCreate, BookingOut, BookingStatusUpdate
from ..utils.auth import get_current_user

router = APIRouter(prefix="/bookings", tags=["Bookings"])


def _booking_to_out(booking: Booking, db: Session) -> BookingOut:
    customer = db.query(User).filter(User.id == booking.customer_id).first()
    pro = db.query(Professional).filter(Professional.id == booking.professional_id).first()
    pro_user = db.query(User).filter(User.id == pro.user_id).first() if pro else None
    service = db.query(Service).filter(Service.id == booking.service_id).first()

    return BookingOut(
        id=booking.id,
        customer_id=booking.customer_id,
        professional_id=booking.professional_id,
        service_id=booking.service_id,
        scheduled_at=booking.scheduled_at,
        address=booking.address,
        status=booking.status.value if isinstance(booking.status, BookingStatus) else booking.status,
        total_price=booking.total_price,
        notes=booking.notes,
        created_at=booking.created_at,
        customer_name=customer.name if customer else None,
        professional_name=pro_user.name if pro_user else None,
        service_name=service.name if service else None,
    )


@router.post("/", response_model=BookingOut)
def create_booking(
    data: BookingCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = db.query(Service).filter(Service.id == data.service_id).first()
    if not service:
        raise HTTPException(status_code=404, detail="Service not found")

    pro = db.query(Professional).filter(Professional.id == data.professional_id).first()
    if not pro:
        raise HTTPException(status_code=404, detail="Professional not found")

    booking = Booking(
        customer_id=current_user.id,
        professional_id=data.professional_id,
        service_id=data.service_id,
        scheduled_at=data.scheduled_at,
        address=data.address,
        total_price=service.price,
        notes=data.notes,
        status=BookingStatus.PENDING,
    )
    db.add(booking)
    db.commit()
    db.refresh(booking)
    return _booking_to_out(booking, db)


@router.get("/all", response_model=List[BookingOut])
def all_bookings(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    if current_user.role != UserRole.ADMIN:
        raise HTTPException(status_code=403, detail="Admin access required")
    bookings = db.query(Booking).order_by(Booking.created_at.desc()).all()
    return [_booking_to_out(b, db) for b in bookings]


@router.get("/my", response_model=List[BookingOut])
def my_bookings(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    bookings = (
        db.query(Booking)
        .filter(Booking.customer_id == current_user.id)
        .order_by(Booking.created_at.desc())
        .all()
    )
    return [_booking_to_out(b, db) for b in bookings]


@router.get("/{booking_id}", response_model=BookingOut)
def get_booking(
    booking_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    booking = db.query(Booking).filter(Booking.id == booking_id).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    return _booking_to_out(booking, db)


@router.patch("/{booking_id}/status", response_model=BookingOut)
def update_booking_status(
    booking_id: int,
    data: BookingStatusUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    booking = db.query(Booking).filter(Booking.id == booking_id).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")

    booking.status = BookingStatus(data.status)
    db.commit()
    db.refresh(booking)
    return _booking_to_out(booking, db)
