const express = require("express");
const multer = require("multer");
const pdfParse = require("pdf-parse");
const mongoose = require("mongoose");
const Resume = require("../models/Resume"); 

const router = express.Router();

// Configure Multer to store the uploaded file in memory temporarily 
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// POST route to handle resume upload
router.post("/upload", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    // Extract text from the PDF
    const pdfData = await pdfParse(req.file.buffer);
    const extractedText = pdfData.text;

    // Create a mock User ID (Since your schema requires a user, we fake one for now)
    const mockUserId = new mongoose.Types.ObjectId();

    // Create and save the new Resume document
    const newResume = new Resume({
      user: mockUserId,
      fileName: req.file.originalname,
      fileType: req.file.mimetype,
      rawText: extractedText
      // parsedData is left empty for now; the AI will fill it later!
    });

    await newResume.save();

    // Send a success response back
    res.status(200).json({
      message: "Resume successfully uploaded and saved to database!",
      resumeId: newResume._id,
      textPreview: extractedText.substring(0, 200) + "..." 
    });

  } catch (error) {
    console.error("Error processing resume:", error);
    res.status(500).json({ error: "Server error during file processing" });
  }
});

module.exports = router;