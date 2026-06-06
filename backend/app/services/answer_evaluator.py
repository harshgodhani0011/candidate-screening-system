import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)


def evaluate_answer(question, answer):

    prompt = f"""
    You are a senior technical interviewer.

    Question:
    {question}

    Candidate Answer:
    {answer}

    Evaluate the answer.

    Return ONLY in this format:

    Score: X

    Feedback:
    feedback text

    Score must be between 1 and 10.
    """

    try:

        response = client.models.generate_content(
            model="gemini-3.1-flash-lite-preview",
            contents=prompt
        )

        return response.text

    except Exception as e:

        print("EVALUATION ERROR:", e)

        return """
Score: 5

Feedback:
Unable to evaluate answer.
"""