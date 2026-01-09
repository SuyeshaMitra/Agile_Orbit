# AgileOrbit

**AgileOrbit** is an agentic AI-powered standup and sprint intelligence platform. It leverages LLMs and knowledge graphs to transform daily standups and retrospectives into actionable insights.

## Features
- **Daily Sync**: Capture daily updates in natural language.
- **Sprint Retro**: Reflect on sprint performance with AI-driven theme analysis.
- **Intelligence Dashboard**: Monitor sprint health metrics extracted from a Neo4j Knowledge Graph.
- **Agentic Loop**: Automated Jira ticket extraction and dependency tracking using LangGraph.

## Architecture
For a detailed look at the system architecture, please refer to [ARCHITECTURE.md](./ARCHITECTURE.md).

## Getting Started

### Prerequisites
- Node.js 18+
- Python 3.10+
- Neo4j Instance

### Backend Setup
1. Navigate to the backend directory: `cd backend`
2. Create and activate a virtual environment: `python -m venv venv`
3. Install dependencies: `pip install -r requirements.txt`
4. Start the server: `python -m uvicorn app.main:app --reload --port 8000`

### Frontend Setup
1. Navigate to the frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`

## UI/UX
The UI is built with Next.js and Tailwind CSS, following a high-quality "Corporate Blue" aesthetic. Interactive components are powered by Framer Motion and Lucide React.
