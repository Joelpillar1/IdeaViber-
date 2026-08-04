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

  // Helper to resolve GitHub token from various secret names
  function getGithubToken(): string | undefined {
    return (
      process.env.GITHUB_TOKEN ||
      process.env.GITHUB_KEY ||
      process.env.GITHUB_API_KEY ||
      process.env.GH_TOKEN ||
      process.env.GITHUB_PAT ||
      process.env.GITHUB_SECRET
    );
  }

  // Check GitHub Token connection status
  app.get('/api/github/status', (req, res) => {
    const token = getGithubToken();
    res.json({
      connected: Boolean(token),
      tokenName: token ? 'GitHub Key Detected' : 'No GitHub Key configured',
    });
  });

  // Fetch real-time repository from GitHub + analyze README with Gemini
  app.post('/api/github/fetch-repo', async (req, res) => {
    try {
      const { repoUrlOrName } = req.body;
      if (!repoUrlOrName || typeof repoUrlOrName !== 'string' || repoUrlOrName.trim().length === 0) {
        return res.status(400).json({ error: 'Please provide a valid GitHub repository name or URL (e.g. owner/repo).' });
      }

      // Sanitize owner and repo
      let cleanedInput = repoUrlOrName.trim();
      cleanedInput = cleanedInput.replace(/^https?:\/\/github\.com\//, '');
      cleanedInput = cleanedInput.replace(/\/$/, '');
      const parts = cleanedInput.split('/');
      
      if (parts.length < 2) {
        return res.status(400).json({ error: 'Invalid repository format. Please use "owner/repo" or full GitHub URL.' });
      }

      const owner = parts[0];
      const repoName = parts[1];

      const token = getGithubToken();
      const headers: Record<string, string> = {
        'User-Agent': 'IdeaViber-App',
        Accept: 'application/vnd.github.v3+json',
      };
      if (token) {
        headers['Authorization'] = token.startsWith('Bearer ') || token.startsWith('token ') ? token : `Bearer ${token}`;
      }

      // Fetch repo metadata from GitHub API
      const repoRes = await fetch(`https://api.github.com/repos/${owner}/${repoName}`, { headers });
      if (!repoRes.ok) {
        if (repoRes.status === 404) {
          return res.status(404).json({ error: `GitHub repository "${owner}/${repoName}" was not found.` });
        }
        const errText = await repoRes.text();
        return res.status(repoRes.status).json({ error: `GitHub API error (${repoRes.status}): ${errText}` });
      }

      const repoData: any = await repoRes.json();

      // Fetch repo README
      let readmeText = '';
      try {
        const readmeRes = await fetch(`https://api.github.com/repos/${owner}/${repoName}/readme`, { headers });
        if (readmeRes.ok) {
          const readmeJson: any = await readmeRes.json();
          if (readmeJson.content) {
            readmeText = Buffer.from(readmeJson.content, 'base64').toString('utf-8');
          }
        }
      } catch (e) {
        console.warn('Could not fetch README for', owner, repoName, e);
      }

      // Format star count nicely
      const rawStars = repoData.stargazers_count || 0;
      let formattedStars = `${rawStars}`;
      if (rawStars >= 1000) {
        formattedStars = `${(rawStars / 1000).toFixed(1)}k⭐`;
      } else {
        formattedStars = `${rawStars}⭐`;
      }

      // Truncate README text for prompt
      const truncatedReadme = readmeText.slice(0, 6000);

      // Now pass to Gemini AI to generate turnkey startup ideas based on actual README
      const ai = getGeminiClient();

      const aiPrompt = `Analyze this open-source GitHub repository and its official README content to propose 2 to 3 turnkey, monetizable SaaS / startup product ideas that indie hackers can build on top of this foundation.

GitHub Repo: ${repoData.full_name}
Stars: ${formattedStars} (${rawStars} stargazers)
Description: ${repoData.description || 'No description provided'}
Language: ${repoData.language || 'Unknown'}
License: ${repoData.license?.spdx_id || repoData.license?.name || 'Open Source'}

README Content:
"""
${truncatedReadme || repoData.description || 'No README available'}
"""

Generate 2-3 high-potential monetizable startup ideas directly derived from what this repository does. Follow the JSON schema strictly.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: aiPrompt,
        config: {
          systemInstruction:
            'You are a elite SaaS founder and open-source monetization strategist. Analyze the given GitHub repository and its actual README file to output structured startup product ideas. Ensure ideas are practical, highly profitable, and tailored to the repo capabilities.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              category: { type: Type.STRING },
              tagline: { type: Type.STRING },
              description: { type: Type.STRING },
              keyCapabilities: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              ideasToBuild: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING },
                    tagline: { type: Type.STRING },
                    estimatedMRR: { type: Type.STRING },
                    mvpTime: { type: Type.STRING },
                    difficulty: { type: Type.STRING },
                    targetAudience: { type: Type.STRING },
                    monetization: { type: Type.STRING },
                    howToBuild: { type: Type.STRING },
                    aiPromptSpec: { type: Type.STRING },
                  },
                  required: [
                    'id',
                    'title',
                    'tagline',
                    'estimatedMRR',
                    'mvpTime',
                    'difficulty',
                    'targetAudience',
                    'monetization',
                    'howToBuild',
                    'aiPromptSpec',
                  ],
                },
              },
            },
            required: ['category', 'tagline', 'description', 'keyCapabilities', 'ideasToBuild'],
          },
        },
      });

      const aiResult = JSON.parse(response.text || '{}');

      const customRepoObj = {
        id: repoData.name.toLowerCase().replace(/[^a-z0-9-]/g, '-'),
        name: repoData.name,
        repoUrl: repoData.html_url,
        stars: formattedStars,
        category: aiResult.category || 'Developer Tools',
        language: repoData.language || 'TypeScript',
        license: repoData.license?.spdx_id || 'MIT',
        tagline: aiResult.tagline || repoData.description || 'Open source foundation for modern applications.',
        description: aiResult.description || repoData.description || 'Open source repository.',
        keyCapabilities: aiResult.keyCapabilities && aiResult.keyCapabilities.length > 0
          ? aiResult.keyCapabilities
          : [
              `Official stars count: ${formattedStars}`,
              `Primary language: ${repoData.language || 'Multi-language'}`,
              `License: ${repoData.license?.name || 'Open source'}`,
              'Community-backed open source foundation'
            ],
        ideasToBuild: aiResult.ideasToBuild || [],
        isLiveFetched: true,
        fetchedAt: new Date().toISOString(),
      };

      res.json({ success: true, repo: customRepoObj, githubMetadata: { rawStars, owner, repoName, hasToken: Boolean(token) } });
    } catch (err: any) {
      console.error('Error fetching GitHub repo:', err);
      res.status(500).json({
        success: false,
        error: err.message || 'Failed to fetch and analyze GitHub repository.',
      });
    }
  });

  // Search popular GitHub repositories
  app.get('/api/github/trending', async (req, res) => {
    try {
      const token = getGithubToken();
      const headers: Record<string, string> = {
        'User-Agent': 'IdeaViber-App',
        Accept: 'application/vnd.github.v3+json',
      };
      if (token) {
        headers['Authorization'] = token.startsWith('Bearer ') || token.startsWith('token ') ? token : `Bearer ${token}`;
      }

      const githubRes = await fetch('https://api.github.com/search/repositories?q=stars:>15000+is:public&sort=stars&order=desc&per_page=12', { headers });
      if (!githubRes.ok) {
        const errText = await githubRes.text();
        return res.status(githubRes.status).json({ error: `GitHub API error: ${errText}` });
      }

      const data: any = await githubRes.json();
      const items = (data.items || []).map((item: any) => ({
        fullName: item.full_name,
        name: item.name,
        owner: item.owner?.login,
        stars: item.stargazers_count,
        formattedStars: item.stargazers_count >= 1000 ? `${(item.stargazers_count / 1000).toFixed(1)}k⭐` : `${item.stargazers_count}⭐`,
        description: item.description,
        language: item.language,
        url: item.html_url,
      }));

      res.json({ success: true, repos: items, hasToken: Boolean(token) });
    } catch (err: any) {
      console.error('Error fetching trending repos:', err);
      res.status(500).json({ success: false, error: err.message || 'Failed to fetch trending repos' });
    }
  });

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
            'You are an expert product strategist, indie hacker, and full-stack software architect. Generate hyper-actionable, real-world tech stack recommendations, copy-paste AI prompt engineering for Cursor/Claude, and viral marketing playbooks. Avoid fluff or generic buzzwords. IMPORTANT FOR SYSTEM PROMPT (starterPrompt): The starterPrompt MUST NOT be generic. It MUST be extremely detailed, concise, specific, and accurate — describing every page/view, component, data model, API endpoint, and key JavaScript/TypeScript function in depth. IMPORTANT FOR MARKETING PLAYBOOK (marketingStrategy): The 0-to-1 Growth & Marketing Battleplan MUST be detailed, genuine, proven, and specific. Include exact community names (e.g., r/SaaS, r/Entrepreneur, Indie Hackers, specific Slack/Discord groups), explicit cold outreach tactics for first 100 users, high-converting X/Twitter thread hooks, Product Hunt launch taglines, and clear positioning. IMPORTANT FOR DOMAINS & HOSTING: ALWAYS explicitly include a "Custom Brand Domain" cost (~$10–$14/year or ~$1.00/month) in the costBreakdown array and factor it into estMvpMonthlyCost. Do not assume free .vercel.app subdomains as the primary domain; present Vercel / Cloudflare as an optional $0/mo hosting choice alongside the required custom domain. FOR MOBILE APPS: ALWAYS explicitly include the "Apple Developer Program & App Store Fee" ($99/year mandatory membership fee + 15% App Store Small Business commission) in costBreakdown and factor it into estMvpMonthlyCost. ALWAYS add the strategy advice "Starting with iOS Users is advisable, you can add Android later" in the launch strategy or stage-to-scale notes for mobile apps.',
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
          systemInstruction: 'You are a veteran SaaS market analyst and indie hacker strategist. Evaluate market validation metrics with precision. For freeTierLaunchCost, ALWAYS include a custom domain registration fee (~$10–$14/yr or ~$1/mo) plus any store fees if mobile, presenting Vercel or Cloudflare as an optional $0/mo hosting choice alongside the required custom domain.',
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
