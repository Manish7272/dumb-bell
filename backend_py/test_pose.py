import cv2
from cvzone.PoseModule import PoseDetector

detector = PoseDetector()

img = cv2.imread("received.jpg")

img = detector.findPose(img)

lmList, bbox = detector.findPosition(img, draw=True)

print("Landmarks:", len(lmList))

cv2.imwrite("output.jpg", img)