// Eliminado: import { GoogleGenAI, Type } from "@google/genai";
// Eliminado: const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const processDictation = async (text: string, mode: number): Promise<string> => {
  // Modo 1: Dictar (Transcripción directa)
  // Como se ha solicitado, se elimina toda la lógica de Gemini y solo se devuelve el texto original.
  if (mode === 1) {
    return text;
  }

  // Cualquier otro modo (DictaProAI, Mi Lista, Resumen) se ha eliminado funcionalmente.
  // Devolvemos el texto original si se intenta usar un modo que ya no existe para evitar errores.
  return text;
};