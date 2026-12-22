import { ChatGroq } from "@langchain/groq";

const llm = process.env.GROQ_API_KEY ? new ChatGroq({
  apiKey: process.env.GROQ_API_KEY,
  model: "llama-3.3-70b-versatile",
  temperature: 0,
  maxTokens: 2000,
  maxRetries: 2,
}) : {
  async invoke() {
    throw new Error("Configure GROQ_API_KEY to enable AI features.");
  },
};

export default llm;
