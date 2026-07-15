from app.vision.base_vision_model import BaseVisionModel


class MockVisionModel(BaseVisionModel):

    def analyze(self, image_path: str):

        return {
            "description": "Foundation work is in progress.",
            "stage": "Foundation",
            "activities": [
                "Steel Reinforcement",
                "Formwork"
            ],
            "confidence": 0.94
        }