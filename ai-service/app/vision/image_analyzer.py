from app.llm.qwen_client import QwenClient
from app.prompts.construction_prompt import CONSTRUCTION_PROMPT
from app.utils.json_parser import parse_llm_json
from app.utils.image_converter import convert_to_jpg


class ImageAnalyzer:

    def __init__(self):

        self.client = QwenClient()

    def analyze(self, image_path):

        jpg_path = convert_to_jpg(image_path)

        response = self.client.analyze_image(
            jpg_path,
            CONSTRUCTION_PROMPT
        )

        print("\n========== RAW QWEN RESPONSE ==========\n")
        print(response)

        return parse_llm_json(response)