from uuid import UUID
from pydantic import BaseModel


class PredictRequest(BaseModel):
    user_id: UUID
    age: int
    bmi: float
    ethnicity: str
    chronotype: str
    family_history: str
    sleep_time: str
    wake_time: str
    sleep_duration: float


class PredictResponse(BaseModel):
    prediction: float
    message: str