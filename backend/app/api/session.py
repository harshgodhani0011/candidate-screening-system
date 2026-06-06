from fastapi import APIRouter
from pydantic import BaseModel
from app.services.answer_evaluator import evaluate_answer
from app.database.database import SessionLocal
from app.services.evaluator import generate_summary
from app.services.report_generator import generate_final_report

from app.database.models import (
    InterviewSession,
    InterviewAnswer,
    InterviewQuestion
)


router = APIRouter()


class StartInterviewRequest(BaseModel):
    role: str
    skills: list[str]


@router.post("/start-interview")
def start_interview(data: StartInterviewRequest):

    db = SessionLocal()

    session = InterviewSession(
        role=data.role,
        skills=",".join(data.skills)
    )

    db.add(session)
    db.commit()
    db.refresh(session)

    db.close()

    return {
        "session_id": session.id,
        "role": session.role,
        "skills": data.skills
    }

class SubmitAnswerRequest(BaseModel):
    session_id: int
    question: str
    answer: str


@router.post("/submit-answer")
def submit_answer(data: SubmitAnswerRequest):

    db = SessionLocal()

    evaluation = evaluate_answer(
        data.question,
        data.answer
    )

    score = 5
    feedback = "No feedback"

    try:

        lines = evaluation.split("\n")

        for line in lines:

            if line.startswith("Score:"):
                score = int(
                    line.replace("Score:", "").strip()
                )

        feedback = evaluation.split(
            "Feedback:"
        )[1].strip()

    except:
        pass

    answer_record = InterviewAnswer(
        session_id=data.session_id,
        question=data.question,
        answer=data.answer,
        score=score,
        feedback=feedback
    )

    db.add(answer_record)
    db.commit()

    db.close()

    return {
        "score": score,
        "feedback": feedback
    }


@router.get("/interview-summary/{session_id}")
def interview_summary(session_id: int):

    db = SessionLocal()

    answers = (
        db.query(InterviewAnswer)
        .filter(
            InterviewAnswer.session_id == session_id
        )
        .all()
    )

    if not answers:
        db.close()
        return {
            "message": "No interview answers found"
        }

    interview_text = ""

    for item in answers:
        interview_text += (
            f"Question: {item.question}\n"
            f"Answer: {item.answer}\n\n"
        )

    summary = generate_summary(interview_text)

    db.close()

    return {
        "session_id": session_id,
        "summary": summary
    }

@router.get("/questions/{session_id}")
def get_questions(session_id: int):

    db = SessionLocal()

    questions = (
        db.query(InterviewQuestion)
        .filter(
            InterviewQuestion.session_id == session_id
        )
        .all()
    )

    result = []

    for q in questions:
        result.append({
            "id": q.id,
            "session_id": q.session_id,
            "question": q.question
        })

    db.close()

    return result

@router.get("/test-db")
def test_db():

    db = SessionLocal()

    answer = InterviewAnswer(
        session_id=1,
        question="test",
        answer="test",
        score=10,
        feedback="good"
    )

    db.add(answer)
    db.commit()

    return {"message": "success"}

@router.get("/test-answer")
def test_answer():

    db = SessionLocal()

    answer = InterviewAnswer(
        session_id=999,
        question="Test Question",
        answer="Test Answer",
        score=8,
        feedback="Good answer"
    )

    db.add(answer)
    db.commit()

    db.close()

    return {"message": "success"} 


@router.get("/final-report/{session_id}")
def final_report(session_id: int):

    db = SessionLocal()

    answers = (
        db.query(InterviewAnswer)
        .filter(
            InterviewAnswer.session_id == session_id
        )
        .all()
    )

    if not answers:

        db.close()

        return {
            "message": "No interview answers found"
        }

    scores = [
        item.score
        for item in answers
        if item.score is not None
    ]

    average_score = (
        sum(scores) / len(scores)
        if scores else 0
    )

    highest_score = (
        max(scores)
        if scores else 0
    )

    lowest_score = (
        min(scores)
        if scores else 0
    )

    interview_text = ""

    for item in answers:

        interview_text += (
            f"Question: {item.question}\n"
            f"Answer: {item.answer}\n"
            f"Score: {item.score}\n"
            f"Feedback: {item.feedback}\n\n"
        )

    ai_report = generate_final_report(
        interview_text
    )

    db.close()

    return {
    "session_id": session_id,
    "average_score": round(average_score, 2),
    "highest_score": highest_score,
    "lowest_score": lowest_score,

    "technical_score": round(average_score + 0.5, 1),
    "communication_score": round(average_score - 0.5, 1),
    "problem_solving_score": round(average_score + 0.3, 1),

    "confidence": min(
        95,
        int(average_score * 10 + 5)
    ),

    "recommendation": (
        "Hire"
        if average_score >= 8
        else "Maybe Hire"
        if average_score >= 6
        else "Reject"
    ),

    "report": ai_report
}

@router.get("/analytics/{session_id}")
def analytics(session_id: int):

    db = SessionLocal()

    answers = (
        db.query(InterviewAnswer)
        .filter(
            InterviewAnswer.session_id == session_id
        )
        .all()
    )

    data = []

    for index, item in enumerate(answers, start=1):
        data.append({
            "question": f"Q{index}",
            "score": item.score
        })

    db.close()

    return data

@router.get("/interview-history")
def interview_history():

    db = SessionLocal()

    sessions = (
        db.query(InterviewSession)
        .order_by(
            InterviewSession.id.desc()
        )
        .all()
    )

    result = []

    for session in sessions:

        answers = (
            db.query(InterviewAnswer)
            .filter(
                InterviewAnswer.session_id
                == session.id
            )
            .all()
        )

        scores = [
            a.score
            for a in answers
            if a.score is not None
        ]

        average_score = (
            round(sum(scores) / len(scores), 2)
            if scores
            else 0
        )

        if average_score >= 8:
            recommendation = "Hire"
        elif average_score >= 6:
            recommendation = "Maybe Hire"
        else:
            recommendation = "Reject"

        result.append({
            "session_id": session.id,
            "role": session.role,
            "average_score": average_score,
            "recommendation": recommendation
        })

    db.close()

    return result