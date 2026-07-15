from fastapi import APIRouter, UploadFile, File
import shutil
from pathlib import Path

from app.services.image_analysis_service import ImageAnalysisService

router = APIRouter(prefix="/analyze", tags=["AI"])

service = ImageAnalysisService()

UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)


@router.post("/image")
async def analyze_image(file: UploadFile = File(...)):

    file_path = UPLOAD_DIR / file.filename

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    return service.analyze(str(file_path))