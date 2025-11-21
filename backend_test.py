#!/usr/bin/env python3
"""
Comprehensive Backend API Testing for Nike Training Club
Tests all authentication, workout, activity, and recommendation endpoints
"""

import requests
import json
from datetime import datetime
import sys

# Backend URL from environment
BACKEND_URL = "https://exercise-companion-10.preview.emergentagent.com/api"

# Test data
test_user = {
    "email": f"nike_test_user_{datetime.now().timestamp()}@example.com",
    "password": "SecurePass123!",
    "name": "Nike Test Athlete"
}

# Color codes for output
GREEN = '\033[92m'
RED = '\033[91m'
YELLOW = '\033[93m'
BLUE = '\033[94m'
RESET = '\033[0m'

def print_test(test_name):
    print(f"\n{BLUE}{'='*80}{RESET}")
    print(f"{BLUE}TEST: {test_name}{RESET}")
    print(f"{BLUE}{'='*80}{RESET}")

def print_success(message):
    print(f"{GREEN}✓ {message}{RESET}")

def print_error(message):
    print(f"{RED}✗ {message}{RESET}")

def print_info(message):
    print(f"{YELLOW}ℹ {message}{RESET}")

def print_response(response):
    print(f"Status Code: {response.status_code}")
    try:
        print(f"Response: {json.dumps(response.json(), indent=2)}")
    except:
        print(f"Response: {response.text}")

# Global variables to store test data
auth_token = None
user_profile = None
workout_id = None

def test_database_initialization():
    """Test 14: Verify POST /api/init-data creates sample workouts"""
    print_test("Database Initialization")
    
    try:
        response = requests.post(f"{BACKEND_URL}/init-data")
        print_response(response)
        
        if response.status_code == 200:
            data = response.json()
            print_success("Database initialization endpoint working")
            return True
        else:
            print_error(f"Database initialization failed with status {response.status_code}")
            return False
    except Exception as e:
        print_error(f"Database initialization error: {str(e)}")
        return False

def test_signup():
    """Test 1: Test POST /api/auth/signup with valid data"""
    print_test("User Signup")
    
    try:
        response = requests.post(
            f"{BACKEND_URL}/auth/signup",
            json=test_user
        )
        print_response(response)
        
        if response.status_code == 200:
            data = response.json()
            if "token" in data and "user" in data:
                global auth_token, user_profile
                auth_token = data["token"]
                user_profile = data["user"]
                print_success(f"Signup successful! Token received: {auth_token[:20]}...")
                print_success(f"User profile: {user_profile['name']} ({user_profile['email']})")
                return True
            else:
                print_error("Signup response missing token or user")
                return False
        else:
            print_error(f"Signup failed with status {response.status_code}")
            return False
    except Exception as e:
        print_error(f"Signup error: {str(e)}")
        return False

def test_login():
    """Test 2: Test POST /api/auth/login with created credentials"""
    print_test("User Login")
    
    try:
        response = requests.post(
            f"{BACKEND_URL}/auth/login",
            json={
                "email": test_user["email"],
                "password": test_user["password"]
            }
        )
        print_response(response)
        
        if response.status_code == 200:
            data = response.json()
            if "token" in data and "user" in data:
                print_success("Login successful!")
                print_success(f"Token matches signup: {data['token'] == auth_token}")
                return True
            else:
                print_error("Login response missing token or user")
                return False
        else:
            print_error(f"Login failed with status {response.status_code}")
            return False
    except Exception as e:
        print_error(f"Login error: {str(e)}")
        return False

def test_get_me():
    """Test 3: Test GET /api/auth/me with valid token"""
    print_test("Get Current User Profile")
    
    if not auth_token:
        print_error("No auth token available. Skipping test.")
        return False
    
    try:
        headers = {"Authorization": f"Bearer {auth_token}"}
        response = requests.get(f"{BACKEND_URL}/auth/me", headers=headers)
        print_response(response)
        
        if response.status_code == 200:
            data = response.json()
            if data["email"] == test_user["email"]:
                print_success("Get current user successful!")
                print_success(f"User data: {data['name']} ({data['email']})")
                return True
            else:
                print_error("User data mismatch")
                return False
        else:
            print_error(f"Get me failed with status {response.status_code}")
            return False
    except Exception as e:
        print_error(f"Get me error: {str(e)}")
        return False

