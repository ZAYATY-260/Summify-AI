import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize client with API key
const ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

// Handle POST requests
export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    // Get the model
    const model = ai.getGenerativeModel({ model: "gemini-2.5-flash" });

    // Generate response
    const result = await model.generateContent(message || "Explain how AI works in a few words");

    const reply = result.response.text();

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Error in API route:", error);
    return NextResponse.json(
      { error: "Invalid request" },
      { status: 400 }
    );
  }
}
