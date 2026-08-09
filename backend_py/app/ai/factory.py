from app.ai.exercises.pushup import PushupExercise


class ExerciseFactory:

    @staticmethod
    def get(exercise):

        if exercise == "pushup":

            return PushupExercise()

        raise Exception("Exercise Not Supported")