def test_auth_failures():
    """Test 4: Test authentication failures"""
    print_test("Authentication Failure Cases")
    
    all_passed = True
    
    # Test 4a: Invalid credentials
    print_info("Testing invalid credentials...")
    try:
        response = requests.post(
            f"{BACKEND_URL}/auth/login",
            json={
                "email": test_user["email"],
                "password": "WrongPassword123!"
            }
        )
        if response.status_code == 401:
            print_success("Invalid credentials correctly rejected (401)")
        else:
            print_error(f"Expected 401, got {response.status_code}")
            all_passed = False
    except Exception as e:
        print_error(f"Invalid credentials test error: {str(e)}")
        all_passed = False
    
    # Test 4b: Missing fields
    print_info("Testing missing fields...")
    try:
        response = requests.post(
            f"{BACKEND_URL}/auth/signup",
            json={"email": "test@example.com"}
        )
        if response.status_code == 422:
            print_success("Missing fields correctly rejected (422)")
        else:
            print_error(f"Expected 422, got {response.status_code}")
            all_passed = False
    except Exception as e:
        print_error(f"Missing fields test error: {str(e)}")
        all_passed = False
    
    # Test 4c: Unauthorized access (no token)
    print_info("Testing unauthorized access...")
    try:
        response = requests.get(f"{BACKEND_URL}/workouts")
        if response.status_code == 403:
            print_success("Unauthorized access correctly rejected (403)")
        else:
            print_error(f"Expected 403, got {response.status_code}")
            all_passed = False
    except Exception as e:
        print_error(f"Unauthorized access test error: {str(e)}")
        all_passed = False
    
    # Test 4d: Invalid token
    print_info("Testing invalid token...")
    try:
        headers = {"Authorization": "Bearer invalid_token_12345"}
        response = requests.get(f"{BACKEND_URL}/auth/me", headers=headers)
        if response.status_code == 401:
            print_success("Invalid token correctly rejected (401)")
        else:
            print_error(f"Expected 401, got {response.status_code}")
            all_passed = False
    except Exception as e:
        print_error(f"Invalid token test error: {str(e)}")
        all_passed = False
    
    return all_passed

def test_get_workouts():
    """Test 5: Test GET /api/workouts (requires auth)"""
    print_test("Get All Workouts")
    
    if not auth_token:
        print_error("No auth token available. Skipping test.")
        return False
    
    try:
        headers = {"Authorization": f"Bearer {auth_token}"}
        response = requests.get(f"{BACKEND_URL}/workouts", headers=headers)
        print_response(response)
        
        if response.status_code == 200:
            data = response.json()
            if isinstance(data, list):
                print_success(f"Get workouts successful! Found {len(data)} workouts")
                if len(data) > 0:
                    global workout_id
                    workout_id = data[0].get("id")
                    print_info(f"Sample workout: {data[0].get('title')}")
                    print_info(f"Workout ID for later tests: {workout_id}")
                return True
            else:
                print_error("Expected list of workouts")
                return False
        else:
            print_error(f"Get workouts failed with status {response.status_code}")
            return False
    except Exception as e:
        print_error(f"Get workouts error: {str(e)}")
        return False

def test_get_workouts_with_filter():
    """Test 6: Test GET /api/workouts with category filter"""
    print_test("Get Workouts with Category Filter")
    
    if not auth_token:
        print_error("No auth token available. Skipping test.")
        return False
    
    try:
        headers = {"Authorization": f"Bearer {auth_token}"}
        response = requests.get(
            f"{BACKEND_URL}/workouts",
            headers=headers,
            params={"category": "strength"}
        )
        print_response(response)
        
        if response.status_code == 200:
            data = response.json()
            if isinstance(data, list):
                print_success(f"Get workouts with filter successful! Found {len(data)} strength workouts")
                # Verify all returned workouts are strength category
                all_strength = all(w.get("category") == "strength" for w in data)
                if all_strength or len(data) == 0:
                    print_success("Filter working correctly")
                    return True
                else:
                    print_error("Filter not working - non-strength workouts returned")
                    return False
            else:
                print_error("Expected list of workouts")
                return False
        else:
            print_error(f"Get workouts with filter failed with status {response.status_code}")
            return False
    except Exception as e:
        print_error(f"Get workouts with filter error: {str(e)}")
        return False

