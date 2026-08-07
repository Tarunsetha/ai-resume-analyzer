const { model } = require("../config/gemini");
const { SystemMessage, HumanMessage } = require("@langchain/core/messages");

const careerCoachAgent = async (state) => {
  const prompt = `Formulate career coaching strategy. Return strictly valid JSON:
{
  "bestJobRoles": ["Full Stack Engineer"],
  "salaryEstimate": "$100,000 - $130,000 USD",
  "learningRoadmap": [{"step": 1, "topic": "System Design", "resources": "DDIA Book"}],
  "recommendedCertifications": ["AWS Developer"],
  "interviewTips": ["Prepare STAR stories"]
}
Candidate Data: ${JSON.stringify(state.parsedData)}`;

  const response = await model.invoke([new SystemMessage("Return pure JSON."), new HumanMessage(prompt)]);
  let coachResult = {};
  try {
    coachResult = JSON.parse(response.content.replace(/```json|```/g, "").trim());
  } catch (err) {
    coachResult = { bestJobRoles: [], salaryEstimate: "Competitive", learningRoadmap: [], recommendedCertifications: [], interviewTips: [] };
  }
  return { ...state, careerCoach: coachResult };
};

module.exports = careerCoachAgent;
