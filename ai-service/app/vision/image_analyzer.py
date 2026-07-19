from app.intelligence.construction_intelligence import ConstructionIntelligence
from app.intelligence.progress_engine import ProgressEngine
from app.intelligence.response_builder import ResponseBuilder
from app.intelligence.stage_classifier import StageClassifier
from app.llm.qwen_client import QwenClient
from app.prompts.construction_prompt import CONSTRUCTION_PROMPT
from app.utils.image_converter import convert_to_jpg
from app.utils.json_parser import parse_llm_json
from app.vision.yolo_service import YoloService


class ImageAnalyzer:

    def __init__(self):

        self.client = QwenClient()
        self.yolo = YoloService()
        self.intelligence = ConstructionIntelligence()
        self.stage_classifier = StageClassifier()
        self.progress_engine = ProgressEngine()
        self.response_builder = ResponseBuilder()

    def analyze(self, image_path):

        jpg_path = convert_to_jpg(image_path)

        # -----------------------------------
        # STEP 1 - YOLO
        # -----------------------------------

        yolo_summary = self.yolo.detect(jpg_path)

        # -----------------------------------
        # STEP 2 - Construction Intelligence
        # -----------------------------------

        intelligence = self.intelligence.analyze(
            yolo_summary
        )

        # -----------------------------------
        # STEP 3 - Stage Classification
        # -----------------------------------

        stage = self.stage_classifier.classify(
            intelligence
        )

        intelligence["construction_stage"] = stage

        print("\n========== STAGE CLASSIFIER ==========")
        print(stage)

        # -----------------------------------
        # STEP 4 - Progress
        # -----------------------------------

        progress = self.progress_engine.estimate(
            stage
        )

        print("\n========== PROGRESS ENGINE ==========")
        print(progress)

        # -----------------------------------
        # STEP 5 - Prompt
        # -----------------------------------

        prompt = f"""
{CONSTRUCTION_PROMPT}

Verified YOLO Detections:

{yolo_summary}

Construction Intelligence:

{intelligence}

Recommended Progress:

{progress}

IMPORTANT:

Use the verified worker count.

Focus on:

- activity
- summary
- materials
- equipment
- next_activity

Do NOT estimate workers again.

Return ONLY valid JSON.
"""

        # -----------------------------------
        # STEP 6 - Qwen
        # -----------------------------------

        raw_response = self.client.analyze_image(
            jpg_path,
            prompt
        )

        print("\n========== RAW QWEN RESPONSE ==========\n")
        print(raw_response)

        qwen_response = parse_llm_json(
            raw_response
        )

        # -----------------------------------
        # STEP 7 - Final Response
        # -----------------------------------

        final_response = self.response_builder.build(

            qwen_response=qwen_response,

            intelligence=intelligence,

            stage=stage,

            progress=progress

        )

        print("\n========== FINAL RESPONSE ==========\n")
        print(final_response)

        return final_response