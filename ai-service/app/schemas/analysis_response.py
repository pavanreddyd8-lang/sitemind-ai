from pydantic import BaseModel

class DetectedObject(BaseModel):
    name: str
    confidence: float


class ConstructionAnalysisResponse(BaseModel):

    stage: str

    progress: int

    summary: str

    activities: list[str]

    detected_objects: list[DetectedObject]

    next_activity: str

    confidence: float