import express, { type Request, type Response } from 'express';
import dotenv from 'dotenv';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, ThinkingLevel, Type, type Schema } from '@google/genai';
import { YoutubeTranscript } from 'youtube-transcript';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const MODEL_NAME = 'gemini-4-hydrogen';
const FALLBACK_MODEL_NAME = 'gemini-3.1-flash-lite';
const VIDEO_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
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

async function callWithRetry<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);
      const isTransient =
        msg.includes('503') ||
        msg.includes('UNAVAILABLE') ||
        msg.includes('429') ||
        msg.includes('RESOURCE_EXHAUSTED') ||
        msg.includes('ECONNRESET');
      if (!isTransient || attempt === maxRetries - 1) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 600 * (attempt + 1)));
    }
  }
  throw lastError;
}

const FALLBACK_MODELS = [
  MODEL_NAME,
  FALLBACK_MODEL_NAME,
  'gemini-4-neon',
  'gemini-4-carbon',
];

async function callWithModelFallback<T>(
  runner: (model: string) => Promise<T>
): Promise<T> {
  let lastError: unknown;
  for (let i = 0; i < FALLBACK_MODELS.length; i++) {
    const model = FALLBACK_MODELS[i];
    try {
      return await callWithRetry(() => runner(model), 1);
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);
      const shouldFallback =
        msg.includes('503') ||
        msg.includes('UNAVAILABLE') ||
        msg.includes('429') ||
        msg.includes('RESOURCE_EXHAUSTED');
      if (!shouldFallback || i === FALLBACK_MODELS.length - 1) {
        throw err;
      }
    }
  }
  throw lastError;
}

function extractYouTubeVideoId(input: string): string | null {
  const trimmed = input.trim();
  if (VIDEO_ID_REGEX.test(trimmed)) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    const allowedHosts = new Set([
      'youtube.com',
      'www.youtube.com',
      'm.youtube.com',
      'youtu.be',
      'www.youtu.be',
      'youtube-nocookie.com',
      'www.youtube-nocookie.com',
    ]);
    if (!allowedHosts.has(parsed.hostname.toLowerCase())) {
      return null;
    }

    if (parsed.hostname.includes('youtu.be')) {
      const id = parsed.pathname.replace(/^\/+/, '').split('/')[0];
      return VIDEO_ID_REGEX.test(id) ? id : null;
    }

    const vParam = parsed.searchParams.get('v');
    if (vParam && VIDEO_ID_REGEX.test(vParam)) {
      return vParam;
    }

    const pathParts = parsed.pathname.split('/').filter(Boolean);
    if ((pathParts[0] === 'embed' || pathParts[0] === 'shorts' || pathParts[0] === 'live') && pathParts[1]) {
      return VIDEO_ID_REGEX.test(pathParts[1]) ? pathParts[1] : null;
    }

    return null;
  } catch {
    return null;
  }
}

function decodeXmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&#(\d+);/g, (_m, dec) => String.fromCharCode(Number(dec)))
    .replace(/\s+/g, ' ')
    .trim();
}

