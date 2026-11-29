import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai';
import {
  buildFallbackRecommendations,
  buildFallbackAnalysisAndRoadmap,
  type FallbackStudentProfile,
  type FallbackCareerRecommendation,
} from './server/careerFallback.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const GEMINI_MODEL = 'gemini-4-hydrogen';

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.trim() === '') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function sanitizeProfile(body: unknown): FallbackStudentProfile | null {
  if (!body || typeof body !== 'object') return null;
  const raw = body as Record<string, unknown>;
  const name = typeof raw.name === 'string' ? raw.name.trim() : '';
  const education = typeof raw.education === 'string' ? raw.education.trim() : '';
  const yearOfStudy = typeof raw.yearOfStudy === 'string' ? raw.yearOfStudy.trim() : '';
  const targetRole = typeof raw.targetRole === 'string' ? raw.targetRole.trim() : '';
  const hoursRaw = Number(raw.hoursPerWeek);
  const hoursPerWeek = Number.isFinite(hoursRaw) ? Math.max(2, Math.min(50, Math.round(hoursRaw))) : 8;

  const skills = Array.isArray(raw.skills)
    ? raw.skills.filter((s): s is string => typeof s === 'string' && s.trim().length > 0).map((s) => s.trim())
    : [];
  const interests = Array.isArray(raw.interests)
    ? raw.interests.filter((s): s is string => typeof s === 'string' && s.trim().length > 0).map((s) => s.trim())
    : [];

  if (!name || !education) {
    return null;
  }

  return {
    name,
    education,
    yearOfStudy: yearOfStudy || 'Undergraduate',
    skills,
    interests,
    targetRole: targetRole || 'Open to AI suggestions',
    hoursPerWeek,
  };
}

function formatGeminiError(err: unknown): string {
  if (err instanceof Error) {
    let msg = err.message || 'Unknown Gemini API error';
    try {
      const parsed = JSON.parse(msg) as { error?: { message?: string; code?: number } };
      if (parsed?.error?.message) {
        msg = parsed.error.message;
      }
    } catch {
      // Keep original message if not JSON
    }
    if (msg.includes('API_KEY_INVALID') || msg.includes('400')) {
      return 'Gemini API key appears invalid. Switched to curated career-skill mapping.';
    }
    if (msg.includes('PERMISSION_DENIED') || msg.includes('403')) {
      return 'Gemini API permission denied. Switched to curated career-skill mapping.';
    }
    if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429')) {
      return 'Gemini API rate limit reached. Switched to curated career-skill mapping.';
    }
    if (msg.includes('high demand') || msg.includes('503') || msg.includes('UNAVAILABLE')) {
      return 'Gemini AI is temporarily experiencing high demand. Switched to curated career-skill mapping.';
    }
    return `Gemini API unavailable (${msg.slice(0, 110)}). Switched to curated career-skill mapping.`;
  }
  return 'Gemini API unavailable. Switched to curated career-skill mapping.';
}

