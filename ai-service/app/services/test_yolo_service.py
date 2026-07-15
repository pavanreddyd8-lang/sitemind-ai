from app.vision.yolo_service import YoloService

service = YoloService()

result = service.detect("sample.jpg")

print(result)