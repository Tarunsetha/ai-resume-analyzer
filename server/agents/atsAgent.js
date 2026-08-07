const { model } = require("../config/gemini");
const { SystemMessage, HumanMessage } = require("@langchain/core/messages");

const atsAgent = async (state) => {
  const prompt = `Analyze this candidate data for ATS compliance. Return strictly valid JSON:
{
  "atsScore": 85,
  "missingKeywords": ["Docker", "CI/CD"],
  "strengths": ["Strong engineering stack"],
  "weaknesses": ["Lack of cloud infrastructure mentions"],
  "improvementSuggestions": ["Add AWS metrics"]
}
Parsed Resume: ${JSON.stringify(state.parsedData)}`;

  const response = await model.invoke([new SystemMessage("Return pure JSON."), new HumanMessage(prompt)]);
  let atsResult = {};
  try {
    atsResult = JSON.parse(response.content.replace(/```json|```/g, "").trim());
  } catch (err) {
    atsResult = { atsScore: 75, missingKeywords: [], strengths: [], weaknesses: [], improvementSuggestions: [] };
  }
  return { ...state, atsAnalysis: atsResult };
};

module.exports = atsAgent;
