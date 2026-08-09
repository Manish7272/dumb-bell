# dumb-bell

<!-- Frontend setup: -->

cd ../frontend

npm install

npm run dev



<!-- BE -->
npm run start



<!-- Backend setup: -->

cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt


uvicorn app.main:app --reload


<!-- ================================ -->
# Clone repository
git clone <repo-url>

# Move into backend
cd backend_py

# Create virtual environment
py -3.11 -m venv venv

# Activate virtual environment (PowerShell)
.\venv\Scripts\Activate.ps1

# Install dependencies
pip install -r requirements.txt

# Run backend
uvicorn app.main:app --reload

<!-- ------------------------------------------ -->





# 🏋️ AI Fitness Trainer

An AI-powered Fitness Trainer that uses Computer Vision, MediaPipe Pose Estimation, OpenCV, FastAPI, React, and MongoDB to detect exercises, count repetitions, analyze form, and store workout history.

---

# 📌 Overview

AI Fitness Trainer is a full-stack web application that transforms a normal webcam into an intelligent virtual fitness coach.

Instead of manually counting repetitions, the system automatically detects body posture, calculates joint angles, counts repetitions, evaluates movement quality, and stores workout statistics.

The project is designed using a scalable architecture where every exercise can have its own AI detection module.

---

# ✨ Features

- 🔐 JWT Authentication
- 👤 User Management
- 📷 Webcam Integration
- 🤖 AI Exercise Detection
- 💪 Push-up Counter
- 📈 Workout Analytics
- 📊 Progress Dashboard
- 🗄 MongoDB Storage
- ⚡ FastAPI Backend
- 🎯 Real-time Pose Detection
- 📉 Rep Counting
- 📅 Workout History

---

# 🛠 Tech Stack

## Frontend

- React.js
- React Router
- Axios
- React Webcam
- CSS

---

## Backend

- FastAPI
- OpenCV
- MediaPipe
- NumPy
- Uvicorn

---

## Database

- MongoDB

---

## Authentication

- JWT
- bcrypt

---

# 🏗 Architecture

```

User

↓

React Frontend

↓

Webcam

↓

Capture Frame

↓

FastAPI

↓

OpenCV

↓

MediaPipe Pose

↓

Exercise Detection

↓

JSON Response

↓

React Dashboard

↓

MongoDB

```

---

# 📂 Project Structure

```

AI-Fitness-Trainer

├── frontend
├── backend_py
├── README.md
├── PROJECT_ARCHITECTURE.md
├── AI_ALGORITHM.md
├── API_DOCUMENTATION.md
└── DATABASE.md

```

---

# 🚀 Current Exercises

| Exercise | Status |
|----------|--------|
| Push-up | ✅ |
| Squat | 🚧 |
| Curl | 🚧 |
| Plank | 🚧 |
| Jumping Jack | 🚧 |

---

# 📊 Future Scope

- AI Personal Trainer
- Voice Assistant
- Exercise Recommendation
- Calories Burn Prediction
- Weekly Reports
- Exercise Accuracy
- Leaderboard
- Form Correction
- Injury Detection
- Multi-person Detection

---

# 👨‍💻 Author

Manish Gupta




| Module                | Responsibility                                                                          |
| --------------------- | --------------------------------------------------------------------------------------- |
| `pose_detector.py`    | Detects the human body and extracts pose landmarks using MediaPipe (via CVZone).        |
| `angle_calculator.py` | Computes joint angles from detected landmarks using mathematical vector calculations.   |
| `pushup_counter.py`   | Implements the push-up counting algorithm based on elbow angles and movement direction. |
| `pushup_service.py`   | Coordinates all AI modules and prepares the response returned by the API.               |
| `pushup.py`           | Exposes REST API endpoints that the React frontend calls.                               |
| `main.py`             | Initializes the FastAPI application and registers all API routes.                       |

React Webcam
        │
        ▼
FastAPI Endpoint
        │
        ▼
Image Decoder
        │
        ▼
PoseEstimator
        │
        ▼
AngleCalculator
        │
        ▼
PushupLogic
        │
        ▼
JSON Response
        │
        ▼
React UI