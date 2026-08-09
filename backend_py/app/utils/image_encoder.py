import cv2
import base64


class ImageEncoder:

    @staticmethod
    def encode(frame):

        _, buffer = cv2.imencode(".jpg", frame)

        return (
            "data:image/jpeg;base64,"
            + base64.b64encode(buffer).decode("utf-8")
        )