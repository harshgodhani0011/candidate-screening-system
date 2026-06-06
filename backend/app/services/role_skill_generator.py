from app.services.question_generator import client

def generate_role_skills(role):

   prompt = f"""
   
   You are an HR expert.
   
   Role:
   {role}
   
   Generate the 15 most important skills required for this role.
   
   Rules:
   
   * Return only comma separated skills.
   * No numbering.
   * No explanation.
   * Professional skills only.
   """

   response = client.models.generate_content(
      model="gemini-3.1-flash-lite-preview",
      contents=prompt
    )

   skills_text = response.text.strip()

   return [
      skill.strip()
      for skill in skills_text.split(",")
      if skill.strip()
    ]