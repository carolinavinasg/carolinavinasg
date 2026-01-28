
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const apiKey = process.env.API_KEY || "";

export const generatePlanAdvice = async (userPrompt: string, currentPlan: string) => {
  if (!apiKey) return "API Key not configured. Please check environment variables.";

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a world-class HR Strategic Consultant. 
      Current Plan Data: ${currentPlan}
      User Question: ${userPrompt}
      Provide actionable, professional advice in Spanish. Focus on leadership, AI in HR, and turnover reduction.`,
    });
    return response.text || "No response generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error connecting to AI assistant.";
  }
};
