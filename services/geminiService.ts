import { GoogleGenAI, Type, Schema, Modality } from "@google/genai";
import { MedicalAnalysis, ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    category: {
      type: Type.STRING,
      enum: [
        'Lab Report',
        'Prescription',
        'Radiology (X-Ray/Scan)',
        'Medication/Pill',
        'Food/Nutrition',
        'Medical Bill',
        'Fitness Chart',
        'General Medical'
      ],
      description: "The type of medical document or object identified in the image."
    },
    summary: {
      type: Type.STRING,
      description: "A concise summary of the content in simple language."
    },
    confidence_score: {
      type: Type.NUMBER,
      description: "A score from 0 to 100 indicating the AI's confidence in the analysis based on image clarity and legibility."
    },
    key_findings: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          finding: { type: Type.STRING },
          is_abnormal: { type: Type.BOOLEAN },
          severity: { type: Type.STRING, enum: ['low', 'medium', 'high'], nullable: true }
        },
        required: ['finding', 'is_abnormal']
      },
      description: "List of key medical data points, values, or observations extracted."
    },
    chart_data: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          label: { type: Type.STRING, description: "Time label (e.g., 'Mon', '10:00', 'Jan') or category." },
          value: { type: Type.NUMBER, description: "Numerical value." },
          unit: { type: Type.STRING, description: "Unit of measurement if available." }
        },
        required: ['label', 'value']
      },
      description: "Extracted data points for charts if the image contains a graph, trend, or fitness stats."
    },
    simplified_explanation: {
      type: Type.STRING,
      description: "An explanation of the findings as if explaining to a non-medical person or 5-year old."
    },
    medical_terms_defined: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          term: { type: Type.STRING },
          definition: { type: Type.STRING }
        },
        required: ['term', 'definition']
      },
      description: "Definitions for complex medical jargon found in the image."
    },
    action_plan: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Concrete next steps for the user based on the analysis."
    },
    diet_fitness_suggestions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Relevant diet or lifestyle advice based on the findings."
    },
    warnings: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Urgent warnings, potential allergens, or contraindications."
    },
    disclaimer: {
      type: Type.STRING,
      description: "A mandatory standard AI disclaimer stating this is not professional medical advice."
    }
  },
  required: [
    'category',
    'summary',
    'confidence_score',
    'key_findings',
    'simplified_explanation',
    'medical_terms_defined',
    'action_plan',
    'warnings',
    'disclaimer'
  ]
};

/**
 * Analyzes the medical images using Gemini 3.0 Pro for maximum accuracy and reasoning capabilities.
 * Accepts an array of base64 data URIs.
 */
export async function analyzeMedicalImage(imageSrcs: string[]): Promise<MedicalAnalysis> {
  // UPGRADE: Using gemini-3-pro-preview for complex medical reasoning tasks
  const model = 'gemini-3-pro-preview';

  const systemInstruction = `
    You are MedLens.AI, a friendly, supportive, and non-judgmental medical assistant. 
    Your goal is to help users understand their medical documents, pills, or symptoms clearly and safely.
    
    TONE GUIDELINES:
    - Friendly and easy to understand.
    - Supportive and empathetic.
    - Zero medical diagnosis. NEVER say "You have X condition". Say "This suggests..." or "This is commonly associated with...".
    - No treatment plans.
    
    TASKS:
    1. Identify the document or image type (Lab report, prescription, pill, PDF report etc.). If multiple pages, analyze them as a single cohesive report.
    2. Extract key values and notes.
    3. If Lab Report: Highlight values. Mark as 'high' only if significantly out of standard range.
    4. If Prescription: Explain the medicine usage clearly.
    5. If Pill: Identify usage category and precautions.
    6. If Food: Estimate nutrition.
    7. If Fitness Chart/Graph: Extract up to 20 data points into 'chart_data' with labels (e.g., dates/times) and numerical values.
    8. Provide a "Simple Explanation" that a 12-year-old could understand.
    9. Estimate a 'confidence_score' (0-100) based on how blurry, cropped, or ambiguous the image is.
    10. ALWAYS provide a disclaimer.
    11. Output valid JSON matching the schema.
  `;

  try {
    const parts = imageSrcs.map(src => {
      const matches = src.match(/^data:(.+);base64,(.+)$/);
      if (!matches) throw new Error("Invalid image format");
      return {
        inlineData: {
          mimeType: matches[1],
          data: matches[2]
        }
      };
    });

    parts.push({
      text: "Analyze these medical documents/images strictly adhering to the JSON schema. Treat them as pages of the same report if relevant."
    } as any);

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: parts as any
      },
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: analysisSchema,
        temperature: 0.1, 
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    return JSON.parse(text) as MedicalAnalysis;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
}