def test_get_workout_by_id():
    """Test 7: Test GET /api/workouts/{id} for a specific workout"""
    print_test("Get Workout by ID")
    
    if not auth_token:
        print_error("No auth token available. Skipping test.")
        return False
    
    if not workout_id:
        print_error("No workout ID available. Skipping test.")
        return False
    
    try:
        headers = {"Authorization": f"Bearer {auth_token}"}
        response = requests.get(
            f"{BACKEND_URL}/workouts/{workout_id}",
            headers=headers
        )
        print_response(response)
        
        if response.status_code == 200:
            data = response.json()
            required_fields = ["id", "title", "description", "category", "difficulty", "duration", "exercises"]
            missing_fields = [field for field in required_fields if field not in data]
            
            if not missing_fields:
                print_success("Get workout by ID successful!")
                print_success(f"Workout structure verified: {data['title']}")
                print_info(f"Exercises count: {len(data.get('exercises', []))}")
                return True
            else:
                print_error(f"Missing required fields: {missing_fields}")
                return False
        else:
            print_error(f"Get workout by ID failed with status {response.status_code}")
            return False
    except Exception as e:
        print_error(f"Get workout by ID error: {str(e)}")
        return False

def test_log_activity():
    """Test 9: Test POST /api/activities to log a completed workout"""
    print_test("Log Workout Activity")
    
    if not auth_token:
        print_error("No auth token available. Skipping test.")
        return False
    
    if not workout_id:
        print_error("No workout ID available. Skipping test.")
        return False
    
    try:
        headers = {"Authorization": f"Bearer {auth_token}"}
        activity_data = {
            "workout_id": workout_id,
            "workout_title": "Full Body Blast",
            "duration": 30,
            "calories_burned": 250,
            "notes": "Great workout session!"
        }
        response = requests.post(
            f"{BACKEND_URL}/activities",
            headers=headers,
            json=activity_data
        )
        print_response(response)
        
        if response.status_code == 200:
            data = response.json()
            if data.get("workout_id") == workout_id:
                print_success("Log activity successful!")
                print_success(f"Activity logged: {data.get('workout_title')}")
                return True
            else:
                print_error("Activity data mismatch")
                return False
        else:
            print_error(f"Log activity failed with status {response.status_code}")
            return False
    except Exception as e:
        print_error(f"Log activity error: {str(e)}")
        return False

def test_get_activities():
    """Test 10: Test GET /api/activities to fetch user's workout history"""
    print_test("Get User Activity History")
    
    if not auth_token:
        print_error("No auth token available. Skipping test.")
        return False
    
    try:
        headers = {"Authorization": f"Bearer {auth_token}"}
        response = requests.get(f"{BACKEND_URL}/activities", headers=headers)
        print_response(response)
        
        if response.status_code == 200:
            data = response.json()
            if isinstance(data, list):
                print_success(f"Get activities successful! Found {len(data)} activities")
                if len(data) > 0:
                    print_info(f"Latest activity: {data[0].get('workout_title')}")
                return True
            else:
                print_error("Expected list of activities")
                return False
        else:
            print_error(f"Get activities failed with status {response.status_code}")
            return False
    except Exception as e:
        print_error(f"Get activities error: {str(e)}")
        return False

def test_get_activity_stats():
    """Test 11: Test GET /api/activities/stats for user statistics"""
    print_test("Get User Activity Statistics")
    
    if not auth_token:
        print_error("No auth token available. Skipping test.")
        return False
    
    try:
        headers = {"Authorization": f"Bearer {auth_token}"}
        response = requests.get(f"{BACKEND_URL}/activities/stats", headers=headers)
        print_response(response)
        
        if response.status_code == 200:
            data = response.json()
            required_fields = ["total_workouts", "total_minutes", "total_calories", "current_streak"]
            missing_fields = [field for field in required_fields if field not in data]
            
            if not missing_fields:
                print_success("Get activity stats successful!")
                print_success(f"Stats: {data['total_workouts']} workouts, {data['total_minutes']} minutes, {data['total_calories']} calories")
                print_success(f"Current streak: {data['current_streak']} days")
                
                # Verify stats match our logged activity
                if data['total_workouts'] >= 1:
                    print_success("Stats correctly reflect logged activities")
                    return True
                else:
                    print_error("Stats don't reflect logged activities")
                    return False
            else:
                print_error(f"Missing required fields: {missing_fields}")
                return False
        else:
            print_error(f"Get activity stats failed with status {response.status_code}")
            return False
    except Exception as e:
        print_error(f"Get activity stats error: {str(e)}")
        return False

