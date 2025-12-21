#!/usr/bin/env python3
"""
Create or update a local MongoDB user for testing login.

Usage:
  python3 create_user.py --email demo@sftc.local --password 12345678 --name "Demo User"
"""

import argparse
import os
from datetime import datetime

import bcrypt
from dotenv import load_dotenv
from pymongo import MongoClient


def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--email", required=True)
    parser.add_argument("--password", required=True)
    parser.add_argument("--name", default=None)
    args = parser.parse_args()

    root_dir = os.path.dirname(os.path.abspath(__file__))
    load_dotenv(os.path.join(root_dir, ".env"))

    mongo_url = os.environ.get("MONGO_URL", "mongodb://localhost:27017")
    db_name = os.environ.get("DB_NAME", "nike_training_club")

    email = args.email.strip().lower()
    name = (args.name or email.split("@")[0].title()).strip()
    password_hash = hash_password(args.password)

    client = MongoClient(mongo_url)
    db = client[db_name]

    existing = db.users.find_one({"email": email})
    doc = {
        "email": email,
        "name": name,
        "password_hash": password_hash,
        "role": "user",
        "fitness_level": "beginner",
        "goals": [],
        "height": None,
        "weight": None,
        "age": None,
        "sport": None,
        "onboarding_completed": False,
        "created_at": datetime.utcnow(),
    }

    if existing:
        db.users.update_one({"email": email}, {"$set": doc})
        print(f"Updated user: {email}")
    else:
        db.users.insert_one(doc)
        print(f"Created user: {email}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())

