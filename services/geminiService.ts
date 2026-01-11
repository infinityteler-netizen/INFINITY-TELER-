
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function performSearch(query: string) {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: query,
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction: "Você é um assistente de pesquisa altamente eficiente. Responda de forma concisa e útil em Português Brasileiro.",
      },
    });

    const answer = response.text || "Desculpe, não consegui encontrar informações para essa busca.";
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    const urls = chunks
      .filter((chunk: any) => chunk.web)
      .map((chunk: any) => ({
        title: chunk.web.title || "Link de Referência",
        uri: chunk.web.uri
      }));

    return { answer, urls };
  } catch (error) {
    console.error("Search error:", error);
    throw error;
  }
}

export async function createChatSession() {
  const ai = getAI();
  return ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: 'Você é um assistente virtual inteligente e amigável chamado Gemini Hub. Você ajuda os usuários com dúvidas, codificação, criatividade e informações gerais. Responda sempre em Português Brasileiro.',
    },
  });
}
