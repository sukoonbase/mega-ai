
import { GoogleGenAI, Modality } from "@google/genai";
import { VoiceName } from "../types";

const getAI = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) throw new Error("Missing API configuration.");
  return new GoogleGenAI({ apiKey });
};

export const generateVoice = async (text: string, voice: VoiceName) => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: voice },
          },
        },
      },
    });

    const candidate = response.candidates?.[0];
    if (!candidate) throw new Error("No response candidates found.");
    
    const audioPart = candidate.content.parts.find(p => p.inlineData);
    if (!audioPart?.inlineData?.data) throw new Error("TTS generation failed: No audio data returned.");
    
    return audioPart.inlineData.data;
  } catch (error: any) {
    console.error("Gemini TTS Detail:", error);
    if (error.message?.includes("429")) throw new Error("Rate limit reached. Please wait a moment.");
    throw new Error(error.message || "Generation error. Please try again.");
  }
};

export const startVideoGeneration = async (prompt: string, aspectRatio: '16:9' | '9:16', imageBase64?: string) => {
  const ai = getAI();
  try {
    const config: any = {
      model: 'veo-3.1-fast-generate-preview',
      prompt: prompt,
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: aspectRatio
      }
    };

    if (imageBase64) {
      config.image = {
        imageBytes: imageBase64.split(',')[1],
        mimeType: 'image/jpeg'
      };
    }

    let operation = await ai.models.generateVideos(config);
    return operation;
  } catch (error: any) {
    throw new Error(error.message || "Video initialization failed.");
  }
};

export const pollVideoStatus = async (operation: any) => {
  const ai = getAI();
  return await ai.operations.getVideosOperation({ operation });
};

export const runAILabQuery = async (params: {
  prompt: string;
  image?: string;
  useSearch?: boolean;
  useThinking?: boolean;
}) => {
  const ai = getAI();
  const { prompt, image, useSearch, useThinking } = params;

  // Selection Logic:
  // 1. Search -> gemini-3-flash-preview
  // 2. Thinking or Vision -> gemini-3-pro-preview
  // 3. Simple Text -> gemini-2.5-flash-lite (Fast Response)
  let modelName = 'gemini-2.5-flash-lite';
  if (useSearch) modelName = 'gemini-3-flash-preview';
  else if (useThinking || image) modelName = 'gemini-3-pro-preview';
  
  const contents: any[] = [];
  if (image) {
    contents.push({
      inlineData: {
        mimeType: 'image/jpeg',
        data: image.split(',')[1]
      }
    });
  }
  contents.push({ text: prompt });

  const config: any = {};
  if (useSearch) {
    config.tools = [{ googleSearch: {} }];
  }
  if (useThinking && !useSearch) {
    config.thinkingConfig = { thinkingBudget: 32768 };
  }

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: { parts: contents },
      config: config
    });

    return {
      text: response.text,
      grounding: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };
  } catch (error: any) {
    throw new Error(error.message || "AI Lab request failed.");
  }
};
