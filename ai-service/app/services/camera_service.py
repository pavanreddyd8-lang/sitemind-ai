import cv2

from app.detectors.person_detector import PersonDetector


class CameraService:

    def __init__(self, source=0):
        self.source = source
        self.detector = PersonDetector()

    def start(self):

        camera = cv2.VideoCapture(self.source)

        if not camera.isOpened():
            print("Unable to open camera.")
            return

        while True:

            success, frame = camera.read()

            if not success:
                break

            output = self.detector.detect(frame)

            cv2.imshow("SiteMind AI", output)

            if cv2.waitKey(1) & 0xFF == ord("q"):
                break

        camera.release()
        cv2.destroyAllWindows()