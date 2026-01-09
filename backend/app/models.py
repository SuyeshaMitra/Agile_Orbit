from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

class UserUpdate(BaseModel):
    user_id: str
    content: str
    type: str = "standup"  # standup or retro
    timestamp: datetime = Field(default_factory=datetime.now)

class WorkItem(BaseModel):
    id: Optional[str] = None
    title: str
    status: str
    assignee: str
    due_date: Optional[str] = None

class Blocker(BaseModel):
    id: Optional[str] = None
    description: str
    owner: str

class StandupSummary(BaseModel):
    date: str
    updates: List[UserUpdate]
    work_items: List[WorkItem]
    blockers: List[Blocker]
