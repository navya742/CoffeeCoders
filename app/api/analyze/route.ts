import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI, Type } from "@google/genai";
import { BriefResponseSchema } from "@/lib/schema";
import { verifyEvidenceAndMapPositions } from "@/lib/validator";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const text = typeof body?.text === "string" ? body.text.trim() : "";

    if (!text || text.length < 10) {
      return NextResponse.json(
        { error: "Please paste a valid project request." },
        { status: 400 }
      );
    }
    if (text.length > 5000) {
      return NextResponse.json(
        { error: "Request is too long (max 5,000 characters)." },
        { status: 400 }
      );
    }

    const prompt = `You are BriefReady, an evidence-first project requirement analyzer.
Analyze the client request below and extract structured requirements.

Rules:
1. Extract explicit deliverables, pages, features, timeline, budget, and content ownership.
2. Mark each item as:
   - "Confirmed": explicitly and clearly stated.
   - "Unclear": vague wording like "modern", "simple", "ASAP", "quickly".
   - "Missing": important decision not mentioned (e.g., who provides content/images, hosting, definition of done, deadline).
3. For "Confirmed" and "Unclear" items, "quote" MUST be an exact, verbatim substring copied from the client request. For "Missing" items, set "quote": null.
4. For "Confirmed" items, set "question": null.

Client Request:
"""
${text}
"""`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            items: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  category: {
                    type: Type.STRING,
                    enum: ["scope", "pages", "features", "timeline", "budget", "content", "other"],
                  },
                  label: { type: Type.STRING },
                  status: {
                    type: Type.STRING,
                    enum: ["Confirmed", "Unclear", "Missing"],
                  },
                  quote: { type: Type.STRING, nullable: true },
                  reason: { type: Type.STRING },
                  question: { type: Type.STRING, nullable: true },
                },
                required: ["id", "category", "label", "status", "quote", "reason", "question"],
              },
            },
            deliverables: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  priority: {
                    type: Type.STRING,
                    enum: ["High", "Medium", "Low"],
                  },
                  question: { type: Type.STRING },
                  linkedItemId: { type: Type.STRING },
                },
                required: ["priority", "question"],
              },
            },
          },
          required: ["items", "deliverables", "questions"],
        },
      },
    });

    const rawJson = JSON.parse(response.text || "{}");
    const validated = BriefResponseSchema.parse(rawJson);
    const verified = verifyEvidenceAndMapPositions(text, validated);

    return NextResponse.json(verified, { status: 200 });
  } catch (error) {
    console.error("Analyze error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}