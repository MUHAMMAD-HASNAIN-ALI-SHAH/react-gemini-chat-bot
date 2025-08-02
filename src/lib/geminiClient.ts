import { GoogleGenAI } from "@google/genai";

interface GenerateResponseParams {
  prompt: string;
  GEMINI_API_KEY: string;
  messages: { role: string; text: string }[];
}

async function generateResponse({
  prompt,
  GEMINI_API_KEY,
  messages = [],
}: GenerateResponseParams) {
  const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY! });
  const content = messages.map((msg) => ({
    role: msg.role,
    text: msg.text,
  }));
  content.push({ role: "user", text: prompt });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: content,
    });
    return response;
  } catch (error) {
    console.error("Error generating response:", error);
    throw new Error("Failed to generate response from Gemini AI");
  }
}

export default generateResponse;