def test_recommendations():
    """Test 12: Test POST /api/recommendations with user fitness profile"""
    print_test("AI Workout Recommendations")
    
    if not auth_token:
        print_error("No auth token available. Skipping test.")
        return False
    
    try:
        headers = {"Authorization": f"Bearer {auth_token}"}
        recommendation_request = {
            "user_email": test_user["email"],
            "fitness_level": "intermediate",
            "goals": ["weight_loss", "endurance"],
            "available_time": 45,
            "equipment_available": ["dumbbells", "resistance_bands"]
        }
        response = requests.post(
            f"{BACKEND_URL}/recommendations",
            headers=headers,
            json=recommendation_request
        )
        print_response(response)
        
        if response.status_code == 200:
            data = response.json()
            if "recommendation" in data and "generated_at" in data:
                print_success("AI recommendations successful!")
                print_success("Recommendation response received from LLM")
                print_info(f"Response type: {type(data['recommendation'])}")
                return True
            else:
                print_error("Recommendation response missing required fields")
                return False
        else:
            print_error(f"AI recommendations failed with status {response.status_code}")
            return False
    except Exception as e:
        print_error(f"AI recommendations error: {str(e)}")
        return False

def run_all_tests():
    """Run all backend tests in sequence"""
    print(f"\n{BLUE}{'='*80}{RESET}")
    print(f"{BLUE}NIKE TRAINING CLUB - COMPREHENSIVE BACKEND API TESTING{RESET}")
    print(f"{BLUE}{'='*80}{RESET}")
    print(f"Backend URL: {BACKEND_URL}")
    print(f"Test User: {test_user['email']}")
    
    results = {}
    
    # Test 14: Database initialization (run first)
    results["Database Initialization"] = test_database_initialization()
    
    # Test 1: Signup
    results["User Signup"] = test_signup()
    
    # Test 2: Login
    results["User Login"] = test_login()
    
    # Test 3: Get current user
    results["Get Current User"] = test_get_me()
    
    # Test 4: Authentication failures
    results["Authentication Failures"] = test_auth_failures()
    
    # Test 5: Get all workouts
    results["Get All Workouts"] = test_get_workouts()
    
    # Test 6: Get workouts with filter
    results["Get Workouts with Filter"] = test_get_workouts_with_filter()
    
    # Test 7: Get workout by ID
    results["Get Workout by ID"] = test_get_workout_by_id()
    
    # Test 9: Log activity
    results["Log Workout Activity"] = test_log_activity()
    
    # Test 10: Get activities
    results["Get Activity History"] = test_get_activities()
    
    # Test 11: Get activity stats
    results["Get Activity Stats"] = test_get_activity_stats()
    
    # Test 12: AI recommendations
    results["AI Recommendations"] = test_recommendations()
    
    # Print summary
    print(f"\n{BLUE}{'='*80}{RESET}")
    print(f"{BLUE}TEST SUMMARY{RESET}")
    print(f"{BLUE}{'='*80}{RESET}")
    
    passed = sum(1 for v in results.values() if v)
    total = len(results)
    
    for test_name, result in results.items():
        status = f"{GREEN}PASSED{RESET}" if result else f"{RED}FAILED{RESET}"
        print(f"{test_name}: {status}")
    
    print(f"\n{BLUE}Total: {passed}/{total} tests passed{RESET}")
    
    if passed == total:
        print(f"{GREEN}All tests passed! ✓{RESET}")
        return 0
    else:
        print(f"{RED}Some tests failed. ✗{RESET}")
        return 1

if __name__ == "__main__":
    exit_code = run_all_tests()
    sys.exit(exit_code)
