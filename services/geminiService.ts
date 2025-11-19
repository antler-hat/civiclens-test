import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AgendaItem } from "../types";

// Ensure API Key is available
const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

// Helper to parse JSON safely from markdown code blocks if necessary
const cleanJsonString = (str: string) => {
  return str.replace(/```json\n|\n```/g, '').trim();
};

export const analyzeAgendaText = async (text: string): Promise<AgendaItem[]> => {
  if (!text) return [];

  const prompt = `
    You are a civic engagement expert. Analyze the following raw text from a City Council meeting agenda.
    Extract the top 3-5 most important items that citizens should care about.
    Focus on items with financial impact, zoning changes, or public safety.
    
    For each item, provide:
    1. A clear, simple title.
    2. A neutral summary of what is being proposed (max 2 sentences).
    3. The category (Zoning, Budget, Public Safety, Infrastructure, Other).
    4. Impact level (High, Medium, Low).
    5. 2-3 Pros (arguments for).
    6. 2-3 Cons (arguments against).

    Return the data as a JSON array matching the schema provided.
  `;

  // Define Schema for structured output
  const responseSchema: Schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        id: { type: Type.STRING },
        title: { type: Type.STRING },
        description: { type: Type.STRING },
        category: { type: Type.STRING, enum: ['Zoning', 'Budget', 'Public Safety', 'Infrastructure', 'Other'] },
        impactLevel: { type: Type.STRING, enum: ['High', 'Medium', 'Low'] },
        summary: { type: Type.STRING },
        pros: { type: Type.ARRAY, items: { type: Type.STRING } },
        cons: { type: Type.ARRAY, items: { type: Type.STRING } }
      },
      required: ['id', 'title', 'description', 'category', 'impactLevel', 'summary', 'pros', 'cons']
    }
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `${prompt}\n\nRAW TEXT:\n${text}`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
      }
    });

    const resultText = response.text;
    if (!resultText) return [];

    return JSON.parse(resultText) as AgendaItem[];
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return [];
  }
};

export const askGeminiContext = async (
  question: string, 
  context: string, 
  history: { role: 'user' | 'model'; text: string }[]
): Promise<string> => {
  
  const chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    history: [
      {
        role: 'user',
        parts: [{ text: `You are a helpful civic assistant. Answer questions based strictly on the provided meeting agenda context. Context: ${context}` }],
      },
      {
        role: 'model',
        parts: [{ text: "Understood. I will answer questions based on the agenda provided." }],
      },
      ...history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    ]
  });

  try {
    const result = await chat.sendMessage({ message: question });
    return result.text || "I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "Sorry, I'm having trouble connecting to the AI service right now.";
  }
};

export const generateDraftEmail = async (item: AgendaItem, stance: 'Support' | 'Oppose'): Promise<string> => {
  const prompt = `
    Write a polite, short (under 150 words) email to the City Council.
    Topic: ${item.title}
    Summary of Issue: ${item.summary}
    My Stance: ${stance}
    
    The email should be formal but passionate. Leave placeholders for [My Name] and [My District].
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Could not generate draft.";
  } catch (error) {
    return "Error generating draft.";
  }
};
