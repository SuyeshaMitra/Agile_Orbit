from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import neo4j_service
from app.models import StandupSummary, UserUpdate

app = FastAPI(title="AgileOrbit API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Welcome to AgileOrbit API"}

@app.post("/standup/submit")
async def submit_standup(update: UserUpdate):
    from app.services.agent import process_standup
    result = await process_standup(update.content)
    # Here you would typically save to Neo4j via neo4j_service
    return {"status": "success", "agent_result": result}

@app.get("/dashboard")
async def get_dashboard():
    # Fetch metrics from Neo4j
    return {
        "daily_summary": "Syncing with pods...",
        "blockers": [],
        "open_items": [],
        "participation": "0%"
    }

@app.on_event("shutdown")
def shutdown_event():
    neo4j_service.close()
