import requests

url = "http://127.0.0.1:8000/recommend-outfit"
data = {
    "height": 170,
    "weight": 65,
    "body_shape": "rectangle",
    "skin_tone": "neutral",
    "gender": "female",
    "event_type": "casual",
    "style_preference": "classic"
}

try:
    response = requests.post(url, json=data)
    print("Status Code:", response.status_code)
    print("Response:", response.json())
except Exception as e:
    print("Request failed:", e)
