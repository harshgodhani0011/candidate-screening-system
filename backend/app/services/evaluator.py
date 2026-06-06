import json

from app.services.question_generator import client


def generate_summary(interview_data):

    prompt = f"""
    You are a senior technical interviewer.

    Analyze the interview below.

    Interview:
    {interview_data}

    Return ONLY valid JSON in this format:

    {{
      "technical_knowledge": "",
      "communication_skills": "",
      "strengths": [],
      "areas_for_improvement": [],
      "overall_performance": "",
      "rating": ""
    }}

    Return only JSON.
    """

    try:

        response = client.models.generate_content(
            model="gemini-3.1-flash-lite-preview",
            contents=prompt
        )

        text = response.text.strip()

        text = text.replace("```json", "")
        text = text.replace("```", "")
        text = text.strip()

        return json.loads(text)

    except Exception as e:

        print("SUMMARY ERROR:", e)

        return {
            "technical_knowledge": "Unavailable",
            "communication_skills": "Unavailable",
            "strengths": [],
            "areas_for_improvement": [],
            "overall_performance": "Summary generation failed",
            "rating": "N/A"
        }