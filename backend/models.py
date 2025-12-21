from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
from datetime import datetime
from enum import Enum

class UserRole(str, Enum):
    USER = "user"
    ADMIN = "admin"

class FitnessLevel(str, Enum):
    BEGINNER = "beginner"
    INTERMEDIATE = "intermediate"
    ADVANCED = "advanced"

class GoalType(str, Enum):
    WEIGHT_LOSS = "weight_loss"
    MUSCLE_GAIN = "muscle_gain"
    ENDURANCE = "endurance"
    FLEXIBILITY = "flexibility"
    GENERAL_FITNESS = "general_fitness"

class WorkoutCategory(str, Enum):
    STRENGTH = "strength"
    HIIT = "hiit"
    YOGA = "yoga"
    CARDIO = "cardio"
    BOXING = "boxing"
    CORE = "core"
    STRETCH = "stretch"

# User Models
class UserSignup(BaseModel):
    email: str
    password: str
    name: str

class UserLogin(BaseModel):
    email: str
    password: str

class UserProfile(BaseModel):
    email: str
    name: str
    fitness_level: Optional[FitnessLevel] = FitnessLevel.BEGINNER
    goals: List[GoalType] = []
    height: Optional[float] = None  # in cm
    weight: Optional[float] = None  # in kg
    age: Optional[int] = None
    sport: Optional[str] = None
    onboarding_completed: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)

class UserInDB(UserProfile):
    password_hash: str
    role: UserRole = UserRole.USER

# Exercise Models
class Exercise(BaseModel):
    id: str
    name: str
    description: str
    category: WorkoutCategory
    difficulty: FitnessLevel
    duration: int  # in seconds
    video_url: Optional[str] = None
    image_base64: Optional[str] = None
    instructions: List[str] = []
    muscles_targeted: List[str] = []
    equipment_needed: List[str] = []
    calories_per_minute: Optional[float] = 5.0

# Workout Models
class WorkoutExercise(BaseModel):
    exercise_id: str
    sets: int = 1
    reps: Optional[int] = None
    duration: int  # in seconds
    rest_time: int = 30  # in seconds

class Workout(BaseModel):
    id: str
    title: str
    description: str
    category: WorkoutCategory
    difficulty: FitnessLevel
    duration: int  # total duration in minutes
    exercises: List[WorkoutExercise] = []
    image_base64: Optional[str] = None
    trainer_name: Optional[str] = "Nike Trainer"
    total_calories: Optional[int] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

# Program Models
class Program(BaseModel):
    id: str
    title: str
    description: str
    difficulty: FitnessLevel
    duration_weeks: int
    workout_ids: List[str] = []
    image_base64: Optional[str] = None
    goals: List[GoalType] = []

# Activity/Progress Models
class WorkoutActivity(BaseModel):
    id: str
    user_email: str
    workout_id: str
    workout_title: str
    duration: int  # actual duration in minutes
    calories_burned: int
    completed_at: datetime = Field(default_factory=datetime.utcnow)
    notes: Optional[str] = None

class BodyMeasurement(BaseModel):
    id: str
    user_email: str
    weight: Optional[float] = None
    body_fat: Optional[float] = None
    chest: Optional[float] = None
    waist: Optional[float] = None
    hips: Optional[float] = None
    recorded_at: datetime = Field(default_factory=datetime.utcnow)

# AI Recommendation Request
class RecommendationRequest(BaseModel):
    user_email: str
    fitness_level: FitnessLevel
    goals: List[GoalType]
    available_time: int  # minutes per day
    equipment_available: List[str] = []


class OtpRequest(BaseModel):
    email: EmailStr


class OtpVerify(BaseModel):
    email: EmailStr
    code: str
