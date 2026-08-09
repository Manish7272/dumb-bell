import base64
import cv2
import numpy as np


def decode_base64_image(base64_string):

    # remove this part
    # data:image/jpeg;base64,

    image_data = base64_string.split(",")[1]

    image_bytes = base64.b64decode(image_data)

    image_np = np.frombuffer(image_bytes, np.uint8)

    image = cv2.imdecode(image_np, cv2.IMREAD_COLOR)

    return image