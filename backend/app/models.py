import uuid
from sqlalchemy import Column, String, Integer, Float, DateTime, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func
from app.database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)

    first_name = Column(String, nullable=False)
    last_name = Column(String, nullable=False)

    username = Column(String, unique=True, nullable=False)
    email = Column(String, unique=True, nullable=False)

    password_hash = Column(String, nullable=False)

    created_at = Column(DateTime(timezone=True), server_default=func.now())


class Prediction(Base):
    __tablename__ = "predictions"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)

    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)

    age = Column(Integer, nullable=False)
    bmi = Column(Float, nullable=False)
    sleep_duration = Column(Float, nullable=False)

    sleep_time = Column(String, nullable=False)
    wake_time = Column(String, nullable=False)

    chronotype = Column(String, nullable=False)
    ethnicity = Column(String, nullable=False)
    family_history = Column(String, nullable=False)

    prediction_value = Column(Float, nullable=False)

    created_at = Column(DateTime(timezone=True), server_default=func.now())