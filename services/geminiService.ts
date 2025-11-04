// services/geminiService.ts
import { GoogleGenerativeAI } from "@google/generative-ai";

// ---- Initialize Gemini via OpenRouter ----
const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
// ---- Create a reusable model instance ----
export const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash", // or gemini-1.5-pro for bigger context
});

// ---- Define the response type ----
export interface ParkingInfo {
  canParkNow: boolean;
  decisionSummary: string;
  parkingDurationMinutes: number;
  timeBreakdown: string;
  notesAndExceptions: string[];
  spanishSummary: string;
}

// ---- Main function that analyzes a parking sign image ----
export async function interpretSign(image: { data: string; mimeType: string }): Promise<ParkingInfo> {
  if (!image) throw new Error("Image must be provided.");

  const now = new Date().toLocaleString();

  const prompt = `
You are ParkEase, a friendly AI assistant that helps drivers interpret confusing parking signs.
- Always respond ONLY in JSON.
- Never include markdown or commentary.
- Include both English and Spanish summaries.

Current time: ${now}.
Please analyze the parking sign(s) in this image and return JSON with the following keys:
{
  "canParkNow": boolean,
  "decisionSummary": string,
  "parkingDurationMinutes": number,
  "timeBreakdown": string,
  "notesAndExceptions": string[],
  "spanishSummary": string
}
`;

  try {
    const result = await model.generateContent([
      { inlineData: { data: image.data, mimeType: image.mimeType } },
      { text: prompt },
    ]);

    const text = result.response.text();
    return JSON.parse(text) as ParkingInfo;
  } catch (err) {
    console.error("❌ Error calling Gemini via OpenRouter:", err);
    throw new Error("Failed to analyze the sign. Check console for details.");
  }
}

// ---- Quick connectivity test ----
export async function testGemini() {
  try {
    const result = await model.generateContent("Hello Gemini! Are you working?");
    console.log("✅ Gemini Response:", result.response.text());
  } catch (err) {
    console.error("❌ Gemini Test Failed:", err);
  }
}
