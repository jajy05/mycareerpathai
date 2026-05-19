import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();
if (!process.env.GEMINI_API_KEY) {
  throw new Error("Missing GEMINI_API_KEY");
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/generate-roadmap", async (req, res) => {
    try {
      const { currentRole, targetRole, skills, experienceLevel, timeframe } = req.body;
      
      const prompt = `
        Act as a professional career coach and strategist with access to real-time 2024-2025 industry hiring data, official documentation, and professional standards. 
        Create a highly detailed, actionable career roadmap for a person transitioning from ${currentRole} to ${targetRole}.
        
        CRITICAL FOR ACCURACY:
        - Base all skills and actions on current industry requirements (e.g., Stack Overflow Developer Survey 2024, GitHub Octoverse, official documentation).
        - Ensure resources are recognized industry standards (e.g., Official Docs, Harvard/Stanford CS courses, recognized certifications).
        - Every technical skill mentioned MUST be verified against modern ${targetRole} job descriptions.
        
        User Context:
        - Current Role: ${currentRole}
        - Target Role: ${targetRole}
        - Current Skills: ${skills}
        - Experience Level: ${experienceLevel}
        - Target Timeframe: ${timeframe}
        
        Generate a structured response in JSON format with the following keys:
        - "title": A catchy title for the roadmap.
        - "summary": A 2-3 sentence overview of the career pivot.
        - "requiredSkills": An array of strings representing the top 8-10 technical and soft skills required.
        - "phases": An array of objects, each containing:
          - "name": Phase name.
          - "duration": Estimated duration.
          - "goals": Array of 3-4 specific goals.
          - "actions": Array of 3-4 actionable tasks.
          - "resources": Array of suggested learning resources.
        - "keyChallenges": Array of potential obstacles.
        - "successMetrics": How to measure progress.
        - "referenceLinks": An array of 3-4 objects with "title" and "url" pointing to real-world sources for verification (e.g., Official Documentation, Industry Standards, or top job portals).
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const data = JSON.parse(response.text || "{}");
      res.json(data);
    } catch (error: any) {
      console.error("Gemini Error:", error);
      res.status(500).json({ error: error.message || "Failed to generate roadmap" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
