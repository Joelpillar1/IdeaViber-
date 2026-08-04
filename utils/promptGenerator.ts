import { IdeaKit } from '../types';

export function getDetailedStarterPrompt(idea: Partial<IdeaKit>): string {
  if (!idea) return '';

  const rawPrompt = idea.starterPrompt || '';
  const title = idea.title || 'App Specification';
  const category = idea.category || 'Web Application';
  const stack = idea.recommendedStack || {
    frontend: 'React + TypeScript + Tailwind CSS',
    backend: 'Express Node.js / Serverless API',
    database: 'Supabase Postgres',
    aiModels: 'Gemini 3.6 Flash',
    auth: 'Supabase Auth',
    payments: 'Stripe / RevenueCat',
    hosting: 'Vercel / Cloudflare Pages',
  };

  const isMobile = Boolean(
    idea.platforms?.some((p) => p.toLowerCase().includes('ios') || p.toLowerCase().includes('android')) ||
      category.toLowerCase().includes('mobile')
  );

  return `SYSTEM PROMPT & EXECUTION ARCHITECTURE: ${title.toUpperCase()}

# 1. APPLICATION OVERVIEW & IDENTITY
- Name: ${title}
- Tagline: ${idea.tagline || ''}
- Platform Target: ${idea.platforms?.join(', ') || 'Web & Mobile'} (${category})
- Primary Objective: ${idea.overview?.problem || 'Provide high-utility automated workflow solution.'}
- Target Audience: ${idea.overview?.targetMarket || 'End users & professional operators.'}

# 2. COMPLETE TECH STACK & SYSTEM ARCHITECTURE
- Frontend Framework: ${stack.frontend}
- Backend Service: ${stack.backend}
- Database & Persistence: ${stack.database}
- AI Models & Processing: ${stack.aiModels || 'Gemini 3.6 Flash API'}
- Authentication & RLS: ${stack.auth}
- Payment & In-App Purchases: ${stack.payments}
- Hosting & CDN: ${stack.hosting}

# 3. PAGE-BY-PAGE SPECIFICATIONS & CORE VIEWS

## View 1: Main Dashboard & Primary Workspace (/ or Home View)
- Header & Navigation: Clean status header with active user status, notification indicators, theme toggle, and secondary navigation.
- Input & Action Bar: Primary trigger zone (drag-and-drop file upload, camera viewfinder, or multi-line query field) with real-time input validation.
- Live Processing Canvas: Operational area displaying active processing state, real-time streaming feedback, and interactive result visualizers.
- Quick Metrics & History Drawer: Access to recent saved runs, remaining daily quota usage, and quick-export controls.

## View 2: Detailed Inspection & Interactive Workspace (/item/:id or Inspector View)
- Secondary Control Panel: Fine-tuning sliders, parameter toggles, model temperature controls, and format selectors (PDF, Markdown, JSON).
- Main Content Viewer: High-fidelity output view featuring code syntax highlighting, LaTeX math formatting, audio waveform timeline, or rich text editor.
- Interactive AI Assistant Sidebar: Context-aware sidebar drawer for asking follow-up questions, requesting revisions, or generating variations.

## View 3: History, Analytics & Saved Collections (/history)
- Filterable Data Grid: Searchable data table listing historical records with category tags, execution timestamps, and batch actions.
- Detail Slide-over / Modal: Full historical review displaying raw input parameters, execution outputs, and 1-click re-run triggers.

## View 4: User Profile, Billing & API Key Settings (/settings)
- Account & Subscription Manager: Current plan status, usage meters, tier upgrade modals, and payment method settings.
- API Credentials & Preferences: Secure local/cloud key management, theme customization, and notification preferences.

# 4. CORE FUNCTIONAL SPECIFICATIONS & KEY FUNCTIONS

- Function: initializeAppSession()
  - Description: Validates user auth tokens, retrieves active session state from Supabase/Postgres, and initializes local React stores.
- Function: executeCoreEngine(payload: CoreInputPayload): Promise<EngineResponse>
  - Description: Validates payload parameters, sends request to backend Express route, handles Gemini 3.6 Flash streaming chunks, and updates UI state with loading progress.
- Function: parseAndValidateResponse(rawOutput: string): ValidatedOutput
  - Description: Sanitizes AI output, extracts JSON/LaTeX/Markdown payloads, and handles edge-case errors gracefully.
- Function: saveUserArtifact(artifactData: ArtifactModel): Promise<void>
  - Description: Persists execution results to Supabase Postgres with strict Row Level Security (RLS) policies and updates local cache.
- Function: exportArtifact(format: 'pdf' | 'json' | 'md' | 'csv'): void
  - Description: Formats current view data and triggers a clean client-side file download.

# 5. CORE EXECUTABLE PROMPT INSTRUCTIONS

${rawPrompt.trim()}

# 6. DESIGN SYSTEM & UI GUIDELINES
- Aesthetic: High-contrast, clean dark-mode visual hierarchy with warm accents (#da684a, #e58e38) and subtle hairline borders (#2e2a25).
- Responsiveness: Desktop-first precision with mobile-first fluid layout constraints (sm:, md:, lg:, xl:).
- Interactive Feedback: Top progress bar transitions, skeleton loaders, toast notifications for success/error events, and optimistic UI updates.`;
}
