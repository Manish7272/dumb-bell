from cvzone.PoseModule import PoseDetector
import cv2


class PoseEstimator:

    def __init__(self):
        self.detector = PoseDetector()

    def detect(self, frame):

        frame = self.detector.findPose(frame)

        cv2.imwrite("pose_result.jpg", frame)

        landmarks, bbox = self.detector.findPosition(
            frame,
            draw=True
        )

        print("Landmarks:", len(landmarks))

        return frame, landmarks