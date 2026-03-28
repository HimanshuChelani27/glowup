"""Seed script — run with: python -m backend.utils.seed"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", ".."))

from backend.database import engine, SessionLocal, Base
from backend.models.user import User, UserRole
from backend.models.service import Category, Service
from backend.models.booking import Professional
from backend.utils.auth import hash_password

Base.metadata.create_all(bind=engine)
db = SessionLocal()

# ── Users ────────────────────────────────────────────────────────
customers = [
    User(name="Priya Sharma", email="priya@test.com", phone="9000000001", password_hash=hash_password("test1234"), role=UserRole.CUSTOMER, city="Delhi"),
    User(name="Ananya Gupta", email="ananya@test.com", phone="9000000002", password_hash=hash_password("test1234"), role=UserRole.CUSTOMER, city="Mumbai"),
    User(name="Rahul Verma", email="rahul@test.com", phone="9000000003", password_hash=hash_password("test1234"), role=UserRole.CUSTOMER, city="Bangalore"),
]
pro_users = [
    User(name="Neha Kapoor", email="neha@pro.com", phone="9100000001", password_hash=hash_password("test1234"), role=UserRole.PROFESSIONAL, city="Delhi"),
    User(name="Sunita Reddy", email="sunita@pro.com", phone="9100000002", password_hash=hash_password("test1234"), role=UserRole.PROFESSIONAL, city="Mumbai"),
    User(name="Kavita Nair", email="kavita@pro.com", phone="9100000003", password_hash=hash_password("test1234"), role=UserRole.PROFESSIONAL, city="Bangalore"),
    User(name="Meera Joshi", email="meera@pro.com", phone="9100000004", password_hash=hash_password("test1234"), role=UserRole.PROFESSIONAL, city="Delhi"),
    User(name="Ritu Singh", email="ritu@pro.com", phone="9100000005", password_hash=hash_password("test1234"), role=UserRole.PROFESSIONAL, city="Mumbai"),
]
for u in customers + pro_users:
    db.add(u)
db.commit()

# ── Professionals ────────────────────────────────────────────────
professionals = [
    Professional(user_id=pro_users[0].id, bio="Expert in facials & skincare with 8 years experience", skills="facial,cleanup,skincare", rating=4.8, total_jobs=320, city="Delhi", is_available=True, verified=True),
    Professional(user_id=pro_users[1].id, bio="Bridal makeup specialist, featured in Vogue India", skills="makeup,bridal,party", rating=4.9, total_jobs=450, city="Mumbai", is_available=True, verified=True),
    Professional(user_id=pro_users[2].id, bio="Certified massage therapist, trained in Bali", skills="massage,spa,aromatherapy", rating=4.7, total_jobs=280, city="Bangalore", is_available=True, verified=True),
    Professional(user_id=pro_users[3].id, bio="Hair color & styling expert, L'Oreal certified", skills="haircut,coloring,keratin,hairstyling", rating=4.6, total_jobs=190, city="Delhi", is_available=True, verified=True),
    Professional(user_id=pro_users[4].id, bio="All-rounder beauty professional, 5 years experience", skills="waxing,manicure,pedicure,threading", rating=4.5, total_jobs=210, city="Mumbai", is_available=True, verified=True),
]
for p in professionals:
    db.add(p)
db.commit()

# ── Categories & Services ────────────────────────────────────────
seed_data = {
    ("Facial & Cleanup", "spa", "Professional facials and skin treatments at home", 1): [
        ("Gold Facial", "24-karat gold facial for radiant, glowing skin", 1499, 60),
        ("Fruit Facial", "Natural fruit extracts for fresh, rejuvenated skin", 899, 45),
        ("De-Tan Facial", "Remove sun tan and restore natural complexion", 799, 40),
        ("Vitamin C Brightening Facial", "Brightening treatment with vitamin C serum", 1299, 50),
        ("Clean-Up", "Deep cleansing and pore minimizing treatment", 599, 30),
        ("Anti-Aging Facial", "Collagen-boosting treatment for youthful skin", 1799, 60),
    ],
    ("Hair Care", "cut", "Professional hair services at your doorstep", 2): [
        ("Women's Haircut", "Precision haircut by expert stylist", 499, 30),
        ("Hair Coloring (Global)", "Full head hair coloring with premium products", 2499, 90),
        ("Root Touch-Up", "Color roots to match existing hair color", 999, 45),
        ("Keratin Hair Spa", "Deep conditioning keratin treatment", 1499, 60),
        ("Blow Dry & Styling", "Professional blow dry and styling", 699, 40),
        ("Hair Straightening", "Temporary straightening with blow dry", 899, 50),
    ],
    ("Waxing", "leaf", "Smooth, salon-quality waxing at home", 3): [
        ("Full Body Wax", "Complete body waxing with premium wax", 1599, 75),
        ("Full Arms Wax", "Both arms including underarms", 399, 20),
        ("Full Legs Wax", "Both legs complete waxing", 499, 25),
        ("Underarms Wax", "Quick and clean underarm waxing", 149, 10),
        ("Upper Lip Wax", "Gentle upper lip waxing", 79, 5),
        ("Bikini Wax", "Professional bikini line waxing", 499, 15),
    ],
    ("Manicure & Pedicure", "hand", "Pamper your hands and feet", 4): [
        ("Classic Manicure", "Nail shaping, cuticle care, and polish", 499, 30),
        ("Classic Pedicure", "Foot soak, scrub, and nail care", 599, 35),
        ("Spa Manicure", "Luxury manicure with paraffin wax treatment", 799, 40),
        ("Spa Pedicure", "Luxury pedicure with foot massage", 899, 45),
        ("Gel Manicure", "Long-lasting gel polish manicure", 999, 40),
        ("Mani-Pedi Combo", "Complete hand and foot care package", 999, 60),
    ],
    ("Makeup", "star", "Professional makeup for every occasion", 5): [
        ("Party Makeup", "Glamorous makeup for parties and events", 2499, 60),
        ("Bridal Makeup", "Complete bridal makeup with airbrush", 14999, 120),
        ("Engagement Makeup", "Stunning look for your special day", 7999, 90),
        ("HD Makeup", "High-definition camera-ready makeup", 3499, 75),
        ("Natural/Everyday Makeup", "Subtle everyday glam look", 1499, 45),
    ],
    ("Massage & Spa", "heart", "Relaxing massage therapy at home", 6): [
        ("Swedish Massage", "Full body relaxation massage", 1499, 60),
        ("Deep Tissue Massage", "Intense pressure for muscle relief", 1799, 60),
        ("Aromatherapy Massage", "Essential oil massage for mind & body", 1999, 75),
        ("Head & Shoulder Massage", "Stress relief head massage", 599, 30),
        ("Foot Reflexology", "Pressure point foot massage", 799, 40),
        ("Hot Stone Massage", "Heated stone therapy for deep relaxation", 2499, 75),
    ],
    ("Bridal Package", "gift", "Complete bridal beauty packages", 7): [
        ("Pre-Bridal Package (1 Month)", "4-week bridal prep with facials, cleanup & more", 9999, 240),
        ("Pre-Bridal Package (2 Weeks)", "2-week intensive bridal prep", 5999, 150),
        ("Bridal Day Package", "Complete D-day makeup, hair & draping", 19999, 180),
        ("Mehendi Application", "Professional mehendi for bride", 4999, 120),
    ],
    ("Men's Grooming", "user", "Professional grooming for men", 8): [
        ("Men's Haircut", "Trendy haircut by expert barber", 399, 25),
        ("Beard Trim & Styling", "Shape and style your beard", 249, 15),
        ("Men's Facial", "Deep cleansing facial for men", 799, 40),
        ("Men's Head Massage", "Relaxing champi with oil", 399, 25),
        ("Men's Pedicure", "Foot care and grooming for men", 499, 30),
        ("Men's Full Body Massage", "Relaxing full body massage", 1499, 60),
    ],
    ("Nail Art", "brush", "Creative nail art and extensions", 9): [
        ("Basic Nail Art", "Simple designs on all nails", 599, 30),
        ("French Tips", "Classic French manicure style", 699, 25),
        ("Gel Extensions", "Gel nail extensions for length", 1999, 60),
        ("Acrylic Extensions", "Acrylic nail extensions", 2499, 75),
        ("Nail Art (Per Nail)", "Custom art on individual nails", 99, 10),
    ],
    ("Threading & Bleach", "eye", "Quick face grooming services", 10): [
        ("Eyebrow Threading", "Perfect eyebrow shaping", 49, 10),
        ("Upper Lip Threading", "Clean upper lip threading", 29, 5),
        ("Full Face Threading", "Eyebrow, upper lip, chin & forehead", 149, 20),
        ("Face Bleach", "Brighten facial skin with oxylife bleach", 399, 20),
        ("Arms Bleach", "Lighten arm hair for fair look", 499, 25),
        ("Full Body Bleach", "Complete body bleach treatment", 1299, 45),
    ],
}

for (cat_name, icon, desc, order), services_list in seed_data.items():
    cat = Category(name=cat_name, icon=icon, description=desc, sort_order=order)
    db.add(cat)
    db.flush()
    for sname, sdesc, price, duration in services_list:
        db.add(Service(category_id=cat.id, name=sname, description=sdesc, price=price, duration_mins=duration))

db.commit()
db.close()
print("Seed data loaded successfully!")
print(f"  - {len(customers)} customers")
print(f"  - {len(pro_users)} professionals")
print(f"  - {len(seed_data)} categories")
print(f"  - {sum(len(v) for v in seed_data.values())} services")