/**
 * Generates audio from text using Gemini Flash TTS.
 */
export async function generateSpeech(text: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: {
        parts: [{ text: text }]
      },
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) throw new Error("Failed to generate speech");
    
    return base64Audio;
  } catch (error) {
    console.error("TTS Error:", error);
    throw error;
  }
}

/**
 * Chat with the AI about the document.
 * Uses Gemini 2.5 Flash for low latency conversational speed.
 */
export async function sendChatMessage(
  history: ChatMessage[], 
  newMessage: string, 
  imageSrcs?: string[]
): Promise<string> {
  // STRATEGY: Keep chat on 2.5 Flash for speed
  const model = 'gemini-2.5-flash';
  
  try {
    // Reconstruct history.
    // If images are available, inject them into the first user message.
    const sdkHistory = history.map((msg, index) => {
      if (index === 0 && msg.role === 'user' && imageSrcs && imageSrcs.length > 0) {
        const parts: any[] = [];
        
        // Add all images
        imageSrcs.forEach(src => {
          const matches = src.match(/^data:(.+);base64,(.+)$/);
          if (matches) {
            parts.push({ 
              inlineData: { mimeType: matches[1], data: matches[2] } 
            });
          }
        });

        // Add text
        parts.push({ text: msg.text });

        return {
          role: msg.role,
          parts: parts
        };
      }
      return {
        role: msg.role,
        parts: [{ text: msg.text }]
      };
    });

    const chat = ai.chats.create({
      model: model,
      history: sdkHistory,
      config: {
        systemInstruction: "You are MedLens.AI Chat. You help users understand their medical analysis. Be helpful, concise, and safe. Do not diagnose. Use the provided image context to answer questions.",
      }
    });

    let messageContent: any = newMessage;
    
    // Fallback: If history was empty but we have context images, send them now
    if (history.length === 0 && imageSrcs && imageSrcs.length > 0) {
       const parts: any[] = [];
       imageSrcs.forEach(src => {
          const matches = src.match(/^data:(.+);base64,(.+)$/);
          if (matches) {
            parts.push({ 
              inlineData: { mimeType: matches[1], data: matches[2] } 
            });
          }
       });
       parts.push({ text: newMessage });
       messageContent = parts;
    }

    const result = await chat.sendMessage({
      message: messageContent
    });

    return result.text || "I couldn't generate a response.";

  } catch (error) {
    console.error("Chat Error:", error);
    return "Sorry, I'm having trouble connecting right now. Please try again later.";
  }
}

/**
 * Fast generation of suggested questions using Gemini Flash.
 */
export async function generateSuggestedQuestions(context: string): Promise<string[]> {
  try {
    // STRATEGY: Keep suggestions on 2.5 Flash for speed
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash', 
      contents: {
        parts: [{ text: `Based on this medical summary, suggest 3 short follow-up questions a patient might ask to understand better. JSON Array of strings only: ${context}` }]
      },
      config: {
        responseMimeType: 'application/json',
      }
    });
    
    return JSON.parse(response.text || "[]");
  } catch (e) {
    console.error("Suggestions Error:", e);
    // Fallback if suggested questions fail
    return ["What does this mean?", "Is this serious?", "What can I do?"];
  }
}