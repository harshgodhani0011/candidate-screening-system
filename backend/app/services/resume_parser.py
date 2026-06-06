import pdfplumber
from app.services.question_generator import client


def extract_resume_text(pdf_path):

    text = ""

    with pdfplumber.open(pdf_path) as pdf:

        for page in pdf.pages:

            page_text = page.extract_text()

            if page_text:
                text += page_text + "\n"

    return text


def extract_skills(text):

    prompt = f"""
You are an expert HR recruiter.

Extract the professional skills from this resume.

Resume:
{text[:8000]}

Rules:
- Return only comma separated skills.
- No numbering.
- No explanations.
- Maximum 20 skills.
"""

    try:

        response = client.models.generate_content(
            model="gemini-3.1-flash-lite-preview",
            contents=prompt
        )

        skills_text = response.text.strip()

        skills = [
            skill.strip()
            for skill in skills_text.split(",")
            if skill.strip()
        ]

        return skills

    except Exception as e:

        print("SKILL EXTRACTION ERROR:", e)

        return []

