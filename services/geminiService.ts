
import { GoogleGenAI, Type } from "@google/genai";
import { SurveyData, Nominee } from "../types";

export const generateAwardSummary = async (data: SurveyData, nominee: Nominee): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Como um especialista em RH e cultura organizacional, escreva um pequeno parágrafo elogioso (em português de Portugal) para a promotora ${nominee.name} que está a ser nomeada para "Promotora do Ano 2025".
    
    Dados da avaliação:
    - Profissionalismo: ${data.professionalism}/5
    - Dedicação: ${data.dedication}/5
    - Desempenho: ${data.performance}/5
    - Impacto Positivo: ${data.impact}/5
    - Comentários Adicionais: "${data.comments}"
    
    O tom deve ser profissional, inspirador e reconhecer o mérito. O texto deve resumir por que ela é uma excelente candidata.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });

    return response.text || "Obrigado pela sua participação e reconhecimento.";
  } catch (error) {
    console.error("Error generating summary:", error);
    return "O seu voto foi registado com sucesso. Obrigado por valorizar o talento da nossa equipa.";
  }
};
