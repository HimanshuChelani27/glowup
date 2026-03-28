from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import engine, Base
from .routers import auth, services, professionals, bookings, reviews

# Create all tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="GlowUp API",
    description="On-demand home beauty services platform",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(services.router)
app.include_router(professionals.router)
app.include_router(bookings.router)
app.include_router(reviews.router)


@app.get("/")
def root():
    return {"message": "Welcome to GlowUp API", "docs": "/docs"}
