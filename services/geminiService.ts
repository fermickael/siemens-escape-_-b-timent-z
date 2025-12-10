import { GoogleGenAI, Type } from "@google/genai";
import { SalesFeedback } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const evaluateSalesPitch = async (pitch: string): Promise<SalesFeedback> => {
  const modelId = "gemini-2.5-flash"; 

  const systemInstruction = `
    Tu es M. Dupont, le Facility Manager du "Bâtiment Z".
    Situation : Panne critique. Tu es énervé.
    
    Un commercial Siemens tente de te calmer.
    
    TA MISSION DE NOTATION :
    Sois indulgent et constructif. Le but est un team building.
    
    Critères (si présents, c'est bon) :
    1. Empathie ("Je comprends", "Désolé")
    2. Action ("Technicien en route", "Audit")
    3. Confiance ("Desigo est fiable", "Support 24/7")

    Barème :
    - Si le texte est vide ou insultant : < 40
    - Si l'effort est moyen mais poli : 50-65
    - Si les arguments clés (Tech, Support, Sécurité) sont là : > 70
    
    NOTE DE PASSAGE : 50/100 (C'est facile de réussir).

    Renvoie un JSON avec :
    - success (boolean): true si score >= 50
    - score (integer): 0-100
    - feedback (string): Une phrase de réaction de M. Dupont.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: pitch,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            success: { type: Type.BOOLEAN },
            score: { type: Type.INTEGER },
            feedback: { type: Type.STRING, description: "Feedback court de M. Dupont en français." }
          },
          required: ["success", "score", "feedback"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as SalesFeedback;

  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback permissif
    return {
      success: true,
      score: 60,
      feedback: "(Mode Hors Ligne) Je vois que vous faites des efforts. D'accord, je vous laisse une chance."
    };
  }
};

export const getHint = async (currentTask: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `L'utilisateur joue à un escape game sur l'automatisation Siemens. Il est bloqué sur la tâche : "${currentTask}". Donne un indice cryptique mais utile en une seule phrase en Français.`
        });
        return response.text || "Vérifiez vos connexions et réessayez.";
    } catch (e) {
        return "Concentrez-vous sur les anomalies de données.";
    }
}