import cv2
from cvzone.PoseModule import PoseDetector

cap = cv2.VideoCapture(0)

detector = PoseDetector()

while True:

    success, img = cap.read()

    if not success:
        break

    img = detector.findPose(img)

    lmList, bbox = detector.findPosition(img)

    print("Landmarks:", len(lmList))

    cv2.imshow("Pose Test", img)

    if cv2.waitKey(1) == ord("q"):
        break

cap.release()
cv2.destroyAllWindows()