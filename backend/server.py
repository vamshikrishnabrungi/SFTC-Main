from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from pydantic import BaseModel
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from typing import List, Optional
import uuid
from datetime import datetime, timedelta
import bcrypt
import jwt

from models import (
    UserSignup, UserLogin, UserProfile, UserInDB, UserRole,
    Exercise, Workout, WorkoutActivity, BodyMeasurement,
    Program, RecommendationRequest, FitnessLevel, WorkoutCategory,
    GoalType, OtpRequest, OtpVerify
)
try:
    from emergentintegrations.llm.chat import LlmChat, UserMessage
    EMERGENT_AVAILABLE = True
except ImportError:
    EMERGENT_AVAILABLE = False

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Security
security = HTTPBearer()
JWT_SECRET = os.environ.get('JWT_SECRET', 'nike_training_club_secret_key')
JWT_ALGORITHM = "HS256"
JWT_EXPIRATION_DAYS = 30
DEFAULT_OTP = os.environ.get('DEFAULT_SIGNUP_OTP', '12345678')
OTP_EXPIRATION_MINUTES = 15

# Create the main app
app = FastAPI(title="Nike Training Club API")
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


# Helper Functions
def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')


def verify_password(password: str, password_hash: str) -> bool:
    return bcrypt.checkpw(password.encode('utf-8'), password_hash.encode('utf-8'))


def create_jwt_token(email: str) -> str:
    expiration = datetime.utcnow() + timedelta(days=JWT_EXPIRATION_DAYS)
    payload = {
        "email": email,
        "exp": expiration
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


def serialize_user(user_data) -> UserProfile:
    if not user_data:
        raise HTTPException(status_code=404, detail="User not found")
    sanitized = dict(user_data)
    sanitized.pop("_id", None)
    sanitized.pop("password_hash", None)
    return UserProfile(**sanitized)


async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)) -> str:
    try:
        token = credentials.credentials
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        email = payload.get("email")
        if not email:
            raise HTTPException(status_code=401, detail="Invalid token")
        return email
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid token")


