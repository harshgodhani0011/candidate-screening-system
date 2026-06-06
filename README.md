# AI Candidate Screening System

## Overview

AI Candidate Screening System is a Retrieval-Augmented Generation (RAG) based interview platform that automatically generates interview questions based on:

* Candidate Resume
* Selected Job Role
* Role-Specific Knowledge Base

The system evaluates candidate answers, stores interview records, generates reports, and provides hiring recommendations.

---

## Features

### Resume Processing

* Upload Resume (PDF)
* Resume Parsing
* Skill Extraction using Gemini AI

### AI Interview

* Dynamic Question Generation
* Role-Based Questions
* RAG-Powered Context Retrieval
* Session Management

### Answer Evaluation

* AI-Based Scoring
* Feedback Generation
* Interview Analytics

### Reporting

* Performance Summary
* Hiring Recommendation
* Interview History
* Score Visualization

---

## Technology Stack

### Frontend

* React.js
* React Router
* Axios
* Recharts

### Backend

* FastAPI
* SQLAlchemy
* Gemini API
* LangChain

### Database

* SQLite

### RAG Components

* ChromaDB
* HuggingFace Embeddings
* LangChain Retriever

---

## System Architecture

Candidate Resume
↓
Resume Parser
↓
Skill Extraction
↓
Role Selection
↓
RAG Retrieval
↓
Question Generation
↓
Interview Session
↓
Answer Evaluation
↓
Database Storage
↓
Final Report & Analytics

---

## Setup Instructions

### Clone Repository

git clone <repository-url>

cd candidate-screening-system

---

### Backend Setup

cd backend

pip install -r requirements.txt

Create .env file

GEMINI_API_KEY=YOUR_API_KEY

Run Backend

uvicorn app.main:app --reload

Backend runs at:

http://127.0.0.1:8000

---

### Frontend Setup

cd frontend

npm install

npm run dev

Frontend runs at:

http://localhost:5173

---

## Project Workflow

1. Upload Resume
2. Extract Skills
3. Select Role
4. Start Interview Session
5. Generate Questions using RAG
6. Submit Answers
7. AI Evaluation
8. Generate Final Report
9. View Interview History

---

## Key Design Decisions

### Why FastAPI?

FastAPI provides high performance, automatic API documentation, and clean backend architecture.

### Why React?

React enables responsive UI development and smooth interview interactions.

### Why ChromaDB?

ChromaDB provides lightweight vector storage suitable for Retrieval-Augmented Generation.

### Why Gemini API?

Gemini is used for:

* Skill Extraction
* Question Generation
* Answer Evaluation
* Report Generation

### Why SQLite?

SQLite is simple, lightweight, and sufficient for interview session persistence.

---

## Future Improvements

* Adaptive Interview Difficulty
* Advanced Resume Analysis
* Multi-Role Knowledge Bases
* Improved Candidate Scoring
* Authentication System

---

## Author

Harsh Godhani
