const { ChromaClient } = require("chromadb");
const { embeddings } = require("../config/gemini");
const logger = require("../utils/logger");

class VectorStoreManager {
  constructor() {
    this.client = new ChromaClient({ path: process.env.CHROMA_URL || "http://localhost:8000" });
    this.collectionName = "resume_embeddings";
  }

  async getCollection() {
    try {
      return await this.client.getOrCreateCollection({ name: this.collectionName });
    } catch (err) {
      logger.error("ChromaDB not available. Skipping vector indexing.", err.message);
      return null;
    }
  }

  async addResumeVector(resumeId, text, userId) {
    try {
      const collection = await this.getCollection();
      if (!collection) return;
      const vector = await embeddings.embedQuery(text);
      await collection.add({
        ids: [`resume_${resumeId}`],
        embeddings: [vector],
        metadatas: [{ userId: userId.toString(), resumeId: resumeId.toString() }],
        documents: [text]
      });
    } catch (error) {
      logger.error(`ChromaDB Add Error: ${error.message}`);
    }
  }
}

module.exports = new VectorStoreManager();
