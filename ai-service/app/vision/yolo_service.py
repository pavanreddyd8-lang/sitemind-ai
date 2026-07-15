from ultralytics import YOLO


class YoloService:

    def __init__(self):
        self.model = YOLO("yolo11n.pt")

    def detect(self, image_path):

        print("Image:", image_path)

        results = self.model(
            image_path,
            save=True,
            verbose=False
        )

        print(results)

        print(results[0].boxes)

        detections = []

        for box in results[0].boxes:

            cls = int(box.cls)

            print(
                self.model.names[cls],
                float(box.conf)
            )

            detections.append({
                "name": self.model.names[cls],
                "confidence": round(float(box.conf), 2)
            })

        print("Detections:", detections)

        return detections