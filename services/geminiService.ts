
import { GoogleGenAI, Type } from "@google/genai";
import { Business } from "../types";

export const searchAfricanBusinesses = async (): Promise<Business[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Find 12 small digital businesses or startups based in Africa. 
    Use web research from directories like africa-business.com and yellowpages.africa.
    For each business, extract:
    1. Business Name
    2. Industry / Type
    3. Contact Email (find a public one or valid contact info)
    4. Phone Number
    5. Country and City
    
    Return the data as a clean JSON array of objects.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              industry: { type: Type.STRING },
              email: { type: Type.STRING },
              phone: { type: Type.STRING },
              location: { type: Type.STRING },
            },
            required: ["name", "industry", "email", "phone", "location"],
          },
        },
      },
    });

    const businesses: Business[] = JSON.parse(response.text || "[]").map((b: any, index: number) => ({
      ...b,
      id: `biz-${index}`
    }));

    return businesses;
  } catch (error) {
    console.error("Scraping error:", error);
    throw error;
  }
};
