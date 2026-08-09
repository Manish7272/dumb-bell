# Project Architecture

This document explains every folder, every file, and how data flows through the project.

---

# Overall Architecture

```

React Frontend

↓

Axios

↓

FastAPI

↓

AI Services

↓

MongoDB

```

---

# Frontend

```

frontend/src

│

├── assets

├── components

├── pages

├── services

├── styles

└── App.jsx

```

---

# assets/

Purpose

Stores static resources.

Examples

- Images
- Logos
- Icons
- Backgrounds

---

# components/

Purpose

Reusable UI Components.

Examples

Sidebar

Navbar

Cards

Charts

Buttons

Loader

These components are reused across multiple pages.

---

# pages/

Purpose

Contains complete application pages.

Example

Login

Dashboard

Analytics

Settings

Join Workout

AI Workout

Each page represents one route inside React Router.

---

# services/

Purpose

Contains communication with backend APIs.

Example

login_services.js

api_services.js

home_services.js

Every API request is written here.

Keeps components clean.

---

# styles/

Purpose

Global CSS and theme configuration.

---

# App.jsx

Purpose

Main React Entry Point.

Responsibilities

- Configure Routes
- Private Routes
- Authentication
- Navigation

---

# Backend

```

backend_py

│

├── app

├── requirements.txt

├── venv

└── README

```

---

# app/

Contains the complete backend application.

---

# main.py

Purpose

Entry point of FastAPI.

Responsibilities

- Create FastAPI App
- Register Routers
- Configure Middleware
- Enable CORS
- Swagger Documentation

---

# api/

Purpose

Contains REST APIs.

Example

pushup.py

future

squat.py

curl.py

plank.py

Every exercise gets its own API.

---

# services/

Purpose

Contains AI algorithms.

Example

PushupCounter

SquatCounter

CurlCounter

This folder should NEVER contain API logic.

Only AI calculations.

---

# models/

Purpose

MongoDB Models.

Example

Workout

User

History

Exercise

---

# schemas/

Purpose

Validation Models using Pydantic.

---

# utils/

Purpose

Common helper functions.

Example

Image decoding

Angle calculation

Drawing helpers

Math utilities

---

# Request Flow

```

React Webcam

↓

Capture Frame

↓

Base64 Image

↓

POST /pushup/process

↓

FastAPI

↓

Decode Image

↓

MediaPipe

↓

Calculate Angles

↓

Count Push-up

↓

Return JSON

↓

React UI

↓

MongoDB

```
