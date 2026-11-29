# CareerCompass AI

**CareerCompass AI** is an editorial AI-powered career development platform designed to help students translate their academic foundation, technical skills, and weekly availability into a clear career direction and a structured 12-week learning roadmap.

---

## Core Capabilities

1. **Guided Student Onboarding**  
   A six-step intake flow capturing the student's name, education & year of study, existing technical skills, areas of interest, preferred career or target role, and weekly learning hours.

2. **AI Career Recommendations (`Career Explorer`)**  
   Evaluates the student's actual profile using Google's Gemini API (`gemini-4-hydrogen` via `@google/genai`) on a secure Express backend, presenting 4 matched technology roles with tailored rationale and essential skill checklists.

3. **Skill Gap Analysis**  
   Compares the student's existing skill set against the chosen career's requirements, clearly separating:
   - **Skills already possessed**
   - **Skills requiring improvement**
   - **Missing skills**

4. **Personalised 12-Week Learning Roadmap (`My Roadmap`)**  
   Generates a week-by-week curriculum organized into three phases (*Foundations & Core Gaps*, *Applied Systems & Integration*, and *Portfolio & Career Readiness*), complete with weekly learning topics, recommended activities, practical tasks, and expected outcomes.

5. **Interactive Progress Tracking (`My Progress` & `Dashboard`)**  
   Students can mark activities and practical tasks complete directly inside their roadmap or progress ledger. Completion percentages, milestone counts, remaining tasks, and phase progress bars update immediately and persist in `localStorage`.

6. **Transparent Fallback Engine**  
   If `GEMINI_API_KEY` is unconfigured or the upstream Gemini API is unavailable, the backend transparently switches to a deterministic career-skill mapping engine (`server/careerFallback.ts`) that still computes recommendations, skill gaps, and 12-week roadmaps directly from the student's entered profile—and explicitly discloses the source in the UI.

---

## Technology Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4
- **Typography & Design:** Instrument Serif & DM Sans, editorial ivory/forest/wine/brass/sage color system
- **Motion & Icons:** Framer Motion (`motion/react` with `prefers-reduced-motion` support), Lucide Icons (`lucide-react`)
- **Backend & AI:** Express (`server.ts`), Google GenAI SDK (`@google/genai`) using server-side `GEMINI_API_KEY`
- **Persistence:** Browser `localStorage` for student profile, generated plans, and task progress

---

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and set your Gemini API key:
   ```bash
   cp .env.example .env
   ```
   ```env
   GEMINI_API_KEY="your_gemini_api_key_here"
   ```
   *(If left unset, the application runs with its deterministic career-skill mapping fallback and indicates this in the workspace.)*

3. **Run in development mode:**
   ```bash
   npm run dev
   ```
   The full-stack Express + Vite server runs on `http://localhost:3000`.

4. **Build and run for production:**
   ```bash
   npm run build
   npm start
   ```

---

## Project Structure

```text
├── server.ts                      # Express server, Vite middleware, and Gemini API routes
├── server/
│   └── careerFallback.ts          # Deterministic career-skill mapping & roadmap fallback engine
├── src/
│   ├── App.tsx                    # Top-level state orchestration & view transitions
│   ├── index.css                  # Tailwind v4 theme tokens & editorial styling
│   ├── types/
│   │   └── career.ts              # Shared TypeScript interfaces
│   ├── lib/
│   │   ├── api.ts                 # Client fetch wrappers for /api/career/*
│   │   └── storage.ts             # localStorage persistence & progress metrics
│   └── components/
│       ├── LandingPage.tsx        # Editorial landing page & hero
│       ├── CompassGraphic.tsx     # Custom SVG cartographic career compass artwork
│       ├── OnboardingFlow.tsx     # 6-step student onboarding wizard
│       ├── WorkspaceLayout.tsx    # Desktop sidebar & mobile bottom navigation
│       ├── DashboardView.tsx      # Workspace overview & quick task focus
│       ├── CareerExplorerView.tsx # Tailored career recommendation cards
│       ├── RoadmapView.tsx        # Skill Gap Analysis & 12-week accordion roadmap
│       ├── ProgressView.tsx       # Radial gauge, phase bars & milestone ledger
│       ├── AnalysisLoadingState.tsx
│       └── AnimatedNumber.tsx
├── .env.example
└── package.json
```
🚀 Live Demo

https://careercompass-ai-nigg.onrender.com

🎥 Project Demonstration

"Watch Demo Video" (https://drive.google.com/file/d/1w0RLznO2E9CiUOOF2YobFMtUGZ2wz4dR/view?usp=sharing)

💻 Source Code

"GitHub Repository" (https://github.com/Anvithaaa09/careercompass-ai)
