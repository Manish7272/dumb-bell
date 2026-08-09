from app.ai.pose_detector import PoseEstimator
from app.ai.angle_calculator import AngleCalculator
from app.ai.pushup_counter import PushupLogic


class PushupService:

    def __init__(self):

        self.pose = PoseEstimator()

        self.logic = PushupLogic()

    def process(self, frame):

        frame, landmarks = self.pose.detect(frame)

        if len(landmarks) < 17:

            return {
                "person": False,
                "count": self.logic.count
            }

        right_angle = AngleCalculator.calculate(

            landmarks[12][:2],
            landmarks[14][:2],
            landmarks[16][:2]

        )

        left_angle = AngleCalculator.calculate(

            landmarks[11][:2],
            landmarks[13][:2],
            landmarks[15][:2]

        )

        count = self.logic.update(

            left_angle,
            right_angle

        )

       

        return {
            "person": True,
            "count": count,
            "left_angle": round(left_angle, 2),
            "right_angle": round(right_angle, 2),
            "message": "Tracking"
        }