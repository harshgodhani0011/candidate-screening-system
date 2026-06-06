from google import genai
from dotenv import load_dotenv
import os

load_dotenv()

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)


def generate_final_report(interview_data):

    prompt = f"""
    You are a senior technical hiring manager.

    Analyze the interview results.

    {interview_data}

    Return:

    Strengths:
    - point 1
    - point 2

    Weaknesses:
    - point 1
    - point 2

    Recommendation:
    Hire / Maybe Hire / Reject

    Give concise professional output.
    """

    response = client.models.generate_content(
        model="gemini-3.1-flash-lite-preview",
        contents=prompt
    )

    return response.text