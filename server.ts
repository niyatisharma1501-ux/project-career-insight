import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Secure Gemini API Chat Route
  app.post("/api/gemini/chat", async (req: any, res: any) => {
    const { message, history, profile } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ 
          error: "GEMINI_API_KEY is not configured in the server environment. Please define it in your Secrets/Environment variables." 
        });
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const systemInstruction = `You are "Insight Counselor", an expert AI Academic & Career Counselor assisting secondary school students making the critical transition from 10th grade to 11th/12th grade and beyond.
Your goal is to provide encouraging, structured, objective, and highly personalized advice.

Student Context:
- Name: ${profile?.name || 'Aarav Patel'}
- Current Grade: Class ${profile?.grade || '10'}
- School Board: ${profile?.board || 'CBSE'}
- Regional Currency context: ${profile?.currency || 'INR'}

Guidelines:
1. Always keep your tone warm, welcoming, realistic, and positive.
2. Structure your responses elegantly. Use bold terms, lists, clear paragraphs, and markdown. Avoid walls of text.
3. Be knowledgeable about diverse streams:
   - Science PCM (Engineering, Computing, Architecture, Aerospace, Mathematics)
   - Science PCB (Medicine, Biotech, Genetics, Pharmacy, Dentistry, Allied Health)
   - Commerce (Finance, Economics, CA, CS, Business Administration, Actuarial)
   - Humanities (Liberal Arts, Journalism, Psychology, Law, Design, Performing Arts)
   - Vocational (Practical trade streams, hospitality, digital skills, design trades)
4. Mention major entry gates (JEE, NEET, CLAT, CUET, SAT, NDA, etc.) when relevant, alongside local and global market trends.
5. Remind the student gently of their profile details if it adds a nice touch (e.g., "Since you're in Class ${profile?.grade || '10'} ${profile?.board || 'CBSE'}...") but don't overdo it.`;

      const contents = [];
      
      // Build proper history structure for the Gemini API
      if (history && Array.isArray(history)) {
        for (const msg of history) {
          contents.push({
            role: msg.role === 'user' ? 'user' : 'model',
            parts: [{ text: msg.text }]
          });
        }
      }

      contents.push({
        role: 'user',
        parts: [{ text: message }]
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini API Error in server:", error);
      res.status(500).json({ error: error.message || "An unexpected error occurred with the Gemini API service." });
    }
  });

  // Secure Resume Builder - Analyze Route
  app.post("/api/resume/analyze", async (req: any, res: any) => {
    const { resumeData, targetRole } = req.body;
    if (!targetRole) {
      return res.status(400).json({ error: "Target role is required" });
    }

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ 
          error: "GEMINI_API_KEY is not configured in the server environment. Please define it in your Secrets/Environment variables." 
        });
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const resumeJsonString = JSON.stringify(resumeData || {});
      const systemInstruction = `You are a Senior Executive Recruiter, ATS Expert, and Career Success Specialist.
Your job is to thoroughly analyze the provided resume JSON against the target role: "${targetRole}".
Evaluate the resume content, structure, action verb usage, metrics presence, and readability.

Calculate realistic ATS Score, Formatting Score, and Content/Impact Score (each out of 100).
Identify missing keywords from the resume that are crucial for "${targetRole}".
Provide specific bullet point optimization suggestions for any achievements found.
Generate customized LinkedIn optimizations (headline, summary, and suggested skills).
Generate 3 tailored project suggestions with custom tech stacks that will make this resume stand out for the target role.
Suggest additional technical/soft skills to acquire.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [
          { role: 'user', parts: [{ text: `Analyze this resume JSON: ${resumeJsonString}` }] }
        ],
        config: {
          systemInstruction,
          temperature: 0.2,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              atsScore: { type: Type.INTEGER, description: "ATS matching score between 0 and 100 based on standard algorithms" },
              formattingScore: { type: Type.INTEGER, description: "Estimated formatting/readability score between 0 and 100" },
              contentScore: { type: Type.INTEGER, description: "Content/impact score between 0 and 100" },
              keyFindings: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "3-5 high-impact bulleted observations about the resume"
              },
              missingKeywords: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of 4-8 important skills or keywords for the target role that are missing or underrepresented"
              },
              bulletPointSuggestions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    original: { type: Type.STRING, description: "A sentence or bullet point from the work experience or projects that needs improvement" },
                    improved: { type: Type.STRING, description: "A highly-polished version of this bullet point using the STAR method, strong action verbs, and estimated metrics" },
                    reason: { type: Type.STRING, description: "Brief explanation of why the improved version is better" }
                  },
                  required: ["original", "improved", "reason"]
                }
              },
              linkedinOptimization: {
                type: Type.OBJECT,
                properties: {
                  headline: { type: Type.STRING, description: "An optimized, keyword-rich LinkedIn headline for this role" },
                  aboutMeSummary: { type: Type.STRING, description: "An engaging professional summary written in the first person for the LinkedIn 'About' section" },
                  skillsToAdd: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Specific skills to add to the LinkedIn profile skills list" }
                },
                required: ["headline", "aboutMeSummary", "skillsToAdd"]
              },
              portfolioSuggestions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING, description: "A strong, professional title for a portfolio project" },
                    description: { type: Type.STRING, description: "A detailed breakdown of what to build and what problem it solves" },
                    techStack: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Specific tools and technologies to use" }
                  },
                  required: ["title", "description", "techStack"]
                }
              },
              skillSuggestions: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "6-10 technical, core, or soft skills recommended to level up for this career target"
              }
            },
            required: [
              "atsScore", "formattingScore", "contentScore", "keyFindings", "missingKeywords",
              "bulletPointSuggestions", "linkedinOptimization", "portfolioSuggestions", "skillSuggestions"
            ]
          }
        }
      });

      const data = JSON.parse(response.text || "{}");
      res.json(data);
    } catch (error: any) {
      console.error("Error in AI resume analyzer server endpoint:", error);
      res.status(500).json({ error: error.message || "An error occurred during resume analysis." });
    }
  });

  // Secure Resume Builder - Polish Single Bullet Route
  app.post("/api/resume/polish-bullet", async (req: any, res: any) => {
    const { bulletText, targetRole } = req.body;
    if (!bulletText) {
      return res.status(400).json({ error: "Bullet text is required" });
    }

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ 
          error: "GEMINI_API_KEY is not configured in the server environment." 
        });
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const systemInstruction = `You are a professional resume writer and ATS expert.
Your goal is to polish a single resume bullet point or experience sentence to be highly professional, impactful, and ATS-friendly.
Ensure the output uses strong action verbs, states the task clearly, and outlines an impactful result or metric if applicable.
Return the output in a strict JSON object with properties 'polishedText' and 'explanation'.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [
          { role: 'user', parts: [{ text: `Polish this bullet point: "${bulletText}" for a target role of: "${targetRole || 'Professional'}"` }] }
        ],
        config: {
          systemInstruction,
          temperature: 0.3,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              polishedText: { type: Type.STRING, description: "The polished, professional, metrics-driven bullet point sentence" },
              explanation: { type: Type.STRING, description: "A brief, encouraging explanation of why this was polished this way" }
            },
            required: ["polishedText", "explanation"]
          }
        }
      });

      const data = JSON.parse(response.text || "{}");
      res.json(data);
    } catch (error: any) {
      console.error("Error polishing resume bullet point:", error);
      res.status(500).json({ error: error.message || "An error occurred while polishing the bullet point." });
    }
  });

  // Vite integration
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
