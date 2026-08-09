# backend_py\app\utils\image_decoder.py
import base64
import cv2
import numpy as np


def decode_image(image_data: str):
    """
    Convert Base64 image received from React
    into an OpenCV image.
    """

    image_data = image_data.split(",")[1]

    image_bytes = base64.b64decode(image_data)

    np_array = np.frombuffer(image_bytes, np.uint8)

    frame = cv2.imdecode(np_array, cv2.IMREAD_COLOR)

    return frame