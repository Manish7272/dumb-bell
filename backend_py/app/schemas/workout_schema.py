from pydantic import BaseModel


class WorkoutRequest(BaseModel):

    image: str

    exercise: str