async function withGeminiRetry<T>(fn: () => Promise<T>, maxAttempts = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      const timeoutPromise = new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('Gemini request timed out')), 10000)
      );
      return await Promise.race([fn(), timeoutPromise]);
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message : '';
      const isTransient =
        msg.includes('503') || msg.includes('UNAVAILABLE') || msg.includes('high demand');
      if (!isTransient || attempt === maxAttempts) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 650 * attempt));
    }
  }
  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    const hasKey = Boolean(
      process.env.GEMINI_API_KEY &&
        process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY' &&
        process.env.GEMINI_API_KEY.trim() !== ''
    );
    res.json({ status: 'ok', geminiConfigured: hasKey });
  });

  app.post('/api/career/recommend', async (req, res) => {
    const profile = sanitizeProfile(req.body);
    if (!profile) {
      res.status(400).json({ error: 'Valid student profile (name and education) is required.' });
      return;
    }

    const ai = getAiClient();
    if (!ai) {
      const recommendations = buildFallbackRecommendations(profile);
      res.json({
        source: 'fallback',
        notice: 'Gemini API key is not configured in the server environment. Showing recommendations from the curated career-skill mapping engine.',
        generatedAt: new Date().toISOString(),
        recommendations,
      });
      return;
    }

    try {
      const prompt = [
        `Analyze this student's profile and recommend exactly 4 distinct, realistic technology careers tailored specifically to their background.`,
        `Student Name: ${profile.name}`,
        `Education: ${profile.education} (${profile.yearOfStudy})`,
        `Current Technical Skills: ${profile.skills.length ? profile.skills.join(', ') : 'None listed yet (beginner foundation)'}`,
        `Areas of Interest: ${profile.interests.length ? profile.interests.join(', ') : 'General technology'}`,
        `Preferred Career / Target Role: ${profile.targetRole}`,
        `Available Learning Hours per Week: ${profile.hoursPerWeek} hours`,
        `Requirements:`,
        `- Each recommendation must reference the student's actual skills, education, interests, or target role in matchReason.`,
        `- Provide 6 to 8 essentialSkills per career (concise skill names like "TypeScript", "SQL", "PyTorch", "System Design").`,
        `- alignmentLevel must be one of: "Strong Fit", "Aligned", "Growth Path".`,
        `- Keep descriptions crisp, editorial, and free of hype.`,
      ].join('\n');

      const response = await withGeminiRetry(() =>
        ai.models.generateContent({
          model: GEMINI_MODEL,
          contents: prompt,
        config: {
          systemInstruction:
            'You are a senior career strategist for technology students. Output grounded, honest, practical career recommendations in valid JSON matching the schema.',
          responseMimeType: 'application/json',
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              recommendations: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING, description: 'URL-friendly kebab-case identifier' },
                    title: { type: Type.STRING },
                    tagline: { type: Type.STRING, description: 'Concise 6-10 word editorial subtitle' },
                    description: { type: Type.STRING, description: '2 concise sentences describing the role' },
                    matchReason: {
                      type: Type.STRING,
                      description: 'Personalized explanation citing the student profile and weekly hours',
                    },
                    essentialSkills: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    growthOutlook: { type: Type.STRING },
                    typicalRoles: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    alignmentLevel: {
                      type: Type.STRING,
                      description: 'One of: Strong Fit, Aligned, Growth Path',
                    },
                  },
                  required: [
                    'id',
                    'title',
                    'tagline',
                    'description',
                    'matchReason',
                    'essentialSkills',
                    'growthOutlook',
                    'typicalRoles',
                    'alignmentLevel',
                  ],
                },
              },
            },
            required: ['recommendations'],
          },
        },
        })
      );

      const parsed = JSON.parse((response.text ?? '{}').trim()) as {
        recommendations?: FallbackCareerRecommendation[];
      };

      if (!parsed.recommendations || !Array.isArray(parsed.recommendations) || parsed.recommendations.length === 0) {
        throw new Error('Empty recommendations array from Gemini');
      }

      const normalized: FallbackCareerRecommendation[] = parsed.recommendations.slice(0, 4).map((rec, index) => ({
        id: (rec.id || rec.title || `career-${index + 1}`)
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, ''),
        title: rec.title || 'Technology Specialist',
        tagline: rec.tagline || 'Applied technical engineering path',
        description: rec.description || '',
        matchReason: rec.matchReason || '',
        essentialSkills: Array.isArray(rec.essentialSkills) ? rec.essentialSkills.slice(0, 8) : [],
        growthOutlook: rec.growthOutlook || 'Consistent demand across product and platform teams',
        typicalRoles: Array.isArray(rec.typicalRoles) ? rec.typicalRoles.slice(0, 3) : [rec.title],
        alignmentLevel:
          rec.alignmentLevel === 'Strong Fit' ||
          rec.alignmentLevel === 'Aligned' ||
          rec.alignmentLevel === 'Growth Path'
            ? rec.alignmentLevel
            : index === 0
            ? 'Strong Fit'
            : 'Aligned',
      }));

      res.json({
        source: 'gemini',
        generatedAt: new Date().toISOString(),
        recommendations: normalized,
      });
    } catch (error) {
      const recommendations = buildFallbackRecommendations(profile);
      res.json({
        source: 'fallback',
        notice: formatGeminiError(error),
        generatedAt: new Date().toISOString(),
        recommendations,
      });
    }
  });

  app.post('/api/career/roadmap', async (req, res) => {
    const body = req.body as { profile?: unknown; career?: FallbackCareerRecommendation };
    const profile = sanitizeProfile(body?.profile);
    const career = body?.career;

    if (!profile || !career || typeof career.title !== 'string') {
      res.status(400).json({ error: 'Valid student profile and selected career are required.' });
      return;
    }

    const ai = getAiClient();
    if (!ai) {
      const fallback = buildFallbackAnalysisAndRoadmap(profile, career);
      res.json({
        source: 'fallback',
        notice: 'Gemini API key is not configured in the server environment. Generated skill gap analysis and 12-week roadmap using the curated career-skill mapping engine.',
        generatedAt: new Date().toISOString(),
        ...fallback,
      });
      return;
    }

    try {
      const prompt = [
        `Perform a precise Skill Gap Analysis and generate a personalised 12-week learning roadmap for this student pursuing "${career.title}".`,
        `Student Name: ${profile.name}`,
        `Education: ${profile.education} (${profile.yearOfStudy})`,
        `Existing Technical Skills: ${profile.skills.length ? profile.skills.join(', ') : 'None listed yet'}`,
        `Areas of Interest: ${profile.interests.length ? profile.interests.join(', ') : 'General technology'}`,
        `Available Weekly Hours: ${profile.hoursPerWeek} hours/week`,
        `Target Career: ${career.title}`,
        `Career Essential Skills: ${(career.essentialSkills || []).join(', ')}`,
        `Instructions:`,
        `1. Skill Gap Analysis: Compare existing skills strictly against "${career.title}" requirements:`,
        `   - possessed: skills the student already has that directly apply (only list skills genuinely present or directly demonstrated in their existing skills).`,
        `   - needsImprovement: skills where the student has partial/adjacent exposure or needs deeper production proficiency.`,
        `   - missing: essential skills for ${career.title} absent from their existing skill list (priority "Core" or "Recommended").`,
        `2. 12-Week Learning Roadmap: Exactly 12 sequential weeks (weekNumber 1 to 12).`,
        `   - Group into 3 clear phases: "Phase 1 · Foundations & Core Gaps" (Weeks 1-4), "Phase 2 · Applied Systems & Integration" (Weeks 5-8), "Phase 3 · Portfolio & Career Readiness" (Weeks 9-12).`,
        `   - Tailor estimatedHours per week closely to ${profile.hoursPerWeek} hours.`,
        `   - Each week must include: weekNumber, phase, topic, estimatedHours, recommendedActivity, practicalTask, expectedOutcome, and targetSkills.`,
        `   - Prioritize closing missing and needsImprovement skills first, and culminate in a portfolio project aligned with their interests.`,
      ].join('\n');

      const response = await withGeminiRetry(() =>
        ai.models.generateContent({
          model: GEMINI_MODEL,
          contents: prompt,
        config: {
          systemInstruction:
            'You are a senior technical curriculum architect and career mentor. Return accurate, structured JSON strictly conforming to the schema.',
          responseMimeType: 'application/json',
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              skillGap: {
                type: Type.OBJECT,
                properties: {
                  summary: { type: Type.STRING },
                  possessed: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        skill: { type: Type.STRING },
                        note: { type: Type.STRING },
                      },
                      required: ['skill', 'note'],
                    },
                  },
                  needsImprovement: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        skill: { type: Type.STRING },
                        currentLevel: { type: Type.STRING },
                        targetLevel: { type: Type.STRING },
                        note: { type: Type.STRING },
                      },
                      required: ['skill', 'currentLevel', 'targetLevel', 'note'],
                    },
                  },
                  missing: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        skill: { type: Type.STRING },
                        priority: { type: Type.STRING, description: 'Core or Recommended' },
                        note: { type: Type.STRING },
                      },
                      required: ['skill', 'priority', 'note'],
                    },
                  },
                },
                required: ['summary', 'possessed', 'needsImprovement', 'missing'],
              },
              roadmap: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    weekNumber: { type: Type.INTEGER },
                    phase: { type: Type.STRING },
                    topic: { type: Type.STRING },
                    estimatedHours: { type: Type.INTEGER },
                    recommendedActivity: { type: Type.STRING },
                    practicalTask: { type: Type.STRING },
                    expectedOutcome: { type: Type.STRING },
                    targetSkills: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                  },
                  required: [
                    'weekNumber',
                    'phase',
                    'topic',
                    'estimatedHours',
                    'recommendedActivity',
                    'practicalTask',
                    'expectedOutcome',
                    'targetSkills',
                  ],
                },
              },
            },
            required: ['skillGap', 'roadmap'],
          },
        },
        })
      );

      const parsed = JSON.parse((response.text ?? '{}').trim()) as ReturnType<
        typeof buildFallbackAnalysisAndRoadmap
      >;

      if (!parsed.skillGap || !Array.isArray(parsed.roadmap) || parsed.roadmap.length < 12) {
        throw new Error('Incomplete roadmap returned by Gemini');
      }

      const cleanRoadmap = parsed.roadmap
        .slice(0, 12)
        .map((week, idx) => ({
          weekNumber: idx + 1,
          phase:
            week.phase ||
            (idx < 4
              ? 'Phase 1 · Foundations & Core Gaps'
              : idx < 8
              ? 'Phase 2 · Applied Systems & Integration'
              : 'Phase 3 · Portfolio & Career Readiness'),
          topic: week.topic || `Week ${idx + 1} Focus`,
          estimatedHours: Number.isFinite(Number(week.estimatedHours))
            ? Math.max(2, Number(week.estimatedHours))
            : profile.hoursPerWeek,
          recommendedActivity: week.recommendedActivity || '',
          practicalTask: week.practicalTask || '',
          expectedOutcome: week.expectedOutcome || '',
          targetSkills: Array.isArray(week.targetSkills) ? week.targetSkills : [],
        }));

      res.json({
        source: 'gemini',
        generatedAt: new Date().toISOString(),
        skillGap: {
          summary: parsed.skillGap.summary || '',
          possessed: Array.isArray(parsed.skillGap.possessed) ? parsed.skillGap.possessed : [],
          needsImprovement: Array.isArray(parsed.skillGap.needsImprovement)
            ? parsed.skillGap.needsImprovement
            : [],
          missing: Array.isArray(parsed.skillGap.missing)
            ? parsed.skillGap.missing.map((m) => ({
                ...m,
                priority: m.priority === 'Recommended' ? 'Recommended' : 'Core',
              }))
            : [],
        },
        roadmap: cleanRoadmap,
      });
    } catch (error) {
      const fallback = buildFallbackAnalysisAndRoadmap(profile, career);
      res.json({
        source: 'fallback',
        notice: formatGeminiError(error),
        generatedAt: new Date().toISOString(),
        ...fallback,
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CareerCompass AI server running at http://localhost:${PORT}`);
  });
}

startServer();
