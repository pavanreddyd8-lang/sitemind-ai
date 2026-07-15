from dataclasses import dataclass
from datetime import datetime


@dataclass
class TimelineEvent:

    project_id: int

    timestamp: datetime

    stage: str

    activity: str

    progress: int

    workers: int

    equipment: list

    materials: list

    risks: list

    summary: str