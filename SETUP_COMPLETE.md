# 🎉 Nike Training Club - Local Setup Complete!

## ✅ Services Running

### Backend (FastAPI)
- **URL**: http://localhost:8002
- **API Base**: http://localhost:8002/api
- **Status**: ✅ Running
- **Location**: `/backend`
- **Virtual Environment**: `/backend/venv`

### Frontend (Expo)
- **Dev Server**: http://localhost:8081
- **Status**: ✅ Running
- **Location**: `/frontend`

## 📱 How to Access the App

1. **Mobile Device (Recommended)**:
   - Install Expo Go app on your phone
   - Scan the QR code shown in the terminal
   - Or open Expo Go and enter the connection URL

2. **iOS Simulator**:
   - Press `i` in the Expo terminal to open iOS simulator

3. **Android Emulator**:
   - Press `a` in the Expo terminal to open Android emulator

4. **Web Browser**:
   - Press `w` in the Expo terminal to open in web browser

## 🔧 Environment Configuration

### Backend (.env)
- `MONGO_URL`: mongodb://localhost:27017
- `DB_NAME`: nike_training_club
- `JWT_SECRET`: (configured)
- `EMERGENT_LLM_KEY`: (optional, for AI recommendations)

### Frontend (.env)
- `EXPO_PUBLIC_BACKEND_URL`: http://192.168.29.106:8002

## 🚀 Quick Commands

### Start Backend
```bash
cd backend
source venv/bin/activate
uvicorn server:app --reload --host 0.0.0.0 --port 8002
```

### Start Frontend
```bash
cd frontend
npx expo start
```

## 📝 Notes

- MongoDB must be running locally (✅ Currently running)
- AI recommendations feature is disabled (emergentintegrations package not available)
- All other features are fully functional

## 🐛 Troubleshooting

If you encounter issues:
1. Make sure MongoDB is running: `pgrep -x mongod`
2. Check backend logs in the terminal
3. Check frontend logs in the Expo terminal
4. Verify environment variables are set correctly
