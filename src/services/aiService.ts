import { GoogleGenAI, Type } from "@google/genai";
import { InterviewRule, Dimension, Question } from "../types";

let aiInstance: GoogleGenAI | null = null;

function getAI() {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error("GEMINI_API_KEY is not defined. Please set it in your environment variables.");
      // We return a dummy or throw a more descriptive error when used
    }
    aiInstance = new GoogleGenAI({ apiKey: apiKey || "MISSING_KEY" });
  }
  return aiInstance;
}

export async function generateInterviewContent(rule: Partial<InterviewRule>): Promise<{ dimensions: Dimension[], questions: Question[] }> {
  const ai = getAI();
  const prompt = `
    Based on the following job information, generate 3-5 interview dimensions and 2-3 questions for each dimension.
    Job Name: ${rule.jobName}
    Job Level: ${rule.jobLevel}
    Job Description: ${rule.jobDescription}
    Job Requirements: ${rule.jobRequirements}

    Return the result in JSON format.
    Dimensions should have a unique ID and a name.
    Questions should have a unique ID, the question text, and an array of dimension IDs they belong to (a question can belong to multiple dimensions).
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          dimensions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                name: { type: Type.STRING },
              },
              required: ["id", "name"],
            },
          },
          questions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                text: { type: Type.STRING },
                dimensionIds: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
              },
              required: ["id", "text", "dimensionIds"],
            },
          },
        },
        required: ["dimensions", "questions"],
      },
    },
  });

  const data = JSON.parse(response.text || "{}");
  
  // Add default follow-up settings
  const questions = (data.questions || []).map((q: any) => ({
    ...q,
    allowFollowUp: true,
    followUpCount: 2,
  }));

  return {
    dimensions: data.dimensions || [],
    questions,
  };
}

export async function regenerateQuestion(dimension: Dimension, existingQuestions: Question[]): Promise<Question> {
  const ai = getAI();
  const prompt = `
    Generate a new interview question for the dimension: "${dimension.name}".
    Avoid these existing questions: ${existingQuestions.map(q => q.text).join(", ")}.
    Return a single question object with id, text, and dimensionIds (containing "${dimension.id}").
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          text: { type: Type.STRING },
          dimensionIds: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
        },
        required: ["id", "text", "dimensionIds"],
      },
    },
  });

  const q = JSON.parse(response.text || "{}");
  return {
    ...q,
    allowFollowUp: true,
    followUpCount: 2,
  };
}

export async function generateScript(jobName: string, type: 'opening' | 'closing'): Promise<string> {
  const ai = getAI();
  const prompt = type === 'opening' 
    ? `Generate a professional and welcoming opening script for an AI interview for the position of "${jobName}". Keep it under 100 words.`
    : `Generate a professional and polite closing script for an AI interview for the position of "${jobName}". Keep it under 100 words.`;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: prompt,
  });

  return response.text || "";
}
