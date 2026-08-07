const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");

const extractTextFromFile = async (buffer, mimeType) => {
  if (mimeType === "application/pdf") {
    const parsed = await pdfParse(buffer);
    return parsed.text;
  } else if (mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  }
  throw new Error("Unsupported MIME type.");
};

module.exports = { extractTextFromFile };
