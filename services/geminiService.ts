
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getRomanticRebuttal = async (count: number): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `The user has clicked 'No' to a Valentine's request ${count} times. 
      Generate a hilarious, slightly dramatic, and extremely persuasive 1-sentence guilt trip.
      Make it fit the vibe of a cute animated cat being sad.
      Examples: 'I already bought the ring (it is a ring pop)', 'I guess I will eat both steaks alone', 'The cat in the GIF is literally sobbing because of you'.
      Keep it short!`,
      config: {
        temperature: 1.0,
      },
    });

    return response.text?.trim() || "But I made a special reservation just for us!";
  } catch (error) {
    const fallbacks = [
      "I'm actually gonna cry",
      "Is this a prank?",
      "You're heartless! (jk, say yes please)",
      "I'll give you all my fries",
      "Please please please",
      "My mom said you'd say yes",
      "I already told the dog we were going out"
    ];
    return fallbacks[count % fallbacks.length];
  }
};

export const getCelebrationMessage = async (): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `The user finally said YES! Write a super sweet 1-sentence victory message.`,
    });
    return response.text?.trim() || "You've made me the happiest person ever! ❤️";
  } catch (error) {
    return "You've made me the happiest person in the world! ❤️";
  }
};
