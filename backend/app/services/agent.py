from typing import Annotated, TypedDict, List
from langgraph.graph import StateGraph, END
from app.models import WorkItem, Blocker, UserUpdate
import json

class AgentState(TypedDict):
    raw_update: str
    work_items: List[dict]
    blockers: List[dict]
    summary: str

def extraction_node(state: AgentState):
    # Mocking LLM extraction logic
    # In a real scenario, this would call GPT-4o with a schema
    text = state["raw_update"].lower()
    work_items = []
    blockers = []
    
    if "worked on" in text or "doing" in text:
        work_items.append({"title": "Daily Task from Update", "status": "IN_PROGRESS", "assignee": "user1"})
    
    if "blocked" in text or "issue" in text or "latency" in text:
        blockers.append({"description": "Extracted Blocker", "owner": "user1"})
        
    return {
        "work_items": work_items,
        "blockers": blockers,
        "summary": "AI processed update."
    }

def neo4j_node(state: AgentState):
    # Logic to sync with Neo4j
    # neo4j_service.query("CREATE ...")
    return state

# Define the graph
builder = StateGraph(AgentState)
builder.add_node("extract", extraction_node)
builder.add_node("sync_graph", neo4j_node)

builder.set_entry_point("extract")
builder.add_edge("extract", "sync_graph")
builder.add_edge("sync_graph", END)

agent_executor = builder.compile()

async def process_standup(update: str):
    result = await agent_executor.ainvoke({"raw_update": update, "work_items": [], "blockers": [], "summary": ""})
    return result
