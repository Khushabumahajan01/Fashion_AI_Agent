# AI-Based Fashion & Styling Assistant

## 🧠 Project Overview
An AI-powered Fashion & Styling Agent that acts as a personal fashion consultant. It analyzes user attributes and preferences to suggest outfits, styling tips, and clothing combinations.

## 🛠 Tech Stack
- **Backend:** FastAPI (Python)
- **Frontend:** React.js (Vite)
- **Styling:** Vanilla CSS (Premium Dark/Glassmorphism Theme)

## 🚀 Setup & Running

### Prerequisites
- Node.js & npm
- Python 3.8+

### 1. Backend Setup
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```
The API will be available at `http://localhost:8000`.
Documentation: `http://localhost:8000/docs`

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
The Web App will be available at `http://localhost:5173`.

## ✨ Features Implemented
- **User Profiling:** Input for height, weight, body shape, skin tone, etc.
- **Event Selection:** Interactive UI to select the occasion (Wedding, Party, etc.).
- **AI Recommendations:** (Mock) Logic to generate outfit suggestions based on inputs.
- **Premium UI:** Modern, responsive design with glassmorphism and animations.

## 🔮 Future Enhancements
- Integration with LLMs (OpenAI/Gemini) for advanced styling reasoning.
- Image upload for virtual try-on.
- User accounts and history.
- Shopping links.

## 📂 Project Structure
```
fashion-assistant/
├── backend/
│   ├── app/
│   │   ├── main.py       # API Endpoints & Logic
│   │   └── models.py     # Pydantic Models
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── components/   # React Components
    │   ├── App.jsx       # Main Logic
    │   └── index.css     # Global Styles
    └── ...
```
