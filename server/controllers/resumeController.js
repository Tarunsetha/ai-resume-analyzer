const Resume = require("../models/Resume");
const Analysis = require("../models/Analysis");
const { extractTextFromFile } = require("../services/extractorService");
const { runResumePipeline } = require("../agents/workflowGraph");
const chromaStore = require("../vectorstore/chromaStore");

exports.uploadResume = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: "No file uploaded" });

    const rawText = await extractTextFromFile(req.file.buffer, req.file.mimetype);
    const { jobDescription = "" } = req.body;

    const pipelineResult = await runResumePipeline(rawText, jobDescription);

    const resume = await Resume.create({
      user: req.user._id,
      fileName: req.file.originalname,
      fileType: req.file.mimetype,
      rawText,
      parsedData: pipelineResult.parsedData
    });

    const analysis = await Analysis.create({
      user: req.user._id,
      resume: resume._id,
      atsScore: pipelineResult.atsAnalysis.atsScore,
      missingKeywords: pipelineResult.atsAnalysis.missingKeywords,
      strengths: pipelineResult.atsAnalysis.strengths,
      weaknesses: pipelineResult.atsAnalysis.weaknesses,
      improvementSuggestions: pipelineResult.atsAnalysis.improvementSuggestions,
      jobMatch: pipelineResult.jobMatch,
      careerCoach: pipelineResult.careerCoach
    });

    await chromaStore.addResumeVector(resume._id, rawText, req.user._id);

    res.status(201).json({ success: true, data: { resumeId: resume._id, analysisId: analysis._id, ...pipelineResult } });
  } catch (error) {
    next(error);
  }
};
