from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.workout import router as workout_router


app = FastAPI(
    title="AI Fitness Trainer API",
    version="1.0.0"
)
app.include_router(workout_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



@app.get("/")
def home():
    return {
        "message": "AI Fitness Backend Running 🚀"
    }