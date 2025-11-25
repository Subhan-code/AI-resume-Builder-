import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const modelId = "gemini-2.5-flash";

export const improveText = async (text: string, type: 'bullet' | 'summary' | 'grammar'): Promise<string> => {
  if (!text || text.trim().length === 0) return "";

  let systemInstruction = "You are an expert resume writer and career coach. Your goal is to improve resume content to be ATS-friendly, impactful, and professional.";
  let prompt = "";

  switch (type) {
    case 'bullet':
      systemInstruction += " Focus on using the STAR method (Situation, Task, Action, Result). Use strong action verbs. Keep it concise but detailed.";
      prompt = `Rewrite the following resume bullet point to be more impactful, quantifiable, and professional. Return ONLY the rewritten text, no explanations.\n\nOriginal: "${text}"`;
      break;
    case 'grammar':
      prompt = `Correct the grammar and spelling of the following text while maintaining a professional tone. Return ONLY the corrected text.\n\nOriginal: "${text}"`;
      break;
    case 'summary':
      prompt = `Summarize the following text into a concise, single-sentence professional summary suitable for a resume header. Return ONLY the summary.\n\nOriginal: "${text}"`;
      break;
  }

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text?.trim() || text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback to original text if API fails
    return text;
  }
};

export const suggestSkills = async (jobTitle: string): Promise<string[]> => {
    const prompt = `List 10 comma-separated technical skills and tools relevant for a ${jobTitle} role. Return ONLY the comma-separated list.`;
    
    try {
        const response = await ai.models.generateContent({
            model: modelId,
            contents: prompt
        });
        const text = response.text || "";
        return text.split(',').map(s => s.trim());
    } catch (e) {
        console.error(e);
        return [];
    }
}