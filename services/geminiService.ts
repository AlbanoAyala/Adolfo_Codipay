import { GoogleGenAI, Type, Schema } from "@google/genai";
import { BillItem } from "../types";

const genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });

const billSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    items: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          price: { type: Type.NUMBER },
          quantity: { type: Type.NUMBER },
        },
        required: ["name", "price", "quantity"],
      },
    },
    currency: { type: Type.STRING },
    tax: { type: Type.NUMBER },
    total: { type: Type.NUMBER },
  },
  required: ["items", "total"],
};

export const parseReceiptImage = async (base64Image: string): Promise<{ items: BillItem[], currency: string, tax: number, total: number }> => {
  try {
    // Remove header if present (data:image/jpeg;base64,)
    const cleanBase64 = base64Image.split(',')[1] || base64Image;

    const response = await genAI.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: cleanBase64,
            },
          },
          {
            text: "Analyze this receipt. Extract all purchased items, their quantities, and individual unit prices. If the currency is Argentine Peso, use ARS. Normalize prices to numbers (e.g. 1.500,00 becomes 1500.00). Return JSON.",
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: billSchema,
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");

    const data = JSON.parse(text);

    // Transform to internal BillItem format
    const items: BillItem[] = data.items.map((item: any, index: number) => ({
      id: `item-${index}-${Date.now()}`,
      name: item.name,
      price: item.price,
      quantity: item.quantity || 1,
      assignedTo: [],
    }));

    return {
      items,
      currency: data.currency || 'ARS',
      tax: data.tax || 0,
      total: data.total || items.reduce((acc: number, item: any) => acc + (item.price * item.quantity), 0),
    };

  } catch (error) {
    console.error("OCR Error:", error);
    throw new Error("Failed to process receipt. Please try again.");
  }
};