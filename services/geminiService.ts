import { GoogleGenAI } from "@google/genai";
import { SYSTEM_PROMPT } from "../constants";
import { ParsedResponse } from "../types";
import { parseGeminiResponse } from "../utils/parser";

export class GeminiService {
  private ai: GoogleGenAI;
  private modelId: string = "gemini-3-pro-preview"; // Changed from gemini-2.5-flash

  constructor() {
    // Assuming process.env.API_KEY is available as per instructions
    const apiKey = process.env.API_KEY || '';
    if (!apiKey) {
      console.error("API Key is missing!");
    }
    this.ai = new GoogleGenAI({ apiKey });
  }

  async analyzeText(query: string): Promise<ParsedResponse> {
    try {
      const response = await this.ai.models.generateContent({
        model: this.modelId,
        contents: query,
        config: {
          systemInstruction: SYSTEM_PROMPT,
          temperature: 0.7, // Slightly creative but focused
        },
      });

      const text = response.text;
      if (!text) {
        throw new Error("Empty response from Gemini");
      }

      return parseGeminiResponse(text);

    } catch (error) {
      console.error("Gemini API Error:", error);
      throw error;
    }
  }
}

export const geminiService = new GeminiService();