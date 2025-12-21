# SFTC – Nike Training Club Clone

This project contains a FastAPI backend and an Expo/React Native frontend that together power the SFTC training experience.

## Prerequisites

- Python 3.9+
- Node.js 18+
- npm or yarn
- MongoDB Community Server running locally (default URI `mongodb://localhost:27017`)

## Backend

1. Install dependencies (already done once in this workspace):
   ```bash
   cd backend
   python3 -m pip install -r requirements.txt
   ```
2. Ensure MongoDB is running locally:
   ```bash
   brew services start mongodb-community
   # or run `mongod --dbpath <path-to-your-db>`
   ```
3. Copy `backend/.env.example` to `backend/.env` if needed and configure:
   ```env
   MONGO_URL=mongodb://localhost:27017
   DB_NAME=nike_training_club
   JWT_SECRET=change_me
   ```
4. Start the API:
   ```bash
   cd backend
   python3 -m uvicorn server:app --reload
   ```

## Frontend

1. Install dependencies:
   ```bash
   cd frontend
   npm install --legacy-peer-deps
   ```
2. Ensure `EXPO_PUBLIC_BACKEND_URL` is set (e.g. add to `frontend/.env`):
   ```env
   EXPO_PUBLIC_BACKEND_URL=http://localhost:8000
   ```
3. Start Expo:
   ```bash
   npx expo start
   ```
4. Use Expo Go / iOS simulator / Android emulator to run the app.

## New Flows

- **OTP Signup:** `POST /api/auth/request-otp` generates the default OTP (`12345678`). `POST /api/auth/verify-otp` validates the code, creates the user if needed, and issues a JWT.
- **Profile onboarding:** The onboarding screens now persist sport, goals, and stats through `PUT /api/auth/profile`.

See `DESIGN_ANALYSIS.md` for design context.
