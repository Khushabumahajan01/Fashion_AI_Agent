from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict

app = FastAPI(title="Fashion & Styling Assistant API")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ------------------ MODELS ------------------ #

class UserProfile(BaseModel):
    height: float
    weight: float
    body_shape: str
    skin_tone: str
    gender: str
    event_type: str
    style_preference: str
    color_preference: Optional[List[str]] = None
    budget_range: Optional[str] = None


class OutfitRecommendation(BaseModel):
    top_wear: str
    bottom_wear: str
    footwear: str
    accessories: List[str]
    color_palette: List[Dict[str, str]]  # [{"color": "Navy", "hex": "#000080"}]
    reasoning: str
    dos: List[str]
    donts: List[str]

# ✅ IMPORT AFTER MODELS (IMPORTANT)
from .ai_service import generate_outfit_recommendation


# ------------------ ROUTES ------------------ #

@app.get("/")
def read_root():
    return {"message": "Fashion & Styling AI is running ✅"}


@app.post("/recommend-outfit", response_model=OutfitRecommendation)
def recommend_outfit(profile: UserProfile):
    return generate_outfit_recommendation(profile)


@app.get("/events")
def get_events():
    return [
        "Wedding",
        "Interview",
        "Party",
        "Casual Outing",
        "Festival",
        "Date Night",
        "Business Meeting"
    ]


@app.get("/style-guidelines")
def get_style_guidelines():
    return {
        "pear": "Focus on upper body with bright colors. Dark lower wear.",
        "apple": "V-neck tops and structured fits work best.",
        "rectangle": "Layering and belted outfits add curves.",
        "hourglass": "Fitted clothes that define the waist."
    }
