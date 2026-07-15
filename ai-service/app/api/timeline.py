from fastapi import APIRouter

from app.repository.timeline_repository import TimelineRepository

router = APIRouter(
    prefix="/timeline",
    tags=["Timeline"]
)

repository = TimelineRepository()


@router.get("/history")
def history():

    return repository.find_all()