from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from app.schemas import PredictRequest, PredictResponse
from app.prediction import run_prediction
from app import auth
from app.auth import router as auth_router
from app.database import get_db
from app.models import Prediction

app = FastAPI(title="Brain Predictor API")
app.include_router(auth.router)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {"message": "Brain Predictor API is running"}


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/predict", response_model=PredictResponse)
def predict(payload: PredictRequest, db: Session = Depends(get_db)):
    prediction_score = run_prediction(payload)

    db_prediction = Prediction(
        user_id=payload.user_id,
        age=payload.age,
        bmi=payload.bmi,
        sleep_duration=payload.sleep_duration,
        sleep_time=payload.sleep_time,
        wake_time=payload.wake_time,
        chronotype=payload.chronotype,
        ethnicity=payload.ethnicity,
        family_history=payload.family_history,
        prediction_value=prediction_score,
    )
    db.add(db_prediction)
    db.commit()
    db.refresh(db_prediction)

    return {
        "prediction": prediction_score,
        "message": "Prediction generated successfully",
    }