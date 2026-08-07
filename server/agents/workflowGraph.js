const { StateGraph, END, START } = require("@langchain/langgraph");
const parserAgent = require("./parserAgent");
const atsAgent = require("./atsAgent");
const jobMatcherAgent = require("./jobMatcherAgent");
const careerCoachAgent = require("./careerCoachAgent");

const graphState = {
  rawText: { value: (x, y) => (y ? y : x), default: () => "" },
  jobDescription: { value: (x, y) => (y ? y : x), default: () => "" },
  parsedData: { value: (x, y) => (y ? y : x), default: () => ({}) },
  atsAnalysis: { value: (x, y) => (y ? y : x), default: () => ({}) },
  jobMatch: { value: (x, y) => (y ? y : x), default: () => ({}) },
  careerCoach: { value: (x, y) => (y ? y : x), default: () => ({}) }
};

const workflow = new StateGraph({ channels: graphState })
  .addNode("parserNode", parserAgent)
  .addNode("atsAnalyzerNode", atsAgent)
  .addNode("jobMatcherNode", jobMatcherAgent)
  .addNode("careerCoachNode", careerCoachAgent)
  .addEdge(START, "parserNode")
  .addEdge("parserNode", "atsAnalyzerNode")
  .addEdge("atsAnalyzerNode", "jobMatcherNode")
  .addEdge("jobMatcherNode", "careerCoachNode")
  .addEdge("careerCoachNode", END);

const compiledGraph = workflow.compile();

const runResumePipeline = async (rawText, jobDescription = "") => {
  return await compiledGraph.invoke({ rawText, jobDescription });
};

module.exports = { runResumePipeline };
