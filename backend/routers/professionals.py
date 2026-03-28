from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from pydantic import BaseModel

from ..database import get_db
from ..models.booking import Professional
from ..models.user import User

router = APIRouter(prefix="/professionals", tags=["Professionals"])


class ProfessionalOut(BaseModel):
    id: int
    user_id: int
    name: str
    bio: Optional[str] = None
    skills: Optional[str] = None
    rating: float
    total_jobs: int
    city: Optional[str] = None
    is_available: bool
    verified: bool

    model_config = {"from_attributes": True}


@router.get("/", response_model=List[ProfessionalOut])
def list_professionals(
    city: Optional[str] = None,
    skill: Optional[str] = None,
    db: Session = Depends(get_db),
):
    query = db.query(Professional, User.name).join(User, Professional.user_id == User.id).filter(
        Professional.is_available == True
    )
    if city:
        query = query.filter(Professional.city.ilike(f"%{city}%"))
    if skill:
        query = query.filter(Professional.skills.ilike(f"%{skill}%"))

    results = query.all()
    return [
        ProfessionalOut(
            id=pro.id,
            user_id=pro.user_id,
            name=name,
            bio=pro.bio,
            skills=pro.skills,
            rating=pro.rating,
            total_jobs=pro.total_jobs,
            city=pro.city,
            is_available=pro.is_available,
            verified=pro.verified,
        )
        for pro, name in results
    ]


@router.get("/{professional_id}", response_model=ProfessionalOut)
def get_professional(professional_id: int, db: Session = Depends(get_db)):
    result = (
        db.query(Professional, User.name)
        .join(User, Professional.user_id == User.id)
        .filter(Professional.id == professional_id)
        .first()
    )
    if not result:
        raise HTTPException(status_code=404, detail="Professional not found")
    pro, name = result
    return ProfessionalOut(
        id=pro.id,
        user_id=pro.user_id,
        name=name,
        bio=pro.bio,
        skills=pro.skills,
        rating=pro.rating,
        total_jobs=pro.total_jobs,
        city=pro.city,
        is_available=pro.is_available,
        verified=pro.verified,
    )
