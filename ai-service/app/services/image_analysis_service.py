from datetime import datetime

from app.intelligence.construction_brain import ConstructionBrain
from app.vision.qwen_service import QwenService
from app.vision.yolo_service import YoloService
from app.repository.timeline_repository import TimelineRepository
from app.models.timeline_event import TimelineEvent


class ImageAnalysisService:

    def __init__(self):

        self.yolo = YoloService()

        self.qwen = QwenService()

        self.brain = ConstructionBrain()

        self.timeline_repository = TimelineRepository()

    def analyze(self, image_path):

        detections = self.yolo.detect(image_path)

        scene = self.qwen.analyze(image_path)

        stage = scene["stage"]

        next_stage = self.brain.next_stage(stage)

        # Save timeline event
        event = TimelineEvent(

            project_id=1,

            timestamp=datetime.now(),

            stage=scene.get("stage", stage),

            activity=scene.get("activity", "Unknown"),

            progress=scene.get("progress", 0),

            workers=scene.get("workers", 0),

            equipment=scene.get("equipment", []),

            materials=scene.get("materials", []),

            risks=scene.get("risks", []),

            summary=scene.get("summary", "")

        )
        self.timeline_repository.save(event)

        return {

            "stage": scene.get("stage", stage),

            "next_stage": next_stage,

            "activity": scene.get("activity"),

            "next_activity": scene.get("next_activity"),

            "summary": scene.get("summary"),

            "progress": scene.get("progress"),

            "workers": scene.get("workers"),

            "equipment": scene.get("equipment", []),

            "materials": scene.get("materials", []),

            "risks": scene.get("risks", []),

            "confidence": scene.get("confidence"),

            "detected_objects": detections

        }