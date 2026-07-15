from fastapi import FastAPI
from app.api.timeline import router as timeline_router
from app.api.analyze import router
from app.api.timeline import router as timeline_router

app = FastAPI(title="SiteMind AI")

app.include_router(timeline_router)


app.include_router(router)

app.include_router(timeline_router)