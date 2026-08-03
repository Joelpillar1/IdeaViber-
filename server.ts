import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

async function startServer() {
  const app = express();
  app.use(express.json());

  const PORT = 3000;

  // Initialize Gemini client on demand / lazily
  let aiClient: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI {
    if (!aiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error('GEMINI_API_KEY environment variable is not configured.');
      }
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    }
    return aiClient;
  }

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // AI Blueprint Generator Endpoint
  app.post('/api/generate-blueprint', async (req, res) => {
    try {
      const { ideaText, category } = req.body;
      if (!ideaText || typeof ideaText !== 'string' || ideaText.trim().length === 0) {
        return res.status(400).json({ error: 'Please provide a valid app idea description.' });
      }

      const ai = getGeminiClient();

      const prompt = `Analyze this app idea or concept and generate an execution-ready human-crafted blueprint for an indie hacker / founder:
Input Idea: "${ideaText}"
${category ? `Preferred Category: "${category}"` : ''}

Provide an exhaustive, realistic blueprint with actionable stack recommendations, a copy-paste AI system prompt for Cursor/Claude, starter boilerplate code snippet, and a step-by-step 0-to-1 marketing battleplan. Use "Potential" instead of "EST" in estimatedMRR (e.g. "$15,000/mo Potential").`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          systemInstruction:
            'You are an expert product strategist, indie hacker, and full-stack software architect. Generate hyper-actionable, real-world tech stack recommendations, copy-paste AI prompt engineering for Cursor/Claude, and viral marketing playbooks. Avoid fluff or generic generic buzzwords.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              tagline: { type: Type.STRING },
              category: { type: Type.STRING },
              estimatedMRR: { type: Type.STRING },
              timeToMVP: { type: Type.STRING },
              trendingScore: { type: Type.NUMBER },
              vibeScore: {
                type: Type.OBJECT,
                properties: {
                  score: { type: Type.NUMBER },
                  level: { type: Type.STRING },
                  buildTime: { type: Type.STRING },
                  breakdown: { type: Type.STRING },
                },
                required: ['score', 'level', 'buildTime', 'breakdown'],
              },
              overview: {
                type: Type.OBJECT,
                properties: {
                  problem: { type: Type.STRING },
                  targetMarket: { type: Type.STRING },
                  whyNow: { type: Type.STRING },
                  marketValidation: { type: Type.STRING },
                  competitorGap: { type: Type.STRING },
                },
                required: ['problem', 'targetMarket', 'whyNow', 'marketValidation', 'competitorGap'],
              },
              recommendedStack: {
                type: Type.OBJECT,
                properties: {
                  frontend: { type: Type.STRING },
                  backend: { type: Type.STRING },
                  database: { type: Type.STRING },
                  aiModels: { type: Type.STRING },
                  auth: { type: Type.STRING },
                  payments: { type: Type.STRING },
                  hosting: { type: Type.STRING },
                  mobile: { type: Type.STRING },
                },
                required: ['frontend', 'backend', 'database', 'auth', 'payments'],
              },
              starterPrompt: { type: Type.STRING },
              templateBoilerplate: { type: Type.STRING },
              marketingStrategy: {
                type: Type.OBJECT,
                properties: {
                  first100Users: { type: Type.STRING },
                  distributionChannels: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  twitterHook: { type: Type.STRING },
                  productHuntHook: { type: Type.STRING },
                  positioning: { type: Type.STRING },
                  monetizationHooks: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                },
                required: ['first100Users', 'distributionChannels', 'twitterHook', 'positioning'],
              },
              similarSuccessfulApps: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    estMRR: { type: Type.STRING },
                    description: { type: Type.STRING },
                  },
                  required: ['name', 'estMRR', 'description'],
                },
              },
              costModel: {
                type: Type.OBJECT,
                properties: {
                  canStartFree: { type: Type.BOOLEAN },
                  estMvpMonthlyCost: { type: Type.STRING },
                  costTypeSummary: { type: Type.STRING },
                  costEfficiencyRatio: { type: Type.STRING },
                  costBreakdown: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        service: { type: Type.STRING },
                        category: { type: Type.STRING },
                        freeTier: { type: Type.STRING },
                        paidTier: { type: Type.STRING },
                        isFreeEligible: { type: Type.BOOLEAN },
                      },
                      required: ['service', 'category', 'freeTier', 'paidTier', 'isFreeEligible'],
                    },
                  },
                  scalingStages: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        stage: { type: Type.STRING },
                        userRange: { type: Type.STRING },
                        estMonthlyCost: { type: Type.STRING },
                        infrastructure: {
                          type: Type.ARRAY,
                          items: { type: Type.STRING },
                        },
                        scalingTrigger: { type: Type.STRING },
                      },
                      required: ['stage', 'userRange', 'estMonthlyCost', 'infrastructure', 'scalingTrigger'],
                    },
                  },
                },
                required: ['canStartFree', 'estMvpMonthlyCost', 'costTypeSummary', 'costBreakdown', 'scalingStages'],
              },
            },
            required: [
              'title',
              'tagline',
              'category',
              'estimatedMRR',
              'timeToMVP',
              'trendingScore',
              'vibeScore',
              'overview',
              'recommendedStack',
              'starterPrompt',
              'templateBoilerplate',
              'marketingStrategy',
              'similarSuccessfulApps',
            ],
          },
        },
      });

      const blueprintData = JSON.parse(response.text || '{}');
      res.json({ success: true, blueprint: blueprintData });
    } catch (err: any) {
      console.error('Error generating blueprint:', err);
      res.status(500).json({
        success: false,
        error: err.message || 'Failed to generate custom AI blueprint.',
      });
    }
  });

  // Real Market Validation Analyzer Endpoint
  app.post('/api/validate-market', async (req, res) => {
    try {
      const { query } = req.body;
      if (!query || typeof query !== 'string' || query.trim().length === 0) {
        return res.status(400).json({ error: 'Please enter a keyword, niche, or startup idea to validate.' });
      }

      const ai = getGeminiClient();

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Analyze market demand, search intent, willingness to pay, and competition for this startup niche: "${query}"`,
        config: {
          systemInstruction: 'You are a veteran SaaS market analyst and indie hacker strategist. Evaluate market validation metrics with precision.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              niche: { type: Type.STRING },
              validationScore: { type: Type.NUMBER },
              searchVolume: { type: Type.STRING },
              demandProof: { type: Type.STRING },
              painSeverity: { type: Type.STRING },
              willingnessToPay: { type: Type.STRING },
              competitorGap: { type: Type.STRING },
              targetAudience: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              organicChannels: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              freeTierLaunchCost: { type: Type.STRING },
            },
            required: [
              'niche',
              'validationScore',
              'searchVolume',
              'demandProof',
              'painSeverity',
              'willingnessToPay',
              'competitorGap',
              'targetAudience',
              'organicChannels',
              'freeTierLaunchCost',
            ],
          },
        },
      });

      const validationResult = JSON.parse(response.text || '{}');
      res.json({ success: true, data: validationResult });
    } catch (err: any) {
      console.error('Error validating market:', err);
      res.status(500).json({
        success: false,
        error: err.message || 'Failed to perform market validation.',
      });
    }
  });

  // Vite middleware for development vs Static in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[ideaviber] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
