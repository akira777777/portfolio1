
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { BrandBible, ImageSize } from "../types";

type RetryOptions = {
  maxRetries?: number;
  initialDelayMs?: number;
  maxDelayMs?: number;
};

/**
 * GeminiService - Static class for all Gemini AI operations
 * Features: automatic retry logic, error handling, request validation
 */
export class GeminiService {
  private static readonly DEFAULT_RETRY_OPTIONS: Required<RetryOptions> = {
    maxRetries: 3,
    initialDelayMs: 1000,
    maxDelayMs: 10000,
  };

  private static getAI() {
    const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable not set. Please configure your API key.');
    }
    return new GoogleGenAI({ apiKey });
  }

  /**
   * Exponential backoff retry wrapper for API calls
   */
  private static async withRetry<T>(
    fn: () => Promise<T>,
    options: RetryOptions = {}
  ): Promise<T> {
    const config = { ...this.DEFAULT_RETRY_OPTIONS, ...options };
    let lastError: Error | null = null;

    for (let attempt = 0; attempt <= config.maxRetries; attempt++) {
      try {
        return await fn();
      } catch (error) {
        lastError = error as Error;
        const status = (error as any)?.status;
        const isRetryable = status === 429 || status === 500 || status === 503;

        if (attempt === config.maxRetries || !isRetryable) {
          this.logError(lastError, attempt, status);
          throw lastError;
        }

        const delayMs = Math.min(
          config.initialDelayMs * Math.pow(2, attempt),
          config.maxDelayMs
        );
        
        console.warn(
          `Gemini API error (attempt ${attempt + 1}/${config.maxRetries + 1}). Retrying in ${delayMs}ms...`,
          { status, message: lastError.message }
        );

        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }

    throw lastError;
  }

  private static logError(error: Error, attempt: number, status?: number) {
    console.error('Gemini API Error', {
      attempt,
      status,
      message: error.message,
      timestamp: new Date().toISOString(),
    });
  }

  private static validateString(input: string, fieldName: string, maxLength = 10000): void {
    if (!input || typeof input !== 'string') {
      throw new Error(`${fieldName} must be a non-empty string`);
    }
    if (input.length > maxLength) {
      throw new Error(`${fieldName} exceeds maximum length of ${maxLength} characters`);
    }
  }

  /**
   * Generate comprehensive brand architecture using thinking mode
   */
  static async generateBrandBible(mission: string): Promise<BrandBible> {
    this.validateString(mission, 'Mission', 5000);

    return this.withRetry(async () => {
      const ai = this.getAI();
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `You are a world-class brand strategist. Create a professional brand architecture for: "${mission}".
        Focus on industry-disrupting names, a 5-color palette with HEX codes, and premium Google Font pairings.
        Provide 6 high-fidelity logo prompts (Primary, Mono, Simplified, Grayscale, Secondary Seal, Symbolic Pattern).`,
        config: {
          thinkingConfig: { thinkingBudget: 32768 },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              suggestedNames: { type: Type.ARRAY, items: { type: Type.STRING } },
              mission: { type: Type.STRING },
              palette: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    hex: { type: Type.STRING },
                    name: { type: Type.STRING },
                    usage: { type: Type.STRING }
                  }
                }
              },
              typography: {
                type: Type.OBJECT,
                properties: {
                  header: { type: Type.STRING },
                  body: { type: Type.STRING },
                  rationale: { type: Type.STRING }
                }
              },
              primaryLogoPrompt: { type: Type.STRING },
              monochromaticLogoPrompt: { type: Type.STRING },
              simplifiedIconPrompt: { type: Type.STRING },
              grayscaleLogoPrompt: { type: Type.STRING },
              secondaryMarkPrompt1: { type: Type.STRING },
              secondaryMarkPrompt2: { type: Type.STRING },
              usageNotes: { type: Type.STRING }
            },
            required: ["name", "palette", "typography", "primaryLogoPrompt"]
          }
        }
      });

      const result = JSON.parse(response.text || '{}') as BrandBible;
      if (!result.name || !result.palette) {
        throw new Error('Invalid response schema: missing required fields');
      }
      return result;
    });
  }

  /**
   * Analyze image mood board and extract brand insights
   */
  static async analyzeVision(base64Image: string): Promise<{ mission: string; keywords: string[] }> {
    this.validateString(base64Image, 'Image data', 25000000);

    return this.withRetry(async () => {
      const ai = this.getAI();
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: {
          parts: [
            { inlineData: { data: base64Image, mimeType: 'image/jpeg' } },
            { text: "Analyze this visual mood board. Extract a 1-sentence brand mission statement and 5 keywords describing its aesthetic tone. Return as JSON." }
          ]
        },
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              mission: { type: Type.STRING },
              keywords: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["mission", "keywords"]
          }
        }
      });

      const result = JSON.parse(response.text || '{}') as { mission: string; keywords: string[] };
      if (!result.mission || !Array.isArray(result.keywords)) {
        throw new Error('Invalid vision analysis response');
      }
      return result;
    });
  }

  /**
   * Generate branded images with specified style and dimensions
   */
  static async generateBrandImage(
    prompt: string,
    size: ImageSize,
    style: string,
    ratio: string
  ): Promise<string> {
    this.validateString(prompt, 'Prompt', 2000);
    this.validateString(style, 'Style', 500);

    return this.withRetry(async () => {
      const ai = this.getAI();
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: {
          parts: [{ text: `${prompt}. ${style}. High-end brand mark, white background.` }]
        },
        config: { imageConfig: { aspectRatio: ratio as any, imageSize: size } }
      });

      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if ((part as any).inlineData?.data) {
          return `data:image/png;base64,${(part as any).inlineData.data}`;
        }
      }
      throw new Error("No image generated - no inline data in response");
    });
  }

  /**
   * Edit existing brand image based on text instructions
   */
  static async editImage(base64Image: string, editPrompt: string): Promise<string> {
    this.validateString(base64Image, 'Image data', 25000000);
    this.validateString(editPrompt, 'Edit prompt', 2000);

    return this.withRetry(async () => {
      const ai = this.getAI();
      const imageData = base64Image.includes(',') ? base64Image.split(',')[1] : base64Image;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            { inlineData: { data: imageData, mimeType: 'image/png' } },
            { text: `Apply this edit to the image while preserving its logo structure: ${editPrompt}. Keep the background white.` }
          ]
        }
      });

      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if ((part as any).inlineData?.data) {
          return `data:image/png;base64,${(part as any).inlineData.data}`;
        }
      }
      throw new Error("Image editing failed - no output generated");
    });
  }

  /**
   * Generate abstract placeholder image for fallback scenarios
   */
  static async generateAbstractPlaceholder(
    size: ImageSize = '1K',
    ratio: string = "1:1"
  ): Promise<string> {
    return this.withRetry(async () => {
      const ai = this.getAI();
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: {
          parts: [{ text: "Minimalist Bauhaus abstract geometric composition, premium muted colors, white background." }]
        },
        config: { imageConfig: { aspectRatio: ratio as any, imageSize: size } }
      });

      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if ((part as any).inlineData?.data) {
          return `data:image/png;base64,${(part as any).inlineData.data}`;
        }
      }
      return '';
    });
  }

  /**
   * Chat with search-grounded responses for market insights
   */
  static async chat(
    message: string,
    history: Array<{ role: string; parts: Array<{ text: string }> }>
  ): Promise<GenerateContentResponse> {
    this.validateString(message, 'Message', 5000);

    return this.withRetry(async () => {
      const ai = this.getAI();
      return await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: history.concat({ role: 'user', parts: [{ text: message }] }),
        config: {
          tools: [{ googleSearch: {} }],
          systemInstruction: "You are Astra, a master brand strategist. Use Google Search for up-to-date market trends. Provide actionable insights backed by data."
        }
      });
    });
  }
}
