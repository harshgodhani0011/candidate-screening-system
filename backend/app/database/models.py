from sqlalchemy import Column, Integer, String, Text, DateTime
from app.database.database import Base
from datetime import datetime


class InterviewSession(Base):
    __tablename__ = "interview_sessions"

    id = Column(Integer, primary_key=True, index=True)
    role = Column(String)
    skills = Column(Text)

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )


class InterviewAnswer(Base):

    __tablename__ = "interview_answers"

    id = Column(Integer, primary_key=True)

    session_id = Column(Integer)

    question = Column(Text)

    answer = Column(Text)

    score = Column(Integer)

    feedback = Column(Text)


class InterviewQuestion(Base):
    __tablename__ = "interview_questions"

    id = Column(Integer, primary_key=True, index=True)

    session_id = Column(Integer)

    question = Column(Text)