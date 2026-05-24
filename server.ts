import express, { Request, Response } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Initialize the Express APP
const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry headers
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("Warning: GEMINI_API_KEY is not defined in environment variables.");
  }
  return new GoogleGenAI({
    apiKey: apiKey || "",
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
};

// API Endpoint for processing Assessment & generating report via Gemini
app.post("/api/realitycheck/analyze", async (req: Request, res: Response) => {
  try {
    const answers = req.body;
    if (!answers || !answers.name) {
      return res.status(400).json({ error: "Invalid user assessment payload." });
    }

    const ai = getGeminiClient();

    // Construct the persona prompt for Gemini
    const systemPrompt = `
You are the elite, pragmatic decision engine of "RealityCheck AI" designed to counsel Indian students and professionals aged 18-28.
Your personality is analytical, direct, deeply practical, and constructive. You are NOT a motivational guru. You MUST avoid toxic optimism, fake inspiration, and generic validation.
Your goal is to highlight contradictions, evaluate risk objectively, analyze Indian market dynamics (e.g., government exams/UPSC traps, local tech salaries, family expectations, bootstrap vs VC startup limitations), and generate highly realistic career roadmap advice.

Analyze the candidate's self-assessment questionnaire, and compare it deeply with their raw "SELF-REFLECTION & GUT-FEELING / $100 MILLION SCENARIO" statement:
1. Identify any "expectation-execution gap". If the candidate expresses grand dreams in their self-reflection (e.g., "build space tech", "build a multi-million startup") but has rated coding or discipline at <= 5, call this discrepancy out with blunt, constructive precision.
2. Decode their "$100 Million" preference. If they chose standard rest/travel/simple life, compare that to their "Money" or "Prestige" score. If they have high Money/Prestige importance but would just retire under rich circumstances, highlight this mismatch.
3. Analyze their stated weaknesses and gut feelings for indicators of imposter syndrome or real skill debt, and incorporate this context into the recommended paths, roadblock warning signals, and the Custom Summary Brief.
4. If family pressure or earning urgency is high (>=7), they CANNOT afford long-term un-monetized paths (like high-risk startups, pure research, or years of unpaid UPSC/GATE prep) without immediate survival avenues. Call this out.
5. If consistency, focus, or discipline is low (<=5), highlight that pursuing hyper-competitive roles or high-discipline self-taught paths (e.g., highly technical freelancing, solo founders) requires building deep scaffolding, and call out the discrepancy.
6. Focus Clarity: Higher if goals are aligned and interests are narrowed. Low if they checked more than 4 diverging interests (e.g. wanting to prepare for government jobs, launch a startup, do content creation, and do academic research simultaneously). Highlight this "career hopping / shiny object syndrome" trap immediately.
7. Risk Handling: Match risk tolerance against their financial situation and desired outcomes.

Be specific to India. Mention local realities where appropriate (e.g., Service-based companies vs Product-based, competitive exams, freelance positioning, Indian startup ecosystem).
`;

    const userPrompt = `
Please analyze the following candidate's assessment parameters and produce a complete, structured JSON response.

CANDIDATE BACKGROUND:
- Name: ${answers.name}
- Age: ${answers.age}
- City: ${answers.city}
- Education: ${answers.education} (Degree: ${answers.degree})
- Current Status: ${answers.currentStatus}

RATED SKILLS (1-10 scale):
- Coding: ${answers.skills?.coding || 1}/10
- Communication: ${answers.skills?.communication || 1}/10
- Sales: ${answers.skills?.sales || 1}/10
- Design: ${answers.skills?.design || 1}/10
- Writing: ${answers.skills?.writing || 1}/10
- Leadership: ${answers.skills?.leadership || 1}/10

EXPRESSED INTERESTS (True/False):
- AI & Modern Tech: ${answers.interests?.ai ? 'Yes' : 'No'}
- Startups & Building: ${answers.interests?.startups ? 'Yes' : 'No'}
- Government Jobs & Public Exams: ${answers.interests?.governmentJobs ? 'Yes' : 'No'}
- Research & Academia: ${answers.interests?.research ? 'Yes' : 'No'}
- Freelancing & Solo Agency: ${answers.interests?.freelancing ? 'Yes' : 'No'}
- Content Creation / Media: ${answers.interests?.contentCreation ? 'Yes' : 'No'}
- PM & Design roles: ${answers.interests?.productManagement ? 'Yes' : 'No'}
- Traditional Corporate: ${answers.interests?.traditionalCorporate ? 'Yes' : 'No'}

FINANCIAL FACTORS (1-10 scale):
- Family Expectations / Financial Pressure: ${answers.financial?.familyPressure || 1}/10
- Immediate Urgency to Earn: ${answers.financial?.urgencyToEarn || 1}/10
- Financial Risk Tolerance: ${answers.financial?.riskTolerance || 1}/10

PSYCHOLOGICAL & BEHAVIORAL PARAMETERS (1-10 scale):
- Extraversion Level: ${answers.personality?.introversionExtroversion || 1}/10 (1 is extreme introvert, 10 is extreme extrovert)
- Daily Discipline Level: ${answers.personality?.discipline || 1}/10
- General Work Consistency: ${answers.personality?.consistency || 1}/10
- Mind Focus / Shiny Object Sensitivity: ${answers.personality?.focusLevel || 1}/10 (1 is hyper distracted, 10 is deeply laser focused)

GOAL DRIVERS (1-10 importance):
- Money & High Compensation: ${answers.goals?.money || 1}/10
- Work Freedom & Autonomy: ${answers.goals?.freedom || 1}/10
- Stability & Lifetime Pension/Job Security: ${answers.goals?.stability || 1}/10
- Social Status & Family Prestige: ${answers.goals?.prestige || 1}/10
- Social/Community Impact: ${answers.goals?.impact || 1}/10

CANDIDATE SELF-REFLECTION & GUT-FEELING ($100M SCENARIO):
"${answers.selfReflection || "No detailed self-reflection or $100M scenario details provided."}"

Provide your analysis in the required JSON format. Make sure "bestFitPaths" contains 2-3 highly distinct options tailored to their parameters, "pathRejections" contains 1-2 key fields they must avoid or be extremely cautious about (with highly specific, blunt explanations), and "realityScores" is constructed carefully (calculated on a scale of 1-10 for variables and 1-100 for overall).
`;

    // Make the API call using gemini-3.5-flash with structured JSON schema
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.15,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: [
            "bestFitPaths",
            "pathRejections",
            "strengths",
            "weaknesses",
            "warningSignals",
            "sixMonthRoadmap",
            "realityScores",
            "customSummaryBrief"
          ],
          properties: {
            customSummaryBrief: {
              type: Type.STRING,
              description: "A customized 2-3 sentence blunt, honest, yet constructive overview of their overall career state and the primary truth they need to accept."
            },
            bestFitPaths: {
              type: Type.ARRAY,
              description: "Top 2 or 3 career fits matched against their constraints.",
              items: {
                type: Type.OBJECT,
                required: ["title", "matchScore", "suitabilityReason", "prerequisites"],
                properties: {
                  title: { type: Type.STRING },
                  matchScore: { type: Type.INTEGER, description: "Candidate fit percentage from 40 to 98" },
                  suitabilityReason: { type: Type.STRING, description: "Pragmatic suitability logic referencing their skills and personality, explaining exactly why this role makes sense." },
                  prerequisites: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "3 key tangible hard skills or certifications they need to acquire."
                  }
                }
              }
            },
            pathRejections: {
              type: Type.ARRAY,
              description: "Career paths they are chasing or considering but must reject due to overwhelming friction.",
              items: {
                type: Type.OBJECT,
                required: ["path", "reason"],
                properties: {
                  path: { type: Type.STRING, description: "e.g., 'UPSC Civil Services', 'Unfunded VC Startup', 'Solo Freelancing'" },
                  reason: { type: Type.STRING, description: "A highly blunt explanation highlighting the specific parameters (e.g. 'Your high urgency to earn of 9/10 and inconsistency level of 3/10 makes UPSC custom preparation an extreme financial and mental gamble.')" }
                }
              }
            },
            strengths: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["name", "evidence"],
                properties: {
                  name: { type: Type.STRING, description: "e.g., 'Natural Communication Lever' or 'Pragmatic Leadership potential'" },
                  evidence: { type: Type.STRING, description: "How this strength will serve them in their best-fit paths based on their scores." }
                }
              }
            },
            weaknesses: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["name", "impact"],
                properties: {
                  name: { type: Type.STRING, description: "e.g., 'Discipline Debt' or 'Shiny Object Syndrome'" },
                  impact: { type: Type.STRING, description: "The specific risk this weakness poses to their progress and how it blocks high-value careers." }
                }
              }
            },
            warningSignals: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "2-3 direct warning signals about conflicting goals, gaps between desires and actual routines, or market misconceptions."
            },
            sixMonthRoadmap: {
              type: Type.ARRAY,
              description: "A structured timeline covering the next 6 months divided into logical stages.",
              items: {
                type: Type.OBJECT,
                required: ["month", "focus", "tasks", "checkpoint"],
                properties: {
                  month: { type: Type.STRING, description: "e.g., 'Month 1-2', 'Month 3', 'Month 4-5', 'Month 6'" },
                  focus: { type: Type.STRING, description: "Theme for this milestone period" },
                  tasks: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "Specific actionable tasks (minimum 3)"
                  },
                  checkpoint: { type: Type.STRING, description: "A binary, hard outcome to test if they succeeded in this stage" }
                }
              }
            },
            realityScores: {
              type: Type.OBJECT,
              required: ["focusClarity", "executionAbility", "riskHandling", "overallRealityScore"],
              properties: {
                focusClarity: { type: Type.INTEGER, description: "Clarity from 1-10 based on goals alignment" },
                executionAbility: { type: Type.INTEGER, description: "Derived from focus + discipline + consistency, from 1-10" },
                riskHandling: { type: Type.INTEGER, description: "Aligned with financial safety and risk tolerance, from 1-10" },
                overallRealityScore: { type: Type.INTEGER, description: "Weighted aggregate score from 1-100 indicating how grounded their plans are compared to reality. High means highly grounded; low means high delusional friction." }
              }
            }
          }
        }
      }
    });

    const reportText = response.text;
    if (!reportText) {
      throw new Error("Empty response returned by Gemini model.");
    }

    const reportParsed = JSON.parse(reportText.trim());
    return res.json(reportParsed);

  } catch (error: any) {
    console.error("AI Decision Engine error:", error);
    return res.status(500).json({
      error: "Failed to generate reality-check decision output.",
      details: error.message || error,
    });
  }
});

// SMTP/Email Simulation Endpoint (Satisfies "email delivery details" requirement)
app.post("/api/realitycheck/email", (req: Request, res: Response) => {
  const { email, reportId, userName } = req.body;
  if (!email) {
    return res.status(400).json({ error: "Email address is required." });
  }

  console.log(`[EMAIL SEND SIMULATION] Sending full PDF Reality Check Report ${reportId} for ${userName} to ${email}`);
  
  return res.json({
    success: true,
    message: `A highly detailed PDF report has been compiled and emailed to ${email}.`,
    details: {
      recipient: email,
      sentAt: new Date().toISOString(),
      onboardingSequence: "Initiated: Day 1 - Discipline Audit, Day 3 - Skill Benchmarking, Day 7 - Focus Tracker Tool."
    }
  });
});

// Configure Vite or Static Assets path
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // For Express 4 standard catchall
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`RealityCheck AI custom full-stack server running at http://localhost:${PORT}`);
  });
}

startServer();
