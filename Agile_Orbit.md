
# AgileOrbit — Agentic Standup & Sprint Intelligence Platform

## Version
v1.0 – Design & Architecture Document

---

## 1. Executive Summary
AgileOrbit is an **agentic AI-powered standup and sprint intelligence interface** designed to capture daily standups and sprint retrospectives in natural language, automatically track open and overdue work items, generate dashboards and downloadable reports, and seamlessly **create or update Jira tickets** via Jira REST APIs.

The platform uses a **Neo4j Knowledge Graph with vector embeddings** as its core data store to maintain context, relationships, and semantic continuity across days, sprints, and teams.

---

## 2. Problem Statement
- Standup updates are fragmented across meetings, chats, and documents  
- Action items lose visibility after a day  
- Blockers repeat without accountability  
- Jira tickets are inconsistently created or updated  
- Retrospective insights are rarely operationalized  

---

## 3. Solution Overview
AgileOrbit introduces a **daily 10:00 AM agentic standup interface** that:
1. Collects individual updates in natural language  
2. Follows up on unresolved tasks from previous days  
3. Extracts structured work items, blockers, and dependencies  
4. Stores them in a Neo4j Knowledge Graph with vector indexing  
5. Computes delay metrics and risk signals  
6. Generates dashboards and auto-emails reports  
7. Creates or updates Jira issues directly  
8. Runs sprint retrospectives with the same intelligence loop  

---

## 4. Users & Roles
### Roles
- **Member** – Submit updates, respond to follow-ups  
- **Scrum Master / PM** – Configure cadence, approve actions, export reports  
- **Manager / Lead** – View dashboards, blockers, trends  
- **Admin** – Manage integrations, RBAC, retention policies  

---

## 5. Functional Requirements

### 5.1 Daily Standup
- Scheduled pop-up at 10:00 AM (timezone aware)
- Natural language input with optional structured chips
- Agentic follow-up on previous open items
- Extraction of tasks, blockers, owners, dependencies, due dates
- Live dashboard updates
- Auto-generated daily report
- Email distribution
- Jira create/update support

### 5.2 Sprint Retrospective
- Weekly or sprint-end scheduling
- Capture positives, negatives, ideas, action items
- Retro summary with themes
- Retro action tracking with delay logic
- Export and email retro report
- Jira creation for retro actions

---

## 6. Non-Functional Requirements
- SSO (OIDC/SAML)
- RBAC at pod and project level
- Audit logs and prompt/version traceability
- Retry and idempotency for integrations
- Configurable data retention
- Secret redaction and encryption

---

## 7. End-to-End Process Flow

### 7.1 Daily Standup Flow
1. Scheduler triggers at 10:00 AM  
2. User notified (UI + optional Slack/Teams)  
3. Agent fetches unresolved items from KG  
4. Follow-up questions shown  
5. User submits update  
6. LLM extracts structured data  
7. Neo4j KG is updated  
8. Delay metrics computed  
9. Jira create/update proposed and executed  
10. Dashboard refreshed  
11. Report generated and emailed  

### 7.2 Sprint Retro Flow
1. Retro schedule trigger  
2. Retro input captured  
3. Themes and actions extracted  
4. KG updated  
5. Jira tickets created for actions  
6. Retro report generated and emailed  

---

## 8. Architecture Overview

### Components
- **UI**: React + Next.js  
- **Backend API**: FastAPI  
- **Agent Orchestration**: LangGraph  
- **Graph + Vector Store**: Neo4j  
- **Integrations**: Jira REST API, Email APIs  
- **Scheduler & Queue**: Celery / Redis  
- **Reports**: HTML → PDF  

---

## 9. Technology Stack

### Frontend
- React, Next.js
- MUI / shadcn-ui
- Recharts

### Backend
- Python FastAPI
- Celery / APScheduler
- Redis / RabbitMQ

### AI & Orchestration
- LLM (enterprise-approved)
- Embedding model for vectors
- LangGraph for agent workflows

### Data
- Neo4j 5.x with vector indexes
- Object storage for reports

---

## 10. Knowledge Graph & Vector Data Model

### Node Types
- Pod
- Person
- DailyUpdate
- WorkItem
- Blocker
- Sprint
- RetroEntry
- Theme
- JiraIssue

### Relationships
- MEMBER_OF
- SUBMITTED
- MENTIONS
- OWNED_BY
- BLOCKED_BY
- DEPENDS_ON
- IN_SPRINT
- LINKED_TO
- HAS_THEME

### Vector Strategy
- Embeddings stored as properties on WorkItem, Blocker, RetroEntry
- Native Neo4j vector indexes for similarity search

---

## 11. Delay & Status Logic
- Status: OPEN, IN_PROGRESS, BLOCKED, DONE
- DelayDays:
  - If dueDate exists: today - dueDate
  - Else: today - firstMentioned - graceDays
- DONE items archived after configurable period

---

## 12. Jira Integration Design

### Capabilities
- Create Jira issues
- Update existing issues
- Add comments
- Link AgileOrbit WorkItem ↔ JiraIssue

### Mapping
- Project: pod.jiraProjectKey
- IssueType: Task/Bug/Story
- Summary: WorkItem.title
- Description: Standup context + blockers
- Assignee: mapped from user email
- Labels: agileorbit, standup, retro

### Safeguards
- User confirmation (MVP)
- Deduplication via vector similarity
- Idempotency keys
- Retry queue with backoff

---

## 13. Agent Design (LangGraph)

### Steps
1. Context Fetcher
2. Follow-up Planner
3. Extraction Agent
4. KG Upserter
5. Jira Action Planner
6. Jira Executor
7. Summarizer
8. Reporter

### Output Control
- Strict JSON schema
- Confidence thresholds
- Clarifying questions when needed

---

## 14. Dashboard & Reporting

### Dashboard Widgets
- Daily summary
- Blockers
- Open & overdue items
- Participation
- Jira actions

### Reports
- PDF / HTML / CSV export
- Auto-email at cutoff time

---

## 15. MVP Scope
- Daily standup capture
- Neo4j KG + delay tracking
- Follow-ups
- Dashboard + email report
- Jira create/update with confirmation

## 16. V2 Enhancements
- Auto Jira creation policies
- Slack/Teams conversational interface
- Retro trend analytics
- Predictive risk insights
- Confluence publishing

---

## 17. Outcome
AgileOrbit converts **daily conversations into persistent intelligence**, ensuring accountability, transparency, and seamless execution across standups, sprints, and retrospectives.
