import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateKnowledgePacket = async (topic: string) => {
  const modelId = "gemini-2.5-flash"; // Fast model for quick downloads

  const prompt = `
    You are an offline knowledge archiver. The user needs to download a comprehensive data packet about the topic: "${topic}".
    
    Create a detailed guide that is useful for offline reading.
    Include:
    1. A catchy, technical title.
    2. A brief executive summary (2 sentences).
    3. A category (e.g., Technology, Survival, History, Science).
    4. The main content in Markdown format. Use headers, bullet points, and code blocks if relevant. The content should be substantial (approx 500-1000 words).
    
    Return the response as a JSON object.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            summary: { type: Type.STRING },
            category: { type: Type.STRING },
            content: { type: Type.STRING },
          },
          required: ["title", "summary", "category", "content"]
        }
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Extraction Failed:", error);
    throw new Error("Connection to the grid interrupted.");
  }
};
