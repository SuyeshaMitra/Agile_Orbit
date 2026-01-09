# AgileOrbit Detailed Architecture & Implementation Guide

## 1. Technical Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | Next.js 14 (App Router), React, Tailwind CSS, Framer Motion, Recharts |
| **Backend** | FastAPI (Python 3.10+), Pydantic v2 |
| **Agent Orchestration** | LangGraph (Stateful Agent Workflows) |
| **Intelligence** | LangChain, OpenAI (GPT-4o) or HuggingFace (Llama-3 via API) |
| **Database** | Neo4j 5.x (Graph + Vector Indexing) |
| **Asynchronous Tasks** | Celery + Redis (for report generation & Jira sync) |

## 2. Knowledge Graph Data Model (Neo4j)

### Nodes
- `Pod`: `{id, name, jiraProjectKey}`
- `Person`: `{email, name, role}`
- `DailyUpdate`: `{id, date, raw_text, sentiment}`
- `WorkItem`: `{id, title, status, embedding, jira_id}`
- `Blocker`: `{id, description, critical_level, embedding}`
- `Sprint`: `{id, start_date, end_date}`

### Relationships
- `(Person)-[:MEMBER_OF]->(Pod)`
- `(Person)-[:SUBMITTED]->(DailyUpdate)`
- `(DailyUpdate)-[:EXTRACTED_INTO]->(WorkItem|Blocker)`
- `(WorkItem)-[:OWNED_BY]->(Person)`
- `(WorkItem)-[:BLOCKED_BY]->(Blocker)`
- `(Blocker)-[:AFFECTS]->(WorkItem|Pod)`

## 3. Agentic Workflow (LangGraph)

The standup process is orchestrated as a stateful graph:

1. **Context Loader**: Fetches yesterday's open items and blockers from Neo4j.
2. **Follow-up Engine**: LLM compares current input with open items to ask clarifying questions.
3. **Extraction Node**: LLM parses natural language into structured JSON (WorkItems, Blockers, Dependencies).
4. **Vector Sync**: Generates embeddings for extracted items and updates Neo4j Vector Index.
5. **Jira Planner**: Proposes ticket creations/updates based on extracted tasks.
6. **Finalizer**: Updates the graph and triggers dashboard refresh.

## 4. Implementation Steps

### Phase 1: Foundation
- Setup FastAPI with Neo4j Python Driver.
- Configure Tailwind/Shadcn for the "Elevate AI" (Corporate Blue) look.

### Phase 2: Knowledge Graph
- Implement Cypher queries for inserting updates and nodes.
- Setup Neo4j vector search for deduplication.

### Phase 3: LangGraph Integration
- Define graph state and nodes for the extraction pipeline.
- Integrate with OpenAI/HuggingFace for NL processing.

### Phase 4: Frontend Intelligence
- Dashboard with real-time graph visualization (optional) or data cards.
- Interactive standup portal using pill-designed UI.
