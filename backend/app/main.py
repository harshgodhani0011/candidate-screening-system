from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.resume import router as resume_router
from app.database.database import engine, ensure_schema
from app.database.models import Base
from app.api.session import router as session_router
from app.api.interview import router as interview_router


Base.metadata.create_all(bind=engine)
ensure_schema(engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(resume_router)
app.include_router(session_router)
app.include_router(interview_router)

@app.get("/")
def home():
    return {"message": "API Running"}
