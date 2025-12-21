from pymongo import MongoClient
import os

# Connect to local MongoDB
MONGO_URL = "mongodb://localhost:27017"
client = MongoClient(MONGO_URL)
db = client.nike_training_club

print(f"Connected to database: {db.name}")
print("-" * 30)

users = list(db.users.find())

if not users:
    print("❌ No users found in the database.")
    print("This means the Signup request didn't complete successfully.")
else:
    print(f"✅ Found {len(users)} user(s):")
    for user in users:
        print(f"- Email: {user.get('email')} | ID: {user.get('_id')}")