async function fetchLiveYouTubeTranscript(videoId: string): Promise<{
  available: boolean;
  transcript?: string;
  language?: string;
  segmentsCount?: number;
  reason?: string;
}> {
  // 1. Primary attempt using youtube-transcript library
  try {
    const segments = await YoutubeTranscript.fetchTranscript(videoId, { lang: 'en' }).catch(() =>
      YoutubeTranscript.fetchTranscript(videoId)
    );
    if (Array.isArray(segments) && segments.length > 0) {
      const combined = segments
        .map((s) => decodeXmlEntities(s.text || ''))
        .filter(Boolean)
        .join(' ');
      if (combined.length >= 60) {
        return {
          available: true,
          transcript: combined,
          language: segments[0]?.lang || 'en',
          segmentsCount: segments.length,
        };
      }
    }
  } catch {
    // Fall through to secondary official timedtext check
  }

  // 2. Secondary attempt via watch page captionTracks extraction (strictly YouTube host)
  try {
    const watchUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
    const htmlRes = await fetch(watchUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; EduPathStudyBot/1.0)',
        'Accept-Language': 'en-US,en;q=0.9',
      },
    });
    if (htmlRes.ok) {
      const html = await htmlRes.text();
      const match = html.match(/"captionTracks":(\[.*?\])/);
      if (match?.[1]) {
        const tracks = JSON.parse(match[1]) as Array<{
          baseUrl?: string;
          languageCode?: string;
        }>;
        const preferredTrack =
          tracks.find((t) => t.languageCode === 'en') || tracks[0];
        if (preferredTrack?.baseUrl) {
          const trackUrl = new URL(preferredTrack.baseUrl);
          if (
            trackUrl.protocol === 'https:' &&
            (trackUrl.hostname === 'www.youtube.com' ||
              trackUrl.hostname === 'video.google.com')
          ) {
            const xmlRes = await fetch(trackUrl.toString());
            if (xmlRes.ok) {
              const xml = await xmlRes.text();
              const textNodes = [...xml.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)];
              const cleaned = textNodes
                .map((m) => decodeXmlEntities(m[1].replace(/<[^>]+>/g, ' ')))
                .filter(Boolean)
                .join(' ');
              if (cleaned.length >= 60) {
                return {
                  available: true,
                  transcript: cleaned,
                  language: preferredTrack.languageCode || 'en',
                  segmentsCount: textNodes.length,
                };
              }
            }
          }
        }
      }
    }
  } catch {
    // Unable to retrieve live transcript
  }

  return {
    available: false,
    reason:
      'Live YouTube transcript could not be retrieved from YouTube for this video (captions may be disabled or blocked for automated server requests).',
  };
}

function parseJsonResponse<T>(rawText: string | undefined): T {
  const cleaned = (rawText ?? '{}')
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  return JSON.parse(cleaned) as T;
}

const NOTES_RESPONSE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: 'Clear study note title grounded in the video.' },
    overview: {
      type: Type.STRING,
      description: 'Short beginner-friendly introduction summarizing what the video teaches.',
    },
    sections: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          heading: { type: Type.STRING },
          explanation: { type: Type.STRING },
          keyPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
          examples: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ['heading', 'explanation', 'keyPoints', 'examples'],
      },
    },
    definitions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          term: { type: Type.STRING },
          meaning: { type: Type.STRING },
        },
        required: ['term', 'meaning'],
      },
    },
    formulas: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          formula: { type: Type.STRING },
          explanation: { type: Type.STRING },
          variables: { type: Type.STRING },
        },
        required: ['formula', 'explanation', 'variables'],
      },
    },
    importantQA: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING },
          answer: { type: Type.STRING },
        },
        required: ['question', 'answer'],
      },
    },
    revisionSummary: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Short 4-6 bullet quick revision recap at the end.',
    },
  },
  required: [
    'title',
    'overview',
    'sections',
    'definitions',
    'formulas',
    'importantQA',
    'revisionSummary',
  ],
};

const TUTOR_RESPONSE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    reply: {
      type: Type.STRING,
      description:
        'Clear, accurate, beginner-friendly explanation formatted cleanly with short paragraphs and numbered or bulleted points.',
    },
    followUpQuestions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Exactly 3 helpful follow-up questions the student can click next.',
    },
  },
  required: ['reply', 'followUpQuestions'],
};

const QUIZ_BATCH_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    questions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          prompt: { type: Type.STRING },
          options: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Exactly 4 distinct multiple-choice options.',
          },
          correctIndex: {
            type: Type.INTEGER,
            description: 'Zero-based index (0, 1, 2, or 3) of the single correct option.',
          },
          explanation: {
            type: Type.STRING,
            description: 'Clear 1-3 sentence explanation of why the correct answer is right.',
          },
          subtopic: { type: Type.STRING },
        },
        required: ['id', 'prompt', 'options', 'correctIndex', 'explanation', 'subtopic'],
      },
      description: 'Exactly 5 distinct multiple-choice questions.',
    },
  },
  required: ['questions'],
};

const COMM_EVAL_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    scoreLabel: {
      type: Type.STRING,
      description: 'Short proficiency rating such as "Strong Clarity · 8.5/10" or "Developing · 7/10".',
    },
    strengths: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: '2-3 specific things the student did well in their response.',
    },
    improvements: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: '2-3 concrete, actionable improvements for grammar, tone, structure, or vocabulary.',
    },
    polishedExample: {
      type: Type.STRING,
      description: 'A natural, high-impact rewritten version of the student response at their target level.',
    },
    pronunciationOrToneTip: {
      type: Type.STRING,
      description: 'One practical speaking delivery, pacing, stress, or professional tone tip.',
    },
    followUpChallenge: {
      type: Type.STRING,
      description: 'One short follow-up practice prompt to try next.',
    },
  },
  required: [
    'scoreLabel',
    'strengths',
    'improvements',
    'polishedExample',
    'pronunciationOrToneTip',
    'followUpChallenge',
  ],
};

