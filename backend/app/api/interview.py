from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
import traceback

from app.rag.retriever import retrieve_context
from app.services.question_generator import generate_question
from app.services.role_skill_generator import generate_role_skills
from app.database.database import SessionLocal
from app.database.models import InterviewQuestion

router = APIRouter()


class InterviewRequest(BaseModel):
    session_id: int
    role: str
    skills: list[str]


class GenerateQuestionRequest(BaseModel):
    session_id: int
    role: str
    skills: list[str]
    context: Optional[str] = None


@router.post("/generate-question")
def generate_interview_question(data: GenerateQuestionRequest):

    db = SessionLocal()

    try:

        # Get previously asked questions
        previous_questions = (
            db.query(InterviewQuestion)
            .filter(
                InterviewQuestion.session_id == data.session_id
            )
            .all()
        )

        asked_questions = [
            q.question
            for q in previous_questions
        ]

        role_skills = generate_role_skills(
             data.role
        )

        combined_skills = list(
             set(
                  data.skills + role_skills
                  )
            )

        print("ROLE SKILLS:", role_skills)
        print("COMBINED SKILLS:", combined_skills)

        print("\n==============================")
        print("SESSION ID:", data.session_id)
        print("ASKED QUESTIONS:", asked_questions)
        print("==============================\n")

        # Ensure we have knowledge context (retrieve if not provided)
        TECH_ROLES = [
            "software",
            "developer",
            "engineer",
            "data",
            "ai",
            "machine learning",
            "ml",
            "backend",
            "frontend",
            "full stack",
            "devops"
        ]

        role_lower = data.role.lower()

        is_tech_role = any(
            keyword in role_lower
            for keyword in TECH_ROLES
        )

        if is_tech_role:

            TECH_ROLES = [
                "software",
                "developer",
                "engineer",
                "data",
                "machine learning",
                "ai",
                "python",
                "full stack",
                "backend",
                "frontend"
            ]

            is_tech_role = any(
                keyword in data.role.lower()
                for keyword in TECH_ROLES
            )

            if is_tech_role:
                query = (f"{data.role} "+ " ".join(combined_skills))
                context_text = retrieve_context(query)

            else:
                context_text = (
                    f"Professional interview for {data.role}"
                )

        else:
            context_text = f"""
            Candidate role: {data.role}
            Skills: {", ".join(combined_skills)}
            
            Generate professional interview questions
            specific to this role.
            """

        # Generate new question
        question = generate_question(
            role=data.role,
            skills=combined_skills,
            context=context_text,
            previous_questions=asked_questions
        )

        print("\n==============================")
        print("NEW QUESTION:", question)
        print("==============================\n")

        # Save generated question
        question_record = InterviewQuestion(
            session_id=data.session_id,
            question=question
        )

        db.add(question_record)
        db.commit()

        return {
            "question": question
        }

    except Exception as e:

        print("ERROR:", str(e))

        msg = str(e)

        # If external LLM quota is exhausted, return 503 Service Unavailable
        if "RESOURCE_EXHAUSTED" in msg or "Quota exceeded" in msg or "429" in msg:
            raise HTTPException(
                status_code=503,
                detail="External LLM quota exhausted or unavailable. Retry later or check API keys/billing."
            )

        raise HTTPException(
            status_code=500,
            detail=msg
        )

    finally:
        db.close()