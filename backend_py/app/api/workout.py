# backend_py\app\api\workout.py
from fastapi import APIRouter
from app.schemas.workout_schema import WorkoutRequest
from app.utils.image_decoder import decode_image
from app.services.ai_service import AIService
import cv2

router = APIRouter(
    prefix="/workout",
    tags=["Workout"]
)

service = AIService()


@router.post("/process")
def process_workout(data: WorkoutRequest):

    frame = decode_image(data.image)

    print("Frame Shape:", frame.shape)
    print("Shape :", frame.shape)
    print("Type  :", frame.dtype)
    print("Min   :", frame.min())
    print("Max   :", frame.max())

    cv2.imwrite("received.jpg", frame)
    cv2.imwrite("test.jpg", frame)

    result = service.process(
        frame,
        data.exercise
    )

    return result