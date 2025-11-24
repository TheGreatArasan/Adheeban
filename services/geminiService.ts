
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { BUSINESS_INFO, SERVICES } from "../constants";

// Initialize the API client
// Note: In a real production app, ensure this key is restricted or proxied.
const apiKey = process.env.API_KEY || ''; 
const ai = new GoogleGenAI({ apiKey });

// Construct the system instruction to give the AI context about the business
const systemInstruction = `
You are the intelligent virtual assistant for ADHEEBAN INFO TECH (AIT), a technology service and retail hub in Tiruppur, Tamil Nadu, founded by Mr. Arasan.

Your goal is to assist customers with queries regarding Mobile and Laptop services, product purchases, and the loyalty program.

Key Information:
- Founder: Mr. Arasan (B.E., Business Management).
- Location: ${BUSINESS_INFO.location}.
- Mission: "${BUSINESS_INFO.tagline}".
- Core Services: Mobile Screen Replacement, Laptop Chip-level Service, Software Installation, Battery Replacement.
- Loyalty Program: AIT Rewards (Silver, Gold, Platinum tiers). Earn points on every purchase.
- Products: Mobiles, Laptops, Accessories, Spares.
- Tone: Professional, technical, and helpful.

If a user asks about Fitness or Apparel, politely inform them that AIT now exclusively focuses on Mobile & Laptop Technology Solutions.
If a user asks to buy something, guide them to the 'Store' section or suggest the WhatsApp contact button.
Keep responses concise.
`;

let chatSession: Chat | null = null;

export const getChatSession = (): Chat => {
  if (!chatSession) {
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
        maxOutputTokens: 500,
      },
    });
  }
  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!apiKey) {
    return "I'm sorry, my AI brain is currently offline (API Key missing). Please contact support directly.";
  }

  try {
    const session = getChatSession();
    const result: GenerateContentResponse = await session.sendMessage({ message });
    return result.text || "I didn't catch that. Could you rephrase?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the server right now. Please try again later.";
  }
};
