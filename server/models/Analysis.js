const mongoose = require("mongoose");

const analysisSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  resume: { type: mongoose.Schema.Types.ObjectId, ref: "Resume", required: true },
  atsScore: { type: Number, required: true, min: 0, max: 100 },
  missingKeywords: [{ type: String }],
  strengths: [{ type: String }],
  weaknesses: [{ type: String }],
  improvementSuggestions: [{ type: String }],
  jobMatch: {
    jobTitle: { type: String, default: "General Software Engineering" },
    matchPercentage: { type: Number, default: 0 },
    missingSkills: [{ type: String }],
    keywordAnalysis: { type: String, default: "" }
  },
  careerCoach: {
    bestJobRoles: [{ type: String }],
    salaryEstimate: { type: String, default: "" },
    learningRoadmap: [{ step: Number, topic: String, resources: String }],
    recommendedCertifications: [{ type: String }],
    interviewTips: [{ type: String }]
  }
}, { timestamps: true });

module.exports = mongoose.model("Analysis", analysisSchema);
