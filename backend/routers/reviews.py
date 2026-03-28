from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List

from ..database import get_db
from ..models.review import Review
from ..models.booking import Booking, BookingStatus, Professional
from ..models.user import User
from ..schemas.review import ReviewCreate, ReviewOut
from ..utils.auth import get_current_user

router = APIRouter(prefix="/reviews", tags=["Reviews"])


@router.post("/", response_model=ReviewOut)
def create_review(
    data: ReviewCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    booking = db.query(Booking).filter(Booking.id == data.booking_id).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    if booking.customer_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not your booking")
    if booking.status != BookingStatus.COMPLETED:
        raise HTTPException(status_code=400, detail="Booking must be completed to review")
    if db.query(Review).filter(Review.booking_id == data.booking_id).first():
        raise HTTPException(status_code=400, detail="Already reviewed")

    review = Review(
        booking_id=data.booking_id,
        customer_id=current_user.id,
        professional_id=booking.professional_id,
        rating=data.rating,
        comment=data.comment,
    )
    db.add(review)

    # Update professional rating
    pro = db.query(Professional).filter(Professional.id == booking.professional_id).first()
    if pro:
        avg = db.query(func.avg(Review.rating)).filter(
            Review.professional_id == pro.id
        ).scalar()
        pro.rating = round(float(avg or data.rating), 1)
        pro.total_jobs += 1

    db.commit()
    db.refresh(review)

    return ReviewOut(
        id=review.id,
        booking_id=review.booking_id,
        customer_id=review.customer_id,
        professional_id=review.professional_id,
        rating=review.rating,
        comment=review.comment,
        created_at=review.created_at,
        customer_name=current_user.name,
    )


@router.get("/professional/{professional_id}", response_model=List[ReviewOut])
def get_professional_reviews(professional_id: int, db: Session = Depends(get_db)):
    reviews = (
        db.query(Review, User.name)
        .join(User, Review.customer_id == User.id)
        .filter(Review.professional_id == professional_id)
        .order_by(Review.created_at.desc())
        .all()
    )
    return [
        ReviewOut(
            id=r.id,
            booking_id=r.booking_id,
            customer_id=r.customer_id,
            professional_id=r.professional_id,
            rating=r.rating,
            comment=r.comment,
            created_at=r.created_at,
            customer_name=name,
        )
        for r, name in reviews
    ]
