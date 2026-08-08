from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.stations import router as stations_router
from routes.connections import router as connections_router
from routes.pathfinder import router as pathfinder_router
from routes.analytics import router as analytics_router
from database import init_db

app = FastAPI(title="City Route Pathfinder API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup():
    await init_db()

app.include_router(stations_router, prefix="/api/stations", tags=["stations"])
app.include_router(connections_router, prefix="/api/connections", tags=["connections"])
app.include_router(pathfinder_router, prefix="/api/route", tags=["route"])
app.include_router(analytics_router, prefix="/api/analytics", tags=["analytics"])

@app.get("/")
async def root():
    return {
    "message": "City Route Pathfinder API is running successfully",
    "status": "online"
}
