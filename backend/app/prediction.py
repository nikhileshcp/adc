import math
import pickle
from pathlib import Path

import pandas as pd
from app.schemas import PredictRequest


MODEL_PATH = Path(__file__).resolve().parent.parent / "ml_model.pkl"

with open(MODEL_PATH, "rb") as f:
    model = pickle.load(f)


FEATURE_COLUMNS = [
    "Age",
    "BMI",
    "SleepTime_sin",
    "SleepTime_cos",
    "WakeTime_sin",
    "WakeTime_cos",
    "SleepDuration",
    "Chronotype_Definite Evening",
    "Chronotype_Definite Morning",
    "Chronotype_Intermediate",
    "Chronotype_Moderate Evening",
    "Chronotype_Moderate Morning",
    "Ethnicity_African American",
    "Ethnicity_Caucasian",
    "Ethnicity_East Asian",
    "Ethnicity_Hispanic",
    "Ethnicity_Other",
    "Ethnicity_South Asian",
    "FamilyHistory_No",
    "FamilyHistory_Yes",
]


def time_to_sin_cos(time_str: str):
    hour, minute = map(int, time_str.split(":"))
    total_minutes = hour * 60 + minute
    angle = 2 * math.pi * total_minutes / 1440

    return math.sin(angle), math.cos(angle)


def build_model_input(payload: PredictRequest):
    sleep_sin, sleep_cos = time_to_sin_cos(payload.sleep_time)
    wake_sin, wake_cos = time_to_sin_cos(payload.wake_time)

    row = {col: 0 for col in FEATURE_COLUMNS}

    row["Age"] = payload.age
    row["BMI"] = payload.bmi
    row["SleepTime_sin"] = sleep_sin
    row["SleepTime_cos"] = sleep_cos
    row["WakeTime_sin"] = wake_sin
    row["WakeTime_cos"] = wake_cos
    row["SleepDuration"] = payload.sleep_duration

    chronotype_col = f"Chronotype_{payload.chronotype}"
    ethnicity_col = f"Ethnicity_{payload.ethnicity}"
    family_col = f"FamilyHistory_{payload.family_history}"

    if chronotype_col in row:
        row[chronotype_col] = 1

    if ethnicity_col in row:
        row[ethnicity_col] = 1

    if family_col in row:
        row[family_col] = 1

    return pd.DataFrame([row], columns=FEATURE_COLUMNS)


def run_prediction(payload: PredictRequest) -> float:
    model_input = build_model_input(payload)
    prediction = model.predict(model_input)[0]
    return float(prediction)