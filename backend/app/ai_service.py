import os
import json
from dotenv import load_dotenv
from groq import Groq
from .main import UserProfile, OutfitRecommendation

# ✅ Load env explicitly
from pathlib import Path

# ✅ Load env explicitly
env_path = Path(__file__).resolve().parent.parent / ".env"
load_dotenv(dotenv_path=env_path)

API_KEY = os.getenv("GROQ_API_KEY")

if not API_KEY:
    raise RuntimeError("❌ GROQ_API_KEY not found. Check your .env file.")

# ✅ Initialize client AFTER loading env
client = Groq(api_key=API_KEY)


def generate_outfit_recommendation(profile: UserProfile) -> OutfitRecommendation:
    system_prompt = """
You are an expert fashion stylist.
Return ONLY a valid JSON object with the exact schema below:

{
  "top_wear": "string",
  "bottom_wear": "string",
  "footwear": "string",
  "accessories": ["string"],
  "color_palette": [{"color": "string", "hex": "#RRGGBB"}],
  "reasoning": "string",
  "dos": ["string"],
  "donts": ["string"]
}

No markdown. No explanations. Only JSON.
"""

    user_prompt = f"""
User details:
Height: {profile.height} cm
Weight: {profile.weight} kg
Body Shape: {profile.body_shape}
Skin Tone: {profile.skin_tone}
Gender: {profile.gender}
Event: {profile.event_type}
Style Preference: {profile.style_preference}

Generate a complete outfit.
"""

    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt},
            ],
            temperature=0.7,
            max_tokens=700,
        )

        content = response.choices[0].message.content.strip()
        content = content.replace("```json", "").replace("```", "")

        data = json.loads(content)
        return OutfitRecommendation(**data)

    except Exception as e:
        import traceback
        with open("error_log.txt", "w") as f:
            f.write(traceback.format_exc())
            f.write(f"\nError: {str(e)}")
        
        # ✅ Fallback response
        return OutfitRecommendation(
            top_wear="Classic White Shirt",
            bottom_wear="Black Slim-Fit Trousers",
            footwear="Black Formal Shoes",
            accessories=["Wrist Watch"],
            color_palette=[{"color": "Black", "hex": "#000000"}, {"color": "White", "hex": "#FFFFFF"}],
            reasoning="AI unavailable. Classic formal styling never fails.",
            dos=["Keep outfit clean and fitted"],
            donts=["Avoid loud colors"]
        )