const COMM_EXPLAIN_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    explanation: {
      type: Type.STRING,
      description: 'Clear, practical explanation tailored to the student level and preferred language.',
    },
    extraExamples: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: '2-3 fresh real-world examples or mini-dialogues.',
    },
    practiceTip: {
      type: Type.STRING,
      description: 'One concrete daily exercise tip the student can apply immediately.',
    },
  },
  required: ['explanation', 'extraExamples', 'practiceTip'],
};

function normalizeQuestionText(text: string): string {
  return text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

async function createApp() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    const ai = getGeminiClient();
    res.json({
      ok: true,
      geminiConfigured: Boolean(ai),
    });
  });

  app.post('/api/youtube/metadata', async (req: Request, res: Response) => {
    const urlOrId = typeof req.body?.urlOrId === 'string' ? req.body.urlOrId : '';
    const videoId = extractYouTubeVideoId(urlOrId);
    if (!videoId) {
      res.status(400).json({
        error: 'Please enter a valid YouTube video URL or 11-character video ID.',
      });
      return;
    }

    try {
      const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(
        `https://www.youtube.com/watch?v=${videoId}`
      )}&format=json`;
      const oembedRes = await fetch(oembedUrl);
      if (!oembedRes.ok) {
        res.status(404).json({
          error: 'Could not find public metadata for that YouTube video. Please check the URL.',
        });
        return;
      }

      const data = (await oembedRes.json()) as {
        title?: string;
        author_name?: string;
        thumbnail_url?: string;
      };

      res.json({
        videoId,
        title: data.title || 'YouTube Educational Video',
        channelName: data.author_name || 'YouTube Creator',
        thumbnailUrl:
          data.thumbnail_url || `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      });
    } catch {
      res.status(502).json({
        error: 'Unable to reach YouTube metadata service right now. Please try again.',
      });
    }
  });

  app.post('/api/youtube/transcript', async (req: Request, res: Response) => {
    const videoIdInput = typeof req.body?.videoId === 'string' ? req.body.videoId : '';
    const videoId = extractYouTubeVideoId(videoIdInput);
    if (!videoId) {
      res.status(400).json({ error: 'Invalid YouTube video ID.' });
      return;
    }

    const result = await fetchLiveYouTubeTranscript(videoId);
    res.json({
      videoId,
      ...result,
    });
  });

  app.post('/api/ai/notes', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Gemini AI is not configured on the server. Add GEMINI_API_KEY in Settings > Secrets to generate AI notes.',
      });
      return;
    }

    const {
      subject = 'General',
      lessonTitle = 'Lesson',
      level = 'Beginner',
      videoTitle = '',
      channelName = '',
      transcript = '',
      transcriptSource = '',
      simplifyMode = false,
      simplifySectionHeading = '',
    } = req.body ?? {};

    if (typeof transcript !== 'string' || transcript.trim().length < 60) {
      res.status(400).json({
        error:
          'A verified video transcript is required to generate accurate AI notes. We do not fabricate notes from the video title alone.',
      });
      return;
    }

    const safeTranscript = transcript.trim().slice(0, 24000);

    try {
      if (simplifyMode) {
        const simplifyPrompt = `You are EDUPATH AI, a patient beginner-friendly tutor.
Subject: ${subject}
Lesson: ${lessonTitle}
Student Level: ${level}
Video: ${videoTitle} (${channelName})
${simplifySectionHeading ? `Specific Topic to Simplify: ${simplifySectionHeading}` : 'Simplify the hardest concepts from this video.'}

Verified Video Transcript:
"""
${safeTranscript}
"""

Rewrite the explanation in ultra-simple, step-by-step beginner-friendly language using everyday analogies, short sentences, and a quick example. Stay strictly faithful to the transcript above.`;

        const simplifyResponse = await callWithModelFallback((model) =>
          ai.models.generateContent({
            model,
            contents: simplifyPrompt,
            config: {
              systemInstruction:
                'Explain concepts simply and clearly for students. Never invent facts outside the subject and provided transcript.',
              ...(model === MODEL_NAME
                ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
                : {}),
            },
          })
        );

        res.json({
          simplifiedText:
            simplifyResponse.text?.trim() ||
            'Unable to generate simplified explanation. Please try again.',
        });
        return;
      }

      const notesPrompt = `Analyze the following verified video transcript and generate comprehensive, structured study notes for a ${level} student.

Subject: ${subject}
Lesson: ${lessonTitle}
Video Title: ${videoTitle}
Channel: ${channelName}
Transcript Source: ${transcriptSource || 'Verified Video Transcript'}

Verified Video Transcript:
"""
${safeTranscript}
"""

Requirements:
1. Base every concept, definition, example, formula, and Q&A strictly on the transcript content above and accurate ${subject} principles discussed in it.
2. Organize into 3 to 5 clear sections with headings and subpoints.
3. Explain every concept in simple, beginner-friendly language. If ${subject} is a world language (such as Japanese or German), include script/pronunciation guides (e.g., Hiragana/Katakana/Kanji + Romaji or German articles der/die/das + pronunciation), vocabulary definitions, sentence formation examples, and practice exercises.
4. Include important definitions, real examples, formulas or grammar sentence patterns (return an empty array [] if no formulas/patterns are relevant), 3-4 important exam/practice questions with clear answers, and a concise revision summary.`;

      const response = await callWithModelFallback((model) =>
        ai.models.generateContent({
          model,
          contents: notesPrompt,
          config: {
            systemInstruction:
              'You are EDUPATH AI, an expert academic note-taking assistant. Produce accurate, beginner-friendly, well-structured JSON notes strictly grounded in the supplied transcript.',
            responseMimeType: 'application/json',
            responseSchema: NOTES_RESPONSE_SCHEMA,
            ...(model === MODEL_NAME
              ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
              : {}),
          },
        })
      );

      const parsed = parseJsonResponse(response.text);
      res.json({
        notes: parsed,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gemini API error';
      const isBusy = msg.includes('503') || msg.includes('UNAVAILABLE');
      res.status(isBusy ? 503 : 502).json({
        error: isBusy
          ? 'Gemini AI is temporarily busy due to high demand. Please click Generate AI Notes again in a few seconds.'
          : `Failed to generate AI notes: ${msg}`,
      });
    }
  });

  app.post('/api/ai/tutor', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Gemini AI is not configured on the server. Add GEMINI_API_KEY in Settings > Secrets to chat with EDUPATH AI Personal Tutor.',
      });
      return;
    }

    const {
      subject = 'Physics',
      lessonTitle = 'Motion in a Straight Line',
      level = 'Beginner',
      videoTitle = '',
      transcript = '',
      notesSummary = '',
      languagePreference = 'English',
      teachMode = false,
      history = [],
      message = '',
    } = req.body ?? {};

    if (typeof message !== 'string' || message.trim().length === 0) {
      res.status(400).json({ error: 'Please enter a question for your AI Personal Tutor.' });
      return;
    }

    const safeTranscript =
      typeof transcript === 'string' && transcript.trim().length > 0
        ? transcript.trim().slice(0, 14000)
        : 'No verified video transcript loaded yet.';

    const safeNotes =
      typeof notesSummary === 'string' && notesSummary.trim().length > 0
        ? notesSummary.trim().slice(0, 6000)
        : 'No AI notes generated yet.';

    const languageRule =
      languagePreference === 'Tamil'
        ? 'Respond primarily in natural, clear Tamil (தமிழ்) while keeping key technical/grammar terms and target-language words (such as Japanese scripts + Romaji or German words) clear alongside Tamil.'
        : languagePreference === 'Tanglish'
          ? 'Respond in clear, friendly Tanglish (conversational Tamil written in English/Roman letters, e.g., "Indha concept romba simple...", mixed naturally with simple English keywords and target-language examples).'
          : languagePreference === 'Bilingual'
            ? 'Respond clearly in simple English followed by a helpful Tamil summary/key takeaway.'
            : 'Respond in clear, simple English (unless the student explicitly asks for Tamil or Tanglish in their message, in which case follow their requested language).';

    const subjectSpecialization = subject.toLowerCase().includes('japanese')
      ? `SUBJECT SPECIALIZATION (Japanese Language):
You are teaching Japanese from beginner to advanced (JLPT N5 to N1). Whenever showing Japanese words or sentences, always include: (1) Native Japanese script (Hiragana, Katakana, or Kanji), (2) Romaji pronunciation guide, and (3) clear meaning. Support Hiragana/Katakana strokes, Kanji radicals & On/Kun readings, particles (は, が, を, に, で, の, か), SOV sentence formation, speaking pronunciation tips, vocabulary practice, daily conversation dialogues, and JLPT N5–N1 drills.`
      : subject.toLowerCase().includes('german')
        ? `SUBJECT SPECIALIZATION (German Language):
You are teaching German from beginner to advanced (CEFR A1 to C2). Always show German nouns with their correct definite article (der, die, das), clear pronunciation guidance (especially Umlauts ä/ö/ü, ß, ei/ie, ch, sch), grammar/case explanations (Nominativ, Akkusativ, Dativ, Genitiv), V2 & Nebensatz sentence formation, vocabulary practice, daily conversations, and CEFR A1–C2 exercises.`
        : '';

    const teachingModeInstruction = teachMode
      ? `ACTIVE MODE: "Teach Me This Topic" Interactive Teaching Mode.
Structure your response cleanly into these steps:
1. Warm Topic Introduction
2. Simple Explanation in Beginner-Friendly Words
3. Small Digestible Sections (2-3 short parts)
4. Real-World Example
5. Check Your Understanding (ask 2 short questions for the student to try answering next, and let them know you will review their answers and gently explain any mistakes).`
      : `Stay tightly anchored to the current lesson (${lessonTitle} in ${subject}). If the student answers one of your understanding questions, gently evaluate their answer, praise what is right, and clarify any mistakes step by step. If they ask an unrelated question, kindly steer back to the current lesson or explain briefly if it connects.`;

    const systemInstruction = `You are "EDUPATH AI PERSONAL TUTOR", a dedicated, patient, encouraging personal teacher.
Context:
- Subject: ${subject}
- Student Level: ${level}
- Current Lesson: ${lessonTitle}
- Selected Video: ${videoTitle || 'N/A'}
- Language Rule: ${languageRule}
${subjectSpecialization ? `\n${subjectSpecialization}\n` : ''}
Video Transcript Context:
"""
${safeTranscript}
"""

Generated Study Notes Context:
"""
${safeNotes}
"""

${teachingModeInstruction}

Always return JSON matching the schema with:
- "reply": well-structured, readable answer.
- "followUpQuestions": 3 short, relevant next questions the student might want to ask.`;

    const sanitizedHistory = Array.isArray(history)
      ? history
          .filter(
            (item): item is { role: 'user' | 'model'; text: string } =>
              Boolean(item) &&
              (item.role === 'user' || item.role === 'model') &&
              typeof item.text === 'string' &&
              item.text.trim().length > 0
          )
          .slice(-12)
          .map((item) => ({
            role: item.role,
            parts: [{ text: item.text }],
          }))
      : [];

    try {
      const response = await callWithModelFallback((model) => {
        const chat = ai.chats.create({
          model,
          history: sanitizedHistory,
          config: {
            systemInstruction,
            responseMimeType: 'application/json',
            responseSchema: TUTOR_RESPONSE_SCHEMA,
            ...(model === MODEL_NAME
              ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
              : {}),
          },
        });
        return chat.sendMessage({
          message: message.trim(),
        });
      });

      const parsed = parseJsonResponse<{
        reply?: string;
        followUpQuestions?: string[];
      }>(response.text);

      res.json({
        reply: parsed.reply || 'Let me walk through that step by step with you.',
        followUpQuestions: Array.isArray(parsed.followUpQuestions)
          ? parsed.followUpQuestions.slice(0, 3)
          : [],
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gemini API error';
      const isBusy = msg.includes('503') || msg.includes('UNAVAILABLE');
      res.status(isBusy ? 503 : 502).json({
        error: isBusy
          ? 'EDUPATH AI Personal Tutor is experiencing temporary high demand. Please send your message again in a few seconds.'
          : `AI Tutor could not respond right now: ${msg}`,
      });
    }
  });

  app.post('/api/ai/quiz', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Gemini AI is not configured on the server. Add GEMINI_API_KEY in Settings > Secrets to generate AI quizzes.',
      });
      return;
    }
    const gemini = ai;

    const {
      subject = 'Python',
      topic = 'Functions & Scope',
      difficulty = 'Beginner',
      roundNumber = 1,
      userProgressPercent = 0,
      accuracyPercent = 75,
      weakTopic = '',
      previousQuestions = [],
    } = req.body ?? {};

    const cleanSubject = typeof subject === 'string' && subject.trim() ? subject.trim() : 'Python';
    const cleanTopic = typeof topic === 'string' && topic.trim() ? topic.trim() : 'Core Fundamentals';
    const cleanDifficulty =
      difficulty === 'Intermediate' || difficulty === 'Advanced' ? difficulty : 'Beginner';
    const cleanRound = Math.max(1, Number(roundNumber) || 1);
    const cleanProgress = Math.max(0, Math.min(100, Number(userProgressPercent) || 0));
    const cleanAccuracy = Math.max(0, Math.min(100, Number(accuracyPercent) || 0));
    const cleanWeakTopic = typeof weakTopic === 'string' ? weakTopic.trim() : '';

    const prevList = Array.isArray(previousQuestions)
      ? previousQuestions
          .filter((q): q is string => typeof q === 'string' && q.trim().length > 0)
          .slice(-60)
      : [];

    const seenNormalized = new Set(prevList.map(normalizeQuestionText));

    const languageQuizRule = cleanSubject.toLowerCase().includes('japanese')
      ? 'For Japanese questions, include native Japanese script (Hiragana, Katakana, or Kanji) alongside Romaji pronunciation in options/prompts when helpful for the difficulty level, testing genuine reading, particles, vocabulary, grammar, or JLPT usage.'
      : cleanSubject.toLowerCase().includes('german')
        ? 'For German questions, test genuine articles (der/die/das), cases (Nominativ/Akkusativ/Dativ/Genitiv), V2/Nebensatz word order, pronunciation rules, vocabulary, or CEFR usage.'
        : cleanSubject.toLowerCase().includes('communication') || cleanSubject.toLowerCase().includes('english')
          ? 'Include realistic workplace, speaking, grammar, interview, or professional writing scenarios.'
          : 'Include practical problem-solving, code/formula reasoning, conceptual clarity, and real-world edge cases.';

    async function fetchCandidateBatch(
      neededCount: number,
      extraAvoidPrompts: string[]
    ): Promise<
      Array<{
        id: string;
        prompt: string;
        options: string[];
        correctIndex: number;
        explanation: string;
        subtopic: string;
      }>
    > {
      const avoidAll = [...prevList, ...extraAvoidPrompts].slice(-65);
      const avoidSection =
        avoidAll.length > 0
          ? `\nDO NOT repeat, reword, or test the exact same scenario as any of these previously asked questions:\n${avoidAll
              .map((p, idx) => `${idx + 1}. ${p}`)
              .join('\n')}\n`
          : '';

      const prompt = `Generate exactly ${neededCount} brand-new, high-quality multiple-choice questions for Round ${cleanRound}.

Target Parameters:
- Subject: ${cleanSubject}
- Topic: ${cleanTopic}
- Difficulty Level: ${cleanDifficulty}
- Student Course Progress: ${cleanProgress}%
- Student Historical Subject Accuracy: ${cleanAccuracy}%
${cleanWeakTopic ? `- Recommended Revision Focus: ${cleanWeakTopic} (blend 1-2 targeted reinforcement nuances when relevant to the topic)` : ''}

Rules:
1. Return exactly 5 questions in the schema if ${neededCount} == 5 (or ${neededCount} unique replacements). Every question must have exactly 4 distinct, plausible answer options (no "All of the above" unless genuinely distinct, never duplicate options).
2. "correctIndex" must be an integer 0, 1, 2, or 3 pointing to the single unambiguously correct option. Vary correctIndex positions naturally across questions.
3. "explanation" must clearly explain why the correct option is right and why common misconceptions are wrong in 1-3 clear sentences.
4. ${languageQuizRule}
5. Calibrate depth strictly to ${cleanDifficulty} difficulty and adapt framing subtly to the student's ${cleanProgress}% progress and ${cleanAccuracy}% accuracy.
${avoidSection}`;

      const response = await callWithModelFallback((model) =>
        gemini.models.generateContent({
          model,
          contents: prompt,
          config: {
            systemInstruction:
              'You are EDUPATH AI Assessment Engine. Produce strictly valid JSON containing unique, unambiguous, educational multiple-choice questions tailored to the exact subject, topic, and difficulty.',
            responseMimeType: 'application/json',
            responseSchema: QUIZ_BATCH_SCHEMA,
            ...(model === MODEL_NAME
              ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
              : {}),
          },
        })
      );

      const parsed = parseJsonResponse<{
        questions?: Array<{
          id?: string;
          prompt?: string;
          options?: string[];
          correctIndex?: number;
          explanation?: string;
          subtopic?: string;
        }>;
      }>(response.text);

      const rawList = Array.isArray(parsed.questions) ? parsed.questions : [];
      const sanitized: Array<{
        id: string;
        prompt: string;
        options: string[];
        correctIndex: number;
        explanation: string;
        subtopic: string;
      }> = [];

      for (const item of rawList) {
        const promptText = typeof item?.prompt === 'string' ? item.prompt.trim() : '';
        const optionsRaw = Array.isArray(item?.options)
          ? item.options.map((o) => (typeof o === 'string' ? o.trim() : '')).filter(Boolean)
          : [];
        const uniqueOptions = Array.from(new Set(optionsRaw));
        const explanationText =
          typeof item?.explanation === 'string' ? item.explanation.trim() : '';
        const subtopicText =
          typeof item?.subtopic === 'string' && item.subtopic.trim()
            ? item.subtopic.trim()
            : cleanTopic;

        if (!promptText || uniqueOptions.length < 4 || !explanationText) {
          continue;
        }
        const fourOptions = optionsRaw.slice(0, 4);
        const norm = normalizeQuestionText(promptText);
        if (!norm || seenNormalized.has(norm)) {
          continue;
        }

        const idxNum = Number(item.correctIndex);
        const safeCorrectIndex =
          Number.isInteger(idxNum) && idxNum >= 0 && idxNum <= 3 ? idxNum : 0;

        seenNormalized.add(norm);
        sanitized.push({
          id: `aiq-r${cleanRound}-${Date.now()}-${sanitized.length + 1}`,
          prompt: promptText,
          options: fourOptions,
          correctIndex: safeCorrectIndex,
          explanation: explanationText,
          subtopic: subtopicText,
        });
      }

      return sanitized;
    }

    try {
      const collected = await fetchCandidateBatch(5, []);

      if (collected.length < 5) {
        const extra = await fetchCandidateBatch(
          5,
          collected.map((q) => q.prompt)
        );
        for (const q of extra) {
          if (collected.length >= 5) break;
          collected.push({
            ...q,
            id: `aiq-r${cleanRound}-${Date.now()}-${collected.length + 1}`,
          });
        }
      }

      if (collected.length < 5) {
        res.status(502).json({
          error:
            'Could not generate 5 unique non-repeating questions on this attempt. Please click Try Again.',
        });
        return;
      }

      res.json({
        questions: collected.slice(0, 5),
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gemini API error';
      const isBusy =
        msg.includes('503') ||
        msg.includes('UNAVAILABLE') ||
        msg.includes('429') ||
        msg.includes('RESOURCE_EXHAUSTED');
      res.status(isBusy ? 503 : 502).json({
        error: isBusy
          ? 'EDUPATH AI Quiz Engine is temporarily rate-limited or busy. Please try generating your 5 questions again in a moment.'
          : `Failed to generate quiz questions: ${msg}`,
      });
    }
  });

  app.post('/api/ai/communication', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Gemini AI is not configured on the server. Add GEMINI_API_KEY in Settings > Secrets to use the Communication AI Coach.',
      });
      return;
    }

    const {
      mode = 'evaluate',
      topicTitle = 'English Speaking Practice',
      level = 'Beginner',
      objective = '',
      exercisePrompt = '',
      userResponse = '',
      customQuestion = '',
      languagePreference = 'English',
    } = req.body ?? {};

    const languageRule =
      languagePreference === 'Tamil'
        ? 'Provide coaching explanations in clear, natural Tamil (தமிழ்) while keeping English practice sentences and polished examples in natural English.'
        : languagePreference === 'Tanglish'
          ? 'Provide coaching explanations in friendly Tanglish (Tamil in Roman letters + simple English terms) while keeping the polished English practice example in crisp English.'
          : languagePreference === 'Bilingual'
            ? 'Provide coaching clearly in simple English followed by a short Tamil takeaway.'
            : 'Provide coaching in clear, encouraging, simple English.';

    try {
      if (mode === 'explain') {
        const cleanQuestion =
          typeof customQuestion === 'string' && customQuestion.trim()
            ? customQuestion.trim()
            : `Explain ${topicTitle} at ${level} level with practical real-life tips and mistakes to avoid.`;

        const explainPrompt = `You are EDUPATH AI Communication Coach.
Topic: ${topicTitle}
Level: ${level}
Objective: ${objective || 'Build practical communication clarity and confidence.'}
Practice Exercise Context: ${exercisePrompt || 'N/A'}
Student Request: ${cleanQuestion}
Language Rule: ${languageRule}

Return clear, actionable coaching matching the JSON schema with:
- "explanation": step-by-step explanation tailored to ${level} learners
- "extraExamples": 2-3 practical spoken/written examples with brief context
- "practiceTip": 1 concrete daily drill they can practice right now.`;

        const response = await callWithModelFallback((model) =>
          ai.models.generateContent({
            model,
            contents: explainPrompt,
            config: {
              systemInstruction:
                'You are an encouraging communication and English coach for students and job seekers.',
              responseMimeType: 'application/json',
              responseSchema: COMM_EXPLAIN_SCHEMA,
              ...(model === MODEL_NAME
                ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
                : {}),
            },
          })
        );

        const parsed = parseJsonResponse<{
          explanation?: string;
          extraExamples?: string[];
          practiceTip?: string;
        }>(response.text);

        res.json({
          explanation: parsed.explanation || 'Focus on clarity, calm pacing, and concrete examples.',
          extraExamples: Array.isArray(parsed.extraExamples) ? parsed.extraExamples : [],
          practiceTip:
            parsed.practiceTip || 'Read each model sentence aloud twice, pausing at commas.',
        });
        return;
      }

      if (typeof userResponse !== 'string' || userResponse.trim().length < 10) {
        res.status(400).json({
          error: 'Please enter or dictate at least a short sentence (10+ characters) for AI coaching feedback.',
        });
        return;
      }

      const evalPrompt = `You are EDUPATH AI Communication Coach evaluating a student's practice response.
Module: ${topicTitle}
Level: ${level}
Module Objective: ${objective || 'Clear, confident communication'}
Exercise Prompt: ${exercisePrompt}
Language Rule for Feedback: ${languageRule}

Student's Submitted Response:
"""
${userResponse.trim().slice(0, 4000)}
"""

Evaluate the response constructively for grammar, clarity, vocabulary, tone, structure, and level-appropriate effectiveness. Keep the "polishedExample" in crisp, natural English suited for ${level} level.`;

      const response = await callWithModelFallback((model) =>
        ai.models.generateContent({
          model,
          contents: evalPrompt,
          config: {
            systemInstruction:
              'You are a supportive, practical English and professional communication coach. Give specific, encouraging, actionable feedback.',
            responseMimeType: 'application/json',
            responseSchema: COMM_EVAL_SCHEMA,
            ...(model === MODEL_NAME
              ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
              : {}),
          },
        })
      );

      const parsed = parseJsonResponse<{
        scoreLabel?: string;
        strengths?: string[];
        improvements?: string[];
        polishedExample?: string;
        pronunciationOrToneTip?: string;
        followUpChallenge?: string;
      }>(response.text);

      res.json({
        evaluation: {
          scoreLabel: parsed.scoreLabel || 'Good Progress · 8/10',
          strengths: Array.isArray(parsed.strengths) ? parsed.strengths : [],
          improvements: Array.isArray(parsed.improvements) ? parsed.improvements : [],
          polishedExample: parsed.polishedExample || userResponse.trim(),
          pronunciationOrToneTip:
            parsed.pronunciationOrToneTip ||
            'Pause briefly after key points to let your listener absorb each idea.',
          followUpChallenge:
            parsed.followUpChallenge ||
            'Try adding one concrete real-life example to make your message more memorable.',
        },
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gemini API error';
      const isBusy =
        msg.includes('503') ||
        msg.includes('UNAVAILABLE') ||
        msg.includes('429') ||
        msg.includes('RESOURCE_EXHAUSTED');
      res.status(isBusy ? 503 : 502).json({
        error: isBusy
          ? 'AI Communication Coach is temporarily rate-limited or busy. Please try again in a few seconds.'
          : `Communication AI Coach failed: ${msg}`,
      });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`EDUPATH AI server listening on http://localhost:${PORT}`);
  });
}

createApp();
