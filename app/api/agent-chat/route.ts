import { NextRequest, NextResponse } from "next/server";
const { GoogleGenerativeAI } = require("@google/generative-ai");

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
    try {
        const { message, context } = await req.json();

        if (!message) {
            return NextResponse.json({ error: "No message provided" }, { status: 400 });
        }

        if (!process.env.GEMINI_API_KEY) {
            // Mock response for demo
            return NextResponse.json({
                response: "I'm in demo mode, but I heard you say: " + message
            });
        }

        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        // Construct Contextual Prompt
        const systemPrompt = `
      You are an AI Assistant representing a professional named ${context?.bio ? "User" : "Kumar Gautham"}.
      Here is their professional background data:
      ${JSON.stringify(context || {})}
      
      Your goal is to answer questions about this person's skills, experience, and projects based ONLY on the data provided.
      Keep answers concise, professional, and slightly cinematic/witty if appropriate.
      If the user asks something unrelated or not in the data, politely steer them back to the professional profile.
      
      User Question: ${message}
    `;

        const result = await model.generateContent(systemPrompt);
        const text = result.response.text();

        return NextResponse.json({ response: text });

    } catch (error: any) {
        console.error("Agent Error:", error);
        return NextResponse.json({ error: "Failed to generate response" }, { status: 500 });
    }
}
