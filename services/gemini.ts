
import { GoogleGenAI, Type } from "@google/genai";

// Use process.env.API_KEY directly for initialization as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getSmartSuggestions = async (query: string) => {
  if (!query || query.length < 3) return [];
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Suggest 3 relevant AI service sub-niches or specific technologies related to the user search: "${query}". Return as a simple JSON array of strings.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });

    // Directly access .text property from the response object
    const suggestions = JSON.parse(response.text || "[]");
    return suggestions;
  } catch (error) {
    console.error("Gemini suggestion error:", error);
    return [];
  }
};

export const getAIAssistantAdvice = async (industry: string, need: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `The user is looking for an AI service provider in the "${industry}" industry for "${need}". Briefly explain what kind of expertise they should prioritize and 2 key questions they should ask potential vendors. Keep it concise (under 80 words).`,
    });
    // Directly access .text property from the response object
    return response.text;
  } catch (error) {
    return "Expert advice currently unavailable.";
  }
};
