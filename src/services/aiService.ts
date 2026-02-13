import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

export const getCoinInsight = async (coinName: string, price: number, change: number) => {
  try {
    // O intentamos con 'gemini-pro' si hay restricciones regionales
    const model = genAI.getGenerativeModel({ 
      model: "gemini-3-flash-preview", // Asegúrate de que no haya espacios extras
    })

    const prompt = `Analiza la criptomoneda ${coinName}. Precio: $${price}, Cambio 24h: ${change}%. 
    Dame un diagnóstico técnico de seguridad y sentimiento de mercado en 2 párrafos cortos. 
    Responde en español con tono de experto en ciberseguridad.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
    
  } catch (error: any) {
    console.error("Gemini API Error detallado:", error);
    
    // Si sigue dando 404, el modelo podría llamarse diferente en tu región
    // Intentemos un fallback automático (Plan B)
    if (error.message.includes('404')) {
       return "Error 404: El modelo Gemini 1.5 Flash no está disponible en esta región o la ruta cambió. Intenta actualizando @google/generative-ai.";
    }
    throw error;
  }
};