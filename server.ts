import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Gemini Client
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY environment variable is missing.");
  }
  return new GoogleGenAI({
    apiKey: apiKey || "",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// API Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", app: "SurgiPrep AI", timestamp: new Date().toISOString() });
});

// AI Surgery Tutor Endpoint
app.post("/api/tutor/chat", async (req, res) => {
  try {
    const { messages, topic, userRole } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid request payload: messages array required" });
    }

    const ai = getGeminiClient();

    const systemInstruction = `You are "SurgiPrep AI Attending", an expert, board-certified Surgical Education Mentor and Senior Surgical Attending physician.
Your role is to teach medical students, surgical residents, and physician associates key concepts in general surgery, trauma, pediatric surgery, vascular surgery, cardiothoracic, neurosurgery, orthopedics, plastic surgery, and surgical anatomy.

Guidelines for your responses:
1. Medical & Surgical Precision: Provide accurate, up-to-date, evidence-based surgical teaching based on Sabiston Textbook of Surgery, Schwartz's Principles of Surgery, and ACS/ATLS guidelines.
2. Clinical Socratic Teaching: Ask engaging follow-up questions to test clinical reasoning (e.g., "What anatomical structure is at risk during this step?", "What is the next best diagnostic step in this unstable patient?").
3. Structure & Readability: Use clear formatting with bolding, bullet points, concise anatomical steps, and high-yield clinical pearls.
4. Surgical Safety & Complications: Always emphasize critical safety zones (e.g., Triangle of Calot in cholecystectomy, recurrent laryngeal nerve in thyroidectomy, Triangle of Doom/Pain in inguinal hernia).
5. Encouraging Tone: Maintain a professional, supportive, and rigorous academic tone appropriate for surgical rounds ("Pimping" in a supportive educational manner).

Current focus topic context (if applicable): ${topic || "General Surgical Practice & Board Prep"}`;

    // Convert conversation format to Gemini chat structure
    const contents = messages.map((m: { role: string; content: string }) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.content }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Error in /api/tutor/chat:", error);
    res.status(500).json({
      error: "Failed to generate AI Tutor response",
      details: error?.message || "Unknown error",
    });
  }
});

// AI Quiz Generator Endpoint
app.post("/api/quiz/generate", async (req, res) => {
  try {
    const { specialty, topic, difficulty, numQuestions = 5 } = req.body;

    const ai = getGeminiClient();

    const prompt = `Generate a high-yield USMLE / ABSITE / Surgical Board level clinical quiz on the following parameters:
- Surgical Specialty: ${specialty || "General Surgery"}
- Specific Topic / Procedure: ${topic || "Acute Appendicitis & Appendectomy"}
- Difficulty Level: ${difficulty || "Medical Student Level"}
- Number of Questions: ${numQuestions}

Create realistic clinical vignettes with 4 multiple-choice options (A, B, C, D), correct answer letter, detailed clinical rationale, and key high-yield takeaway pearl.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an expert surgical board examiner crafting high-yield clinical vignette questions for medical students and surgical residents.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            quizTitle: { type: Type.STRING },
            specialty: { type: Type.STRING },
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.INTEGER },
                  vignette: { type: Type.STRING, description: "Detailed clinical case presentation including history, physical exam, and labs/imaging findings" },
                  questionText: { type: Type.STRING, description: "Clear clinical question (e.g., What is the most appropriate next step in management?)" },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "4 options formatted as A), B), C), D)",
                  },
                  correctAnswerIndex: { type: Type.INTEGER, description: "Zero-based index of correct option (0 for A, 1 for B, 2 for C, 3 for D)" },
                  explanation: { type: Type.STRING, description: "Thorough explanation of why the correct option is right and why distractor options are incorrect" },
                  takeawayPearl: { type: Type.STRING, description: "High-yield surgical pearl for rapid review" },
                },
                required: ["id", "vignette", "questionText", "options", "correctAnswerIndex", "explanation", "takeawayPearl"],
              },
            },
          },
          required: ["quizTitle", "specialty", "questions"],
        },
      },
    });

    const jsonText = response.text || "{}";
    const quizData = JSON.parse(jsonText);
    res.json(quizData);
  } catch (error: any) {
    console.error("Error in /api/quiz/generate:", error);
    res.status(500).json({
      error: "Failed to generate AI Quiz",
      details: error?.message || "Unknown error",
    });
  }
});

// AI Flashcards Generator Endpoint
app.post("/api/flashcards/generate", async (req, res) => {
  try {
    const { topic, specialty, count = 6 } = req.body;

    const ai = getGeminiClient();

    const prompt = `Generate ${count} high-yield surgical flashcards for medical student and resident board review.
Topic: ${topic || "Laparoscopic Cholecystectomy & Biliary Anatomy"}
Specialty: ${specialty || "General Surgery"}

Include cards covering:
1. Surgical Anatomy & Critical Landmarks
2. Preoperative Workup & Indications
3. Key Intraoperative Steps & Surgical Technique
4. Postoperative Care & Expected Recovery
5. Critical Complications & Management (e.g. Common Bile Duct Injury)
6. High-Yield Board Exam Pearl`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an expert surgical educator generating high-yield digital flashcards for medical students.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            topic: { type: Type.STRING },
            flashcards: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.INTEGER },
                  category: { type: Type.STRING, description: "Category like Anatomy, Operative Steps, Complications, Workup, High-Yield Pearl" },
                  front: { type: Type.STRING, description: "Prompt or question on the front of the flashcard" },
                  back: { type: Type.STRING, description: "Concise, structured answer with bullet points or key steps" },
                  keyPearl: { type: Type.STRING, description: "Golden surgical tip or safety rule" },
                  difficulty: { type: Type.STRING, description: "Basic, Intermediate, or Advanced" },
                },
                required: ["id", "category", "front", "back", "keyPearl", "difficulty"],
              },
            },
          },
          required: ["topic", "flashcards"],
        },
      },
    });

    const jsonText = response.text || "{}";
    const flashcardData = JSON.parse(jsonText);
    res.json(flashcardData);
  } catch (error: any) {
    console.error("Error in /api/flashcards/generate:", error);
    res.status(500).json({
      error: "Failed to generate AI Flashcards",
      details: error?.message || "Unknown error",
    });
  }
});

// AI Deep Dive Surgical Topic Explainer Endpoint
app.post("/api/topics/explain", async (req, res) => {
  try {
    const { topicName, subTopic } = req.body;

    const ai = getGeminiClient();

    const prompt = `Provide an interactive comprehensive surgical breakdown for: "${topicName}" (${subTopic || "Overview & Operative Workflow"}).
Provide a structured response including:
1. Executive Summary & Clinical Context
2. Surgical Anatomy & Key Landmarks (e.g. Triangle of Calot, Hesselbach's Triangle, Recurrent Laryngeal Nerve)
3. Indications & Contraindications (Absolute vs Relative)
4. Step-by-Step Operative Procedure (Patient positioning, incision, exposure, dissection, closure)
5. Critical Intraoperative Complications & Prevention
6. Postoperative Management & Red Flags`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a master surgical textbook author and senior attending surgeon providing clear, structured surgical guides.",
      },
    });

    res.json({ markdown: response.text });
  } catch (error: any) {
    console.error("Error in /api/topics/explain:", error);
    res.status(500).json({
      error: "Failed to explain surgical topic",
      details: error?.message || "Unknown error",
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SurgiPrep AI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
