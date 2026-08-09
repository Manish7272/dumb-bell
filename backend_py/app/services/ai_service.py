from app.ai.factory import ExerciseFactory

class AIService:

    def process(self, frame, exercise):

        worker = ExerciseFactory.get(exercise)

        return worker.process(frame)