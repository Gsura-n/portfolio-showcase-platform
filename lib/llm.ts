const { GoogleGenerativeAI } = require("@google/generative-ai");
// @ts-ignore
const TOON = require("@toon-format/toon");

export async function parseResumeWithGemini(pdfText: string) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("Missing GEMINI_API_KEY environment variable");
  }

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  // 1. Clean the text (Remove basic PDF noise)
  const cleanText = pdfText.replace(/\s+/g, " ").substring(0, 20000); // Increased limit as Flash has 1M context

  // 2. Wrap in TOON for context optimization (Simulated structure)
  // Since we have raw text, we structure it slightly before TOONifying to help the LLM
  const contextObj = {
    document_type: "resume",
    raw_content: cleanText,
    instruction: "Extract skills, experience, and projects."
  };

  // Convert to TOON to save tokens in the prompt
  const toonContext = TOON.stringify(contextObj);

  const prompt = `
  You are an expert Resume Parser. 
  
  INPUT CONTEXT (TOON Format):
  ${toonContext}

  INSTRUCTIONS:
  Extract data from the resume above and return a strict JSON object matches this structure:
  {
    "bio": "A short professional summary (max 200 chars)",
    "skills": [{ "title": "Skill Name", "category": "Category" }],
    "experience": [{ "year": "Year Range", "role": "Job Title", "company": "Company Name", "description": "Short summary" }],
    "projects": [{ "title": "Project Name", "category": "Tech/Category" }]
  }

  Return ONLY valid JSON. Do not include markdown keys.
  `;

  const result = await model.generateContent(prompt);
  const response = result.response;
  const text = response.text();

  // Clean markdown code blocks if present
  const jsonStr = text.replace(/```json/g, "").replace(/```/g, "").trim();

  return JSON.parse(jsonStr);
}
