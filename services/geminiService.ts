import { GoogleGenAI } from "@google/genai";
import { Car } from "../types";

// Initialize Gemini
// Note: In a real environment, never expose API keys on the client.
// This requires a proxy server for production. For this demo, we assume process.env.API_KEY is available.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateCarDescription = async (carPartial: Partial<Car>): Promise<string> => {
  if (!process.env.API_KEY) {
    console.warn("No API Key provided for Gemini.");
    return "Experience the pinnacle of automotive engineering.";
  }

  try {
    const prompt = `
      Write a luxurious, compelling, and short marketing description (max 2 sentences) for a high-end car with these specs:
      Make: ${carPartial.make}
      Model: ${carPartial.model}
      Year: ${carPartial.year}
      Engine: ${carPartial.engine}
      Power: ${carPartial.power}
      
      Tone: Sophisticated, exclusive, expensive.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error generating description:", error);
    return "A masterpiece of engineering and design, waiting for the discerning driver.";
  }
};
