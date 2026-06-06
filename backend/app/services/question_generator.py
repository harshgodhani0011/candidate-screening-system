import os
from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)


def generate_question(
    role,
    skills,
    context,
    previous_questions=None
):

    previous_text = "\n".join(
        previous_questions or []
    )

    prompt = f"""
You are a professional interviewer.

Candidate Role:
{role}

Candidate Skills:
{skills}

Previous Questions:
{previous_text}

Knowledge Context:
{context}

Generate ONE realistic interview question
for the candidate role.

The question should be the type that
a hiring manager would actually ask.

Use the role and skills provided.

Avoid generic questions.

Avoid technology questions unless the role
belongs to technology.

Rules:

1. Question MUST be directly related to the candidate role.

2. Question MUST test a professional skill
required for that role.

3. Never ask software, AI, machine learning,
data science, programming, or technical
computer questions unless the role itself
belongs to technology.

4. If role is education related,
ask about:
- classroom management
- lesson planning
- child development
- student engagement
- communication

5. If role is healthcare related,
ask about:
- patient care
- safety
- diagnosis
- communication

6. If role is business related,
ask about:
- leadership
- operations
- communication
- decision making

7. Do not repeat previous questions.

8. Maximum 20 words.

Return ONLY the question.
"""

    response = client.models.generate_content(
        model="gemini-3.1-flash-lite-preview",
        contents=prompt,
        config=types.GenerateContentConfig(
            temperature=0.9,
            top_p=0.95,
            max_output_tokens=60
        )
    )

    return response.text.strip()