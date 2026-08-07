const { model } = require("../config/gemini");
const { SystemMessage, HumanMessage } = require("@langchain/core/messages");

const jobMatcherAgent = async (state) => {
  if (!state.jobDescription) {
    return { ...state, jobMatch: { jobTitle: "General Alignment", matchPercentage: 75, missingSkills: [], keywordAnalysis: "No job description provided." } };
  }

  const prompt = `Compare candidate resume against target Job Description. Return strictly valid JSON:
{
  "jobTitle": "Role Title",
  "matchPercentage": 80,
  "missingSkills": ["GraphQL"],
  "keywordAnalysis": "Good match overall."
}
Job Description: ${state.jobDescription}
Candidate: ${JSON.stringify(state.parsedData)}`;

  const response = await model.invoke([new SystemMessage("Return pure JSON."), new HumanMessage(prompt)]);
  let matchResult = {};
  try {
    matchResult = JSON.parse(response.content.replace(/```json|```/g, "").trim());
  } catch (err) {
    matchResult = { jobTitle: "Target Position", matchPercentage: 70, missingSkills: [], keywordAnalysis: "" };
  }
  return { ...state, jobMatch: matchResult };
};

module.exports = jobMatcherAgent;
