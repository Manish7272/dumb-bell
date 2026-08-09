from app.ai.pose_detector import PoseEstimator
from app.ai.angle_calculator import AngleCalculator
from app.ai.pushup_counter import PushupLogic
from app.ai.drawing.overlay import OverlayDrawer
from app.utils.image_encoder import ImageEncoder
import cv2

class PushupExercise:

    def __init__(self):

        self.pose = PoseEstimator()

        self.logic = PushupLogic()

    def process(self, frame):

        frame, landmarks = self.pose.detect(frame)

        if len(landmarks) < 17:

            return {

                "success": False,

                "person": False,

                "exercise": "pushup",

                "count": self.logic.count

            }

        right = AngleCalculator.calculate(

            landmarks[12][:2],
            landmarks[14][:2],
            landmarks[16][:2]

        )

        left = AngleCalculator.calculate(

            landmarks[11][:2],
            landmarks[13][:2],
            landmarks[15][:2]

        )
        # Draw Left Arm

        OverlayDrawer.draw_joint(
            frame,
            landmarks[11][:2]
        )

        OverlayDrawer.draw_joint(
            frame,
            landmarks[13][:2]
        )

        OverlayDrawer.draw_joint(
            frame,
            landmarks[15][:2]
        )

        # Draw Right Arm

        OverlayDrawer.draw_joint(
            frame,
            landmarks[12][:2]
        )

        OverlayDrawer.draw_joint(
            frame,
            landmarks[14][:2]
        )

        OverlayDrawer.draw_joint(
            frame,
            landmarks[16][:2]
        )


        OverlayDrawer.draw_line(
            frame,
            landmarks[11][:2],
            landmarks[13][:2]
        )

        OverlayDrawer.draw_line(
            frame,
            landmarks[13][:2],
            landmarks[15][:2]
        )

        OverlayDrawer.draw_line(
            frame,
            landmarks[12][:2],
            landmarks[14][:2]
        )

        OverlayDrawer.draw_line(
            frame,
            landmarks[14][:2],
            landmarks[16][:2]
        )

        OverlayDrawer.draw_text(

            frame,

            f"{round(left)}°",

            (
                landmarks[13][0] + 15,
                landmarks[13][1]
            )

        )

        OverlayDrawer.draw_text(

            frame,

            f"{round(right)}°",

            (
                landmarks[14][0] + 15,
                landmarks[14][1]
            )

        )

        count = self.logic.update(left, right)

        OverlayDrawer.draw_text(
            frame,
            f"Push-ups : {count}",
            (25,40),
            (0,255,0)
        )
        cv2.imwrite("output.jpg", frame)

        return {

        "success": True,

        "person": True,

        "exercise": "pushup",

        "count": count,

        "angles": {

            "left": round(left, 2),

            "right": round(right, 2)

        },

        "landmarks": [
            landmark[:2]
            for landmark in landmarks
        ],

        "processed_frame": ImageEncoder.encode(frame)

    }