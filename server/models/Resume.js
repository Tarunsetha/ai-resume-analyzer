const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  fileName: { type: String, required: true },
  fileType: { type: String, required: true },
  rawText: { type: String, required: true },
  parsedData: {
    name: { type: String, default: "" },
    email: { type: String, default: "" },
    phone: { type: String, default: "" },
    skills: [{ type: String }],
    projects: [{ title: String, description: String, techStack: [String] }],
    experience: [{ company: String, role: String, duration: String, details: String }],
    education: [{ institution: String, degree: String, year: String }],
    certifications: [{ type: String }]
  }
}, { timestamps: true });

module.exports = mongoose.model("Resume", resumeSchema);