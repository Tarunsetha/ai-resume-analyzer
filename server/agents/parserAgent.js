const { model } = require("../config/gemini");
const { SystemMessage, HumanMessage } = require("@langchain/core/messages");

const parserAgent = async (state) => {
  const prompt = `Extract structured information from this resume plain text strictly as valid JSON:
{
  "name": "", "email": "", "phone": "", "skills": [],
  "projects": [{"title": "", "description": "", "techStack": []}],
  "experience": [{"company": "", "role": "", "duration": "", "details": ""}],
  "education": [{"institution": "", "degree": "", "year": ""}],
  "certifications": []
}
Resume Text: ${state.rawText}`;

  const response = await model.invoke([new SystemMessage("Return pure JSON with no markdown formatting."), new HumanMessage(prompt)]);
  let parsed = {};
  try {
    parsed = JSON.parse(response.content.replace(/```json|```/g, "").trim());
  } catch (err) {
    parsed = { name: "Candidate", skills: [] };
  }
  return { ...state, parsedData: parsed };
};

module.exports = parserAgent;
