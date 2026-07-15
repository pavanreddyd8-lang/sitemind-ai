from app.vision.image_analyzer import ImageAnalyzer


class QwenService:

    def __init__(self):

        self.analyzer = ImageAnalyzer()

    def analyze(self, image_path):

        return self.analyzer.analyze(image_path)