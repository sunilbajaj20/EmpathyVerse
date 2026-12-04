# EmpathyVerse — Story Adventure MVP

An illustrated, level-based digital empathy adventure for students in Grades 6–8.

## What's included in this revision
- Four playable, authored story levels: inclusion, cyberbullying/support, misinformation, and privacy/digital footprints.
- Illustrated story scenes with character artwork, animated scene reveals, dialogue bubbles and story-specific environments.
- Meaningful decision moments with contextual feedback and optional EVA insight.
- Required reflection (minimum four words and 20 characters) before continuing.
- Two-choice side quests and a final applied challenge in every level.
- A visible mastery checklist and clear retry guidance.
- Sequential level unlocking after mastery.
- Session-only progress: no login, profiles or database.

## Mastery rules
To master a level, a student must:
1. Complete every story decision and achieve at least 60% of the available decision-quality points.
2. Submit a meaningful reflection (at least four words and 20 characters).
3. Complete the side quest by selecting both correct actions and no incorrect actions.
4. Answer the final applied challenge correctly.

Incorrect side-quest or final-challenge attempts can be retried. The UI explains what needs to be completed.

## Tech stack
- Frontend: React + Vite + CSS
- Backend: Python + FastAPI
- AI: Groq API (optional; safe demo feedback is used when no key is configured or the service is unavailable)
- No database or authentication

## Run locally

### 1. Backend
```powershell
cd backend
py -3.12 -m venv venv
.env\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
# Add GROQ_API_KEY to .env to enable live EVA feedback.
uvicorn app.main:app --reload --port 8000
```

### 2. Frontend
Open a second terminal:
```powershell
cd frontend
npm install
npm run dev
```
Open http://localhost:5173.

The frontend expects the API at http://localhost:8000. Set `VITE_API_URL` if needed.

## Deploy
- Frontend: deploy `frontend` to Vercel; build command `npm run build`, output directory `dist`.
- Backend: deploy `backend` to Render; start command `uvicorn app.main:app --host 0.0.0.0 --port $PORT`.
- Set `GROQ_API_KEY` and optionally `GROQ_MODEL` on Render.
- Set `VITE_API_URL` on Vercel to the Render service URL.
- Set `FRONTEND_ORIGIN` on Render to the deployed Vercel origin.

## Important
Progress resets when the page is refreshed because this MVP intentionally uses in-memory session state only. Never commit `.env` or API keys. For real school use, add appropriate school/parental consent, safeguarding review and applicable child-data privacy controls before launch.
