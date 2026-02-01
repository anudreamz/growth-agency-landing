
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY;

export const generateGrowthStrategy = async (storeDetails: string): Promise<any> => {
  if (!API_KEY) {
    throw new Error("API Key is missing. Please ensure process.env.API_KEY is configured.");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze this e-commerce brand and provide a growth strategy: ${storeDetails}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          headline: { type: Type.STRING, description: "A catchy growth headline" },
          strategy: { type: Type.STRING, description: "Detailed growth roadmap" },
          recommendedBudget: { type: Type.STRING, description: "Monthly recommended ad spend" },
          expectedRoas: { type: Type.STRING, description: "Estimated Return on Ad Spend" }
        },
        required: ["headline", "strategy", "recommendedBudget", "expectedRoas"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  return JSON.parse(text);
};