# Authentication Routes
@api_router.post("/auth/signup")
async def signup(user: UserSignup):
    logger.info(f"Signup attempt for email: {user.email}")
    # Check if user exists
    existing_user = await db.users.find_one({"email": user.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create new user
    user_in_db = UserInDB(
        email=user.email,
        name=user.name,
        password_hash=hash_password(user.password),
        role=UserRole.USER
    )
    
    await db.users.insert_one(user_in_db.dict())
    
    # Create JWT token
    token = create_jwt_token(user.email)
    
    return {
        "token": token,
        "user": serialize_user(user_in_db.dict())
    }


@api_router.post("/auth/login")
async def login(user: UserLogin):
    # Find user
    db_user = await db.users.find_one({"email": user.email})
    if not db_user:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    # Verify password
    if not verify_password(user.password, db_user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    # Create JWT token
    token = create_jwt_token(user.email)
    
    user_profile = serialize_user(db_user)
    return {
        "token": token,
        "user": user_profile
    }


@api_router.post("/auth/request-otp")
async def request_otp(payload: OtpRequest):
    expires_at = datetime.utcnow() + timedelta(minutes=OTP_EXPIRATION_MINUTES)
    await db.otps.update_one(
        {"email": payload.email},
        {
            "$set": {
                "email": payload.email,
                "code": DEFAULT_OTP,
                "expires_at": expires_at
            }
        },
        upsert=True
    )
    return {"message": "OTP generated", "otp": DEFAULT_OTP}


@api_router.post("/auth/verify-otp")
async def verify_otp(payload: OtpVerify):
    otp_record = await db.otps.find_one({"email": payload.email})
    if not otp_record:
        raise HTTPException(status_code=400, detail="OTP not requested for this email")

    if otp_record.get("code") != payload.code or payload.code != DEFAULT_OTP:
        raise HTTPException(status_code=400, detail="Invalid OTP")

    expires_at = otp_record.get("expires_at")
    if expires_at and expires_at < datetime.utcnow():
        raise HTTPException(status_code=400, detail="OTP expired")

    await db.otps.delete_one({"email": payload.email})

    user = await db.users.find_one({"email": payload.email})
    if not user:
        default_name = payload.email.split("@")[0].title()
        new_user = UserInDB(
            email=payload.email,
            name=default_name,
            password_hash=hash_password(DEFAULT_OTP),
            role=UserRole.USER,
        )
        await db.users.insert_one(new_user.dict())
        user = new_user.dict()

    token = create_jwt_token(payload.email)
    return {
        "token": token,
        "user": serialize_user(user)
    }


@api_router.get("/auth/me")
async def get_me(current_user: str = Depends(get_current_user)):
    user = await db.users.find_one({"email": current_user})
    return serialize_user(user)


@api_router.put("/auth/profile")
async def update_profile(profile_update: dict, current_user: str = Depends(get_current_user)):
    # Remove fields that shouldn't be updated this way
    profile_update.pop("email", None)
    profile_update.pop("password_hash", None)
    profile_update.pop("role", None)
    
    await db.users.update_one(
        {"email": current_user},
        {"$set": profile_update}
    )
    
    updated_user = await db.users.find_one({"email": current_user})
    return serialize_user(updated_user)


# Workout Routes
@api_router.get("/workouts")
async def get_workouts(
    category: Optional[str] = None,
    difficulty: Optional[str] = None,
    current_user: str = Depends(get_current_user)
):
    query = {}
    if category:
        query["category"] = category
    if difficulty:
        query["difficulty"] = difficulty
    
    workouts = await db.workouts.find(query).to_list(100)
    # Remove MongoDB _id field
    for workout in workouts:
        workout.pop('_id', None)
    return workouts


@api_router.get("/workouts/{workout_id}")
async def get_workout(workout_id: str, current_user: str = Depends(get_current_user)):
    workout = await db.workouts.find_one({"id": workout_id})
    if not workout:
        raise HTTPException(status_code=404, detail="Workout not found")
    workout.pop('_id', None)
    return workout


# Exercise Routes
@api_router.get("/exercises")
async def get_exercises(current_user: str = Depends(get_current_user)):
    exercises = await db.exercises.find().to_list(100)
    for exercise in exercises:
        exercise.pop('_id', None)
    return exercises


# Activity Routes
@api_router.post("/activities")
async def log_activity(activity_data: dict, current_user: str = Depends(get_current_user)):
    activity = WorkoutActivity(
        id=str(uuid.uuid4()),
        user_email=current_user,
        **activity_data
    )
    await db.activities.insert_one(activity.dict())
    return activity


@api_router.get("/activities")
async def get_activities(current_user: str = Depends(get_current_user)):
    activities = await db.activities.find({"user_email": current_user}).sort("completed_at", -1).to_list(100)
    # Remove MongoDB _id field
    for activity in activities:
        activity.pop('_id', None)
    return activities


@api_router.get("/activities/stats")
async def get_activity_stats(current_user: str = Depends(get_current_user)):
    activities = await db.activities.find({"user_email": current_user}).to_list(1000)
    
    total_workouts = len(activities)
    total_minutes = sum(a.get("duration", 0) for a in activities)
    total_calories = sum(a.get("calories_burned", 0) for a in activities)
    
    # Calculate streak
    sorted_activities = sorted(activities, key=lambda x: x.get("completed_at", datetime.min), reverse=True)
    streak = 0
    if sorted_activities:
        current_date = datetime.utcnow().date()
        for activity in sorted_activities:
            activity_date = activity.get("completed_at", datetime.min).date()
            if activity_date == current_date or activity_date == current_date - timedelta(days=1):
                streak += 1
                current_date = activity_date
            else:
                break
    
    return {
        "total_workouts": total_workouts,
        "total_minutes": total_minutes,
        "total_calories": total_calories,
        "current_streak": streak
    }


# Body Measurements Routes
@api_router.post("/measurements")
async def log_measurement(measurement_data: dict, current_user: str = Depends(get_current_user)):
    measurement = BodyMeasurement(
        id=str(uuid.uuid4()),
        user_email=current_user,
        **measurement_data
    )
    await db.measurements.insert_one(measurement.dict())
    return measurement


@api_router.get("/measurements")
async def get_measurements(current_user: str = Depends(get_current_user)):
    measurements = await db.measurements.find({"user_email": current_user}).sort("recorded_at", -1).to_list(50)
    return measurements


# Daily Stats (Food, Water, Steps)
class DailyStatsUpdate(BaseModel):
    water_ml: Optional[int] = None
    steps: Optional[int] = None
    calories_consumed: Optional[int] = None

@api_router.get("/daily-stats")
async def get_daily_stats(date_str: Optional[str] = None, current_user: str = Depends(get_current_user)):
    """Get stats for a specific date (defaults to today)"""
    if not date_str:
        date_str = datetime.utcnow().date().isoformat()
    
    stats = await db.daily_stats.find_one({"user_email": current_user, "date": date_str})
    
    if not stats:
        return {
            "water_ml": 0,
            "steps": 0,
            "calories_consumed": 0,
            "date": date_str
        }
    
    stats.pop('_id', None)
    return stats

@api_router.post("/daily-stats")
async def update_daily_stats(stats_update: DailyStatsUpdate, date_str: Optional[str] = None, current_user: str = Depends(get_current_user)):
    """Update stats for a specific date"""
    if not date_str:
        date_str = datetime.utcnow().date().isoformat()
        
    # Prepare update data (only include non-None values)
    update_data = {k: v for k, v in stats_update.dict().items() if v is not None}
    
    if not update_data:
        raise HTTPException(status_code=400, detail="No data provided to update")
        
    await db.daily_stats.update_one(
        {"user_email": current_user, "date": date_str},
        {"$set": update_data},
        upsert=True
    )
    
    updated_stats = await db.daily_stats.find_one({"user_email": current_user, "date": date_str})
    updated_stats.pop('_id', None)
    return updated_stats


# AI Recommendations
@api_router.post("/recommendations")
async def get_recommendations(request: RecommendationRequest, current_user: str = Depends(get_current_user)):
    if not EMERGENT_AVAILABLE:
        raise HTTPException(
            status_code=503, 
            detail="AI recommendations are not available. Please install emergentintegrations package."
        )
    
    try:
        # Initialize LLM Chat
        chat = LlmChat(
            api_key=os.environ.get('EMERGENT_LLM_KEY'),
            session_id=f"workout_rec_{current_user}_{datetime.utcnow().timestamp()}",
            system_message="You are a professional fitness trainer assistant. Provide personalized workout recommendations based on user's goals and fitness level."
        ).with_model("openai", "gpt-4o-mini")
        
        # Create prompt
        goals_str = ", ".join([g.value for g in request.goals])
        equipment_str = ", ".join(request.equipment_available) if request.equipment_available else "bodyweight only"
        
        prompt = f"""Create a personalized 7-day workout program for a user with the following profile:
- Fitness Level: {request.fitness_level.value}
- Goals: {goals_str}
- Available Time: {request.available_time} minutes per day
- Equipment Available: {equipment_str}

Return a JSON response with this structure:
{{
  "program_title": "Name of the program",
  "description": "Brief description",
  "weekly_plan": [
    {{
      "day": 1,
      "workout_title": "Day 1 workout name",
      "focus": "muscle group or training type",
      "duration": 30,
      "exercises": ["Exercise 1", "Exercise 2", "Exercise 3"]
    }}
  ],
  "tips": ["Tip 1", "Tip 2"]
}}

Keep each workout within the time limit and appropriate for the fitness level."""
        
        user_message = UserMessage(text=prompt)
        response = await chat.send_message(user_message)
        
        return {
            "recommendation": response,
            "generated_at": datetime.utcnow()
        }
    except Exception as e:
        logger.error(f"AI recommendation error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Failed to generate recommendations: {str(e)}")


# Programs Routes
@api_router.get("/programs")
async def get_programs(current_user: str = Depends(get_current_user)):
    programs = await db.programs.find().to_list(50)
    return programs


# Initialize default data
@api_router.post("/init-data")
async def initialize_data():
    """Initialize the database with sample workouts and exercises"""
    
    # Check if data already exists
    existing_workouts = await db.workouts.count_documents({})
    if existing_workouts > 0:
        return {"message": "Data already initialized"}
    
    # Sample exercises
    sample_exercises = [
        {
            "id": str(uuid.uuid4()),
            "name": "Push-ups",
            "description": "Classic upper body exercise",
            "category": WorkoutCategory.STRENGTH.value,
            "difficulty": FitnessLevel.BEGINNER.value,
            "duration": 60,
            "instructions": ["Start in plank position", "Lower body to ground", "Push back up"],
            "muscles_targeted": ["chest", "triceps", "shoulders"],
            "equipment_needed": [],
            "calories_per_minute": 7.0
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Burpees",
            "description": "Full body explosive movement",
            "category": WorkoutCategory.HIIT.value,
            "difficulty": FitnessLevel.INTERMEDIATE.value,
            "duration": 60,
            "instructions": ["Stand tall", "Drop to plank", "Do a push-up", "Jump back up"],
            "muscles_targeted": ["full body"],
            "equipment_needed": [],
            "calories_per_minute": 10.0
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Squats",
            "description": "Lower body strength builder",
            "category": WorkoutCategory.STRENGTH.value,
            "difficulty": FitnessLevel.BEGINNER.value,
            "duration": 60,
            "instructions": ["Stand with feet shoulder-width", "Lower down", "Stand back up"],
            "muscles_targeted": ["quads", "glutes", "hamstrings"],
            "equipment_needed": [],
            "calories_per_minute": 8.0
        }
    ]
    
    await db.exercises.insert_many(sample_exercises)
    
    # Sample workouts
    sample_workouts = [
        {
            "id": str(uuid.uuid4()),
            "title": "Full Body Blast",
            "description": "High intensity full body workout to burn calories and build strength",
            "category": WorkoutCategory.HIIT.value,
            "difficulty": FitnessLevel.INTERMEDIATE.value,
            "duration": 30,
            "exercises": [
                {"exercise_id": sample_exercises[0]["id"], "sets": 3, "reps": 15, "duration": 300, "rest_time": 30},
                {"exercise_id": sample_exercises[1]["id"], "sets": 3, "reps": 12, "duration": 300, "rest_time": 30},
                {"exercise_id": sample_exercises[2]["id"], "sets": 3, "reps": 20, "duration": 300, "rest_time": 30}
            ],
            "trainer_name": "Nike Trainer",
            "total_calories": 250,
            "created_at": datetime.utcnow()
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Strength Builder",
            "description": "Build muscle and increase strength",
            "category": WorkoutCategory.STRENGTH.value,
            "difficulty": FitnessLevel.BEGINNER.value,
            "duration": 25,
            "exercises": [
                {"exercise_id": sample_exercises[0]["id"], "sets": 4, "reps": 12, "duration": 360, "rest_time": 45},
                {"exercise_id": sample_exercises[2]["id"], "sets": 4, "reps": 15, "duration": 360, "rest_time": 45}
            ],
            "trainer_name": "Nike Trainer",
            "total_calories": 200,
            "created_at": datetime.utcnow()
        }
    ]
    
    await db.workouts.insert_many(sample_workouts)
    
    return {"message": "Database initialized with sample data"}


@api_router.get("/")
async def root():
    return {"message": "Nike Training Club API"}


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
