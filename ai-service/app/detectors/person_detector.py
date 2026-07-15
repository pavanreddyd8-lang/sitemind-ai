from ultralytics import YOLO


class PersonDetector:

    def __init__(self):
        print("Loading YOLO model...")
        self.model = YOLO("yolo11n.pt")
        print("YOLO model loaded.")

    def detect(self, frame):

        results = self.model(
            frame,
            classes=[0],   # Detect only persons
            verbose=False
        )

        annotated_frame = results[0].plot()

        return annotated_frame