from collections import Counter

from ultralytics import YOLO


class YoloService:

    def __init__(self):

        self.model = YOLO("yolo11n.pt")

    def detect(self, image_path):

        results = self.model(

            image_path,

            save=False,

            verbose=False

        )

        detections = []

        counts = Counter()

        confidences = {}

        for box in results[0].boxes:

            cls = int(box.cls)

            label = self.model.names[cls]

            confidence = round(float(box.conf), 2)

            detections.append({

                "label": label,

                "confidence": confidence

            })

            counts[label] += 1

            confidences.setdefault(label, []).append(confidence)

        summary = {

            "detections": detections,

            "counts": dict(counts)

        }

        print("\n========== YOLO SUMMARY ==========")

        print(summary)

        return summary