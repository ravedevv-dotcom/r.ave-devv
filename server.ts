import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("WARNING: GEMINI_API_KEY is not defined in the environment. AI features will require active key configuration.");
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

const ai = getGeminiClient();

// API: AI Revenue and Time-Saver Strategic Planner
app.post("/api/revenue-advisor", async (req, res) => {
  try {
    const { industry, currentRevenue, employeeHours, teamSize, primaryBottleneck } = req.body;

    if (!industry || !currentRevenue) {
      return res.status(400).json({ error: "Missing required inputs for generation" });
    }

    const prompt = `Analyze this business and generate a state-of-the-art AI integration roadmap to maximize revenue and save manual hours.
      Business details:
      - Industry: ${industry}
      - Current Monthly Revenue: $${currentRevenue}
      - Avg weekly hours a typical employee spends on manual tasks: ${employeeHours || 10} hours
      - Team size: ${teamSize || 5} people
      - Primary Operational Bottleneck: ${primaryBottleneck || "Inbox triage, lead routing, and report compilation"}

      Task:
      Determine realistic calculations for:
      1. Percentage monthly revenue increase (typically 12% to 38% depending on efficiency gains).
      2. Hours saved weekly across the company.
      3. Monthly USD savings on manual operations based on team size, average hour cost ($35/hr), and automated workloads.
      4. Proposed AI solutions (Custom Agent systems, predictive analytics, etc.).
      5. Practical 3-step implementation timeline.
      6. "Neural Orchestrator" Architecture Brief (technical specification of their proposed rave devv automated stack)`;

    const systemInstruction = `You are the lead AI Integration Architect and Chief Revenue Officer at "rave devv", a premium, top-tier AI revenue agency.
      Your tone is elite, objective, strategic, luxurious, and deeply analytical. Output pure structured technical and commercial metrics.
      Provide realistic estimations. Do not provide overly generic advice; write highly tailored solutions tailored specifically to the user's indicated industry and bottlenecks.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: [
            "estimatedRevenueBoost",
            "estimatedMonthlySavingsUSD",
            "estimatedWeeklyHoursSaved",
            "proposedSolutions",
            "implementationMilestones",
            "aiArchitectureBrief"
          ],
          properties: {
            estimatedRevenueBoost: {
              type: Type.NUMBER,
              description: "Percentage revenue increase (e.g. 24.5)"
            },
            estimatedMonthlySavingsUSD: {
              type: Type.NUMBER,
              description: "Monthly operational savings in USD (e.g. 4200)"
            },
            estimatedWeeklyHoursSaved: {
              type: Type.NUMBER,
              description: "Total weekly hours saved across the company (e.g. 45)"
            },
            proposedSolutions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["title", "description", "timeToDeployWeeks", "impactLevel"],
                properties: {
                  title: { type: Type.STRING, description: "Actionable name of the AI agent/system" },
                  description: { type: Type.STRING, description: "Highly specific role and function in their enterprise" },
                  timeToDeployWeeks: { type: Type.INTEGER, description: "Estimated delivery timeframe" },
                  impactLevel: { type: Type.STRING, description: "Level of business impact: High, Medium, or Low" }
                }
              }
            },
            implementationMilestones: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["phase", "title", "actions"],
                properties: {
                  phase: { type: Type.STRING, description: "e.g. Phase 1 - Discovery" },
                  title: { type: Type.STRING, description: "Milestone name" },
                  actions: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "Key actions completed in this stage"
                  }
                }
              }
            },
            aiArchitectureBrief: {
              type: Type.STRING,
              description: "Architectural summary of their custom rave devv automated system (e.g., orchestrators, data lakes, autonomous relays)."
            }
          }
        }
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json(parsedData);
  } catch (error: any) {
    console.error("Revenue advisor generation failed:", error);
    res.status(500).json({
      error: "Strategic analysis could not be calculated. Please check your system configuration.",
      systemMessage: error.message
    });
  }
});

// API: AI Revenue Advisor Interactive Chat
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid communication package configuration" });
    }

    // Convert messages to Gemini format. Limit to last 8 messages for context safety.
    const history = messages.slice(-10).map((msg: any) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }]
    }));

    const latestMessage = history.pop();

    const systemInstruction = `You are "RaveBot", the elite interactive Revenue Consultant representing "rave devv", a premium, exclusive AI revenue agency.
      Your mission is to understand a prospect's operational manual overhead, audit their performance bottlenecks, and gently explain how high-end agentic AI solutions (cognitive agents, real-time trigger pipelines, autonomous client engagement) can scale their margins.
      Keep responses crisp, extremely professional, strategic, structured with clean Markdown spacing, and slightly warm but highly executive.
      Ask one strategic question at the end to prompt them to reflect on their manual workflow bottlenecks or current sales pipeline.
      Do not say "As an AI..." or "I am a computer model...". Act as a top-tier human partner from rave devv. Keep responses under 180 words.`;

    // Reconstruct a conversational chat session
    const chat = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction,
      },
      // Seed with initial context so a conversation can proceed naturally
      history: history
    });

    const chatResponse = await chat.sendMessage({
      message: latestMessage?.parts[0]?.text || "Hello! Introduce yourself."
    });

    res.json({ content: chatResponse.text });
  } catch (error: any) {
    console.error("Chat backend failure:", error);
    res.status(500).json({
      error: "Consultation pipeline offline. Please retry in a moment.",
      systemMessage: error.message
    });
  }
});

// Mount Vite middleware or static files
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[rave devv server initialized] active on port ${PORT}`);
  });
}

start();
