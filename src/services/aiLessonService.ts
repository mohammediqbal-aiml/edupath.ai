import {
  AiQuizQuestion,
  CommunicationEvaluationResult,
  GeneratedStudyNotes,
  LearningLevel,
  TutorChatMessage,
  TutorLanguage,
} from '../types/eduPath';

export interface YouTubeMetadataResponse {
  videoId: string;
  title: string;
  channelName: string;
  thumbnailUrl: string;
}

export interface YouTubeTranscriptResponse {
  videoId: string;
  available: boolean;
  transcript?: string;
  language?: string;
  segmentsCount?: number;
  reason?: string;
}

async function parseJsonOrThrow<T>(res: Response): Promise<T> {
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export async function fetchYouTubeMetadata(urlOrId: string): Promise<YouTubeMetadataResponse> {
  const res = await fetch('/api/youtube/metadata', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ urlOrId }),
  });
  return parseJsonOrThrow<YouTubeMetadataResponse>(res);
}

export async function fetchYouTubeTranscript(videoId: string): Promise<YouTubeTranscriptResponse> {
  const res = await fetch('/api/youtube/transcript', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ videoId }),
  });
  return parseJsonOrThrow<YouTubeTranscriptResponse>(res);
}

export async function generateVideoNotesApi(params: {
  subject: string;
  lessonTitle: string;
  level: LearningLevel;
  videoTitle: string;
  channelName: string;
  transcript: string;
  transcriptSource: string;
}): Promise<GeneratedStudyNotes> {
  const res = await fetch('/api/ai/notes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...params,
      simplifyMode: false,
    }),
  });
  const data = await parseJsonOrThrow<{ notes: GeneratedStudyNotes }>(res);
  return data.notes;
}

export async function simplifyTopicNotesApi(params: {
  subject: string;
  lessonTitle: string;
  level: LearningLevel;
  videoTitle: string;
  channelName: string;
  transcript: string;
  simplifySectionHeading?: string;
}): Promise<string> {
  const res = await fetch('/api/ai/notes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...params,
      simplifyMode: true,
    }),
  });
  const data = await parseJsonOrThrow<{ simplifiedText: string }>(res);
  return data.simplifiedText;
}

export async function sendTutorMessageApi(params: {
  subject: string;
  lessonTitle: string;
  level: LearningLevel;
  videoTitle: string;
  transcript: string;
  notesSummary: string;
  languagePreference: TutorLanguage;
  teachMode: boolean;
  history: TutorChatMessage[];
  message: string;
}): Promise<{ reply: string; followUpQuestions: string[] }> {
  const res = await fetch('/api/ai/tutor', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...params,
      history: params.history.map((m) => ({ role: m.role, text: m.text })),
    }),
  });
  return parseJsonOrThrow<{ reply: string; followUpQuestions: string[] }>(res);
}

export async function generateQuizBatchApi(params: {
  subject: string;
  topic: string;
  difficulty: LearningLevel;
  roundNumber: number;
  userProgressPercent: number;
  accuracyPercent: number;
  weakTopic?: string;
  previousQuestions: string[];
}): Promise<AiQuizQuestion[]> {
  const res = await fetch('/api/ai/quiz', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  const data = await parseJsonOrThrow<{ questions: AiQuizQuestion[] }>(res);
  return data.questions;
}

export async function evaluateCommunicationApi(params: {
  topicTitle: string;
  level: LearningLevel;
  objective: string;
  exercisePrompt: string;
  userResponse: string;
  languagePreference: TutorLanguage;
}): Promise<CommunicationEvaluationResult> {
  const res = await fetch('/api/ai/communication', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...params,
      mode: 'evaluate',
    }),
  });
  const data = await parseJsonOrThrow<{ evaluation: CommunicationEvaluationResult }>(res);
  return data.evaluation;
}

export async function explainCommunicationApi(params: {
  topicTitle: string;
  level: LearningLevel;
  objective: string;
  exercisePrompt: string;
  customQuestion?: string;
  languagePreference: TutorLanguage;
}): Promise<{
  explanation: string;
  extraExamples: string[];
  practiceTip: string;
}> {
  const res = await fetch('/api/ai/communication', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...params,
      mode: 'explain',
    }),
  });
  return parseJsonOrThrow<{
    explanation: string;
    extraExamples: string[];
    practiceTip: string;
  }>(res);
}

