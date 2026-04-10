import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(req: Request) {
  try {
    const { subject, level, count } = await req.json();

    const prompt = `Generate a JSON array of ${count} multiple-choice questions for the subject: ${subject}.
Difficulty Level: ${level}.
Format: [{ "id": 1, "question": "...", "options": ["...", "...", "...", "..."], "answer": "..." }]
Strict rules:
1. Return ONLY the raw JSON array. No conversational text. Do not wrap with codeblocks (\`\`\`json). Just the raw json object/array.
2. The "answer" MUST EXACTLY match one of the string values present in the "options" array. Do not answer with just the letter (A/B/C/D).`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const outputText = response.text || "";
    
    // Attempt to parse JSON safely if it contains ```json
    let parsedQuestions = [];
    try {
      let cleanedText = outputText.trim();
      if (cleanedText.startsWith('```json')) {
        cleanedText = cleanedText.replace(/^```json/, '').replace(/```$/, '').trim();
      } else if (cleanedText.startsWith('```')) {
        cleanedText = cleanedText.replace(/^```/, '').replace(/```$/, '').trim();
      }
      parsedQuestions = JSON.parse(cleanedText);
    } catch (e) {
      console.error("Failed to parse Gemini output", outputText, e);
      return NextResponse.json({ error: "Failed to parse questions" }, { status: 500 });
    }

    return NextResponse.json({ questions: parsedQuestions });
  } catch (error) {
    console.error("Gemini API error", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
