import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  BookmarkCheck,
  Bot,
  CheckCircle2,
  Download,
  FileText,
  GraduationCap,
  Languages,
  Loader2,
  PlaySquare,
  RefreshCw,
  Send,
  Sparkles,
  Trash2,
  Wand2,
} from 'lucide-react';
import { VIDEO_LESSONS } from '../../data/videoLessonsData';
import { useEduPath } from '../../context/EduPathContext';
import {
  fetchYouTubeMetadata,
  fetchYouTubeTranscript,
  generateVideoNotesApi,
  sendTutorMessageApi,
  simplifyTopicNotesApi,
} from '../../services/aiLessonService';
import { downloadNotesAsPdf } from '../../services/pdfExportService';
import {
  LearningLevel,
  TutorChatMessage,
  TutorLanguage,
  YouTubeVideoResource,
} from '../../types/eduPath';

type LessonTab = 'video' | 'notes' | 'tutor';

function getSuggestedPrompts(subject: string): string[] {
  if (subject.includes('Japanese')) {
    return [
      'Teach me Hiragana & Katakana step by step with pronunciation.',
      'Explain this in Tanglish.',
      'Explain this in Tamil.',
      'Explain Japanese particles は (wa), が (ga), を (wo), に (ni) simply.',
      'Give me 5 daily Japanese conversation phrases with Romaji & meaning.',
      'Teach me 5 beginner Kanji with radicals and On/Kun readings.',
      'Give me JLPT N5 vocabulary & grammar practice exercises.',
      "I don't understand this topic. Teach me again.",
    ];
  }

  if (subject.includes('German')) {
    return [
      'Explain German articles (der, die, das) with easy rules & examples.',
      'Explain this in Tanglish.',
      'Explain this in Tamil.',
      'Teach me the German alphabet, Umlauts (Ä, Ö, Ü, ß) & pronunciation.',
      'Explain German V2 sentence formation and Nebensatz word order.',
      'Give me 5 daily German conversation phrases with pronunciation.',
      'Give me CEFR A1 vocabulary & grammar practice exercises.',
      "I don't understand this topic. Teach me again.",
    ];
  }

  const compareBySubject: Record<string, string> = {
    Physics: 'What is the difference between speed and velocity?',
    Chemistry: 'What is the difference between atomic number and mass number?',
    Python: 'What is the difference between a for loop and a while loop?',
    Mathematics: 'What is the difference between differentiation and integration?',
    'C Programming': 'What is the difference between a normal variable and a pointer?',
    Java: 'What is the difference between primitive types and reference objects in Java?',
    JavaScript: 'What is the difference between let and const in JavaScript?',
    'Web Development': 'What is the difference between semantic tags like <main> and <div>?',
    'Artificial Intelligence': 'What is the difference between supervised and unsupervised learning?',
    'Computer Science': 'What is the difference between early mechanical calculators and binary computers?',
    'Communication Skills': 'How does the What / So What / Now What framework help in interviews?',
  };

  const comparePrompt =
    compareBySubject[subject] ?? 'What is the difference between these core concepts?';

  return [
    'Explain this topic in simple words.',
    'Explain this in Tamil.',
    'Explain this in Tanglish.',
    'Explain this in English.',
    'Give me a real-world example.',
    'Explain step by step.',
    comparePrompt,
    'Give me important exam questions.',
    'Summarize this video.',
    "I don't understand this topic. Teach me again.",
  ];
}

const LESSON_SUBJECTS = Array.from(new Set(VIDEO_LESSONS.map((l) => l.subject)));

function FormattedTutorText({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/).filter((b) => b.trim().length > 0);
  return (
    <div className="space-y-2.5 text-sm leading-relaxed">
      {blocks.map((block, idx) => {
        const lines = block.split('\n').filter((l) => l.trim().length > 0);
        const isList = lines.every(
          (l) => /^[-*•]\s+/.test(l.trim()) || /^\d+[.)]\s+/.test(l.trim())
        );

        if (isList) {
          return (
            <ul key={idx} className="space-y-1.5 pl-4 list-disc">
              {lines.map((line, lineIdx) => (
                <li key={lineIdx}>
                  {line.trim().replace(/^([-*•]|\d+[.)])\s+/, '')}
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={idx} className="whitespace-pre-line">
            {block}
          </p>
        );
      })}
    </div>
  );
}

export function VideoLessonWorkspaceView() {
  const {
    onboarding,
    selectedLessonId,
    setSelectedLessonId,
    generatedNotesByVideo,
    setNotesForVideo,
    savedNotes,
    saveNoteToLibrary,
    getTutorMessages,
    appendTutorMessages,
    clearTutorMessages,
    navigate,
  } = useEduPath();

  const currentLesson = useMemo(
    () => VIDEO_LESSONS.find((l) => l.id === selectedLessonId) ?? VIDEO_LESSONS[0],
    [selectedLessonId]
  );

  const lessonsInSelectedSubject = useMemo(
    () => VIDEO_LESSONS.filter((l) => l.subject === currentLesson.subject),
    [currentLesson.subject]
  );

  const [activeTab, setActiveTab] = useState<LessonTab>('video');
  const [playlistLevelFilter, setPlaylistLevelFilter] = useState<'All Levels' | LearningLevel>('All Levels');
  const [customVideos, setCustomVideos] = useState<YouTubeVideoResource[]>([]);
  const allLessonVideos = useMemo(
    () => [...currentLesson.videos, ...customVideos],
    [currentLesson.videos, customVideos]
  );
  const subjectAllVideos = useMemo(() => {
    const seen = new Set<string>();
    const combined: YouTubeVideoResource[] = [];
    for (const v of [...currentLesson.videos, ...customVideos]) {
      if (!seen.has(v.videoId)) {
        seen.add(v.videoId);
        combined.push(v);
      }
    }
    for (const lesson of lessonsInSelectedSubject) {
      for (const v of lesson.videos) {
        if (!seen.has(v.videoId)) {
          seen.add(v.videoId);
          combined.push(v);
        }
      }
    }
    return combined;
  }, [currentLesson.videos, customVideos, lessonsInSelectedSubject]);

  const filteredPlaylistVideos = useMemo(() => {
    if (playlistLevelFilter === 'All Levels') {
      return allLessonVideos;
    }
    const matching = subjectAllVideos.filter(
      (v) => (v.level ?? currentLesson.level) === playlistLevelFilter
    );
    return matching.length > 0 ? matching : allLessonVideos;
  }, [playlistLevelFilter, allLessonVideos, subjectAllVideos, currentLesson.level]);

  const [selectedVideoId, setSelectedVideoId] = useState<string>(
    currentLesson.videos[0].videoId
  );

  // Sync video selection when lesson changes
  useEffect(() => {
    setSelectedVideoId(currentLesson.videos[0].videoId);
    setPlaylistLevelFilter('All Levels');
    setCustomVideos([]);
    setManualTranscriptInput('');
    setShowManualTranscriptBox(false);
    setSimplifiedExplanation(null);
    setNotesError(null);
  }, [currentLesson.id]);

  const activeVideo = useMemo(
    () =>
      subjectAllVideos.find((v) => v.videoId === selectedVideoId) ??
      allLessonVideos[0],
    [subjectAllVideos, allLessonVideos, selectedVideoId]
  );

  // Custom YouTube URL loader state
  const [youtubeUrlInput, setYoutubeUrlInput] = useState('');
  const [loadingUrl, setLoadingUrl] = useState(false);
  const [urlError, setUrlError] = useState<string | null>(null);

  // Transcript resolution state
  const [transcriptState, setTranscriptState] = useState<{
    status: 'idle' | 'loading' | 'live' | 'verified-lesson' | 'manual' | 'unavailable';
    text: string;
    sourceLabel: string;
    reason?: string;
  }>({
    status: 'idle',
    text: '',
    sourceLabel: '',
  });
  const [showManualTranscriptBox, setShowManualTranscriptBox] = useState(false);
  const [manualTranscriptInput, setManualTranscriptInput] = useState('');

  // Resolve transcript whenever activeVideo changes
  useEffect(() => {
    let cancelled = false;

    async function resolveTranscript() {
      setTranscriptState({
        status: 'loading',
        text: '',
        sourceLabel: 'Checking YouTube transcript...',
      });
      setSimplifiedExplanation(null);
      setNotesError(null);

      try {
        const res = await fetchYouTubeTranscript(activeVideo.videoId);
        if (cancelled) return;

        if (res.available && res.transcript) {
          setTranscriptState({
            status: 'live',
            text: res.transcript,
            sourceLabel: `Live YouTube Transcript (${res.language || 'en'})`,
          });
          return;
        }

        if (activeVideo.verifiedTranscript) {
          setTranscriptState({
            status: 'verified-lesson',
            text: activeVideo.verifiedTranscript,
            sourceLabel: 'Verified Lesson Transcript (Curated Course Material)',
          });
          return;
        }

        setTranscriptState({
          status: 'unavailable',
          text: '',
          sourceLabel: 'Transcript unavailable',
          reason:
            res.reason ||
            'Live transcript could not be retrieved for this video.',
        });
      } catch {
        if (cancelled) return;
        if (activeVideo.verifiedTranscript) {
          setTranscriptState({
            status: 'verified-lesson',
            text: activeVideo.verifiedTranscript,
            sourceLabel: 'Verified Lesson Transcript (Curated Course Material)',
          });
        } else {
          setTranscriptState({
            status: 'unavailable',
            text: '',
            sourceLabel: 'Transcript unavailable',
            reason:
              'Could not connect to the YouTube transcript service. You can paste the video transcript manually below.',
          });
        }
      }
    }

    resolveTranscript();
    return () => {
      cancelled = true;
    };
  }, [activeVideo.videoId, activeVideo.verifiedTranscript]);

  // Notes generation state
  const currentNotes = generatedNotesByVideo[activeVideo.videoId] ?? null;
  const [generatingNotes, setGeneratingNotes] = useState(false);
  const [notesError, setNotesError] = useState<string | null>(null);
  const [savedSuccessToast, setSavedSuccessToast] = useState(false);

  // Simplify state
  const [simplifying, setSimplifying] = useState(false);
  const [simplifiedExplanation, setSimplifiedExplanation] = useState<{
    heading: string;
    text: string;
  } | null>(null);

  // Tutor state
  const [tutorLanguage, setTutorLanguage] = useState<TutorLanguage>(
    onboarding.preferredLanguage === 'Tamil'
      ? 'Tamil'
      : onboarding.preferredLanguage === 'Tanglish'
        ? 'Tanglish'
        : 'English'
  );
  const [chatInput, setChatInput] = useState('');
  const [tutorLoading, setTutorLoading] = useState(false);
  const [tutorError, setTutorError] = useState<string | null>(null);
  const chatBottomRef = useRef<HTMLDivElement | null>(null);

  const chatMessages = getTutorMessages(currentLesson.id);

  useEffect(() => {
    if (activeTab === 'tutor') {
      chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages.length, activeTab, tutorLoading]);

  const isNoteSaved = savedNotes.some((n) => n.videoId === activeVideo.videoId);

  const handleLoadCustomVideo = async (e: FormEvent) => {
    e.preventDefault();
    setUrlError(null);
    if (!youtubeUrlInput.trim()) {
      setUrlError('Paste a YouTube video link or 11-character video ID.');
      return;
    }

    setLoadingUrl(true);
    try {
      const meta = await fetchYouTubeMetadata(youtubeUrlInput);
      const customVideo: YouTubeVideoResource = {
        videoId: meta.videoId,
        title: meta.title,
        channelName: meta.channelName,
        duration: 'YouTube Video',
        thumbnailUrl: meta.thumbnailUrl,
        isCustom: true,
      };
      setCustomVideos((prev) => {
        const filtered = prev.filter((v) => v.videoId !== meta.videoId);
        return [customVideo, ...filtered];
      });
      setSelectedVideoId(meta.videoId);
      setYoutubeUrlInput('');
      setActiveTab('video');
    } catch (err) {
      setUrlError(err instanceof Error ? err.message : 'Unable to load YouTube video.');
    } finally {
      setLoadingUrl(false);
    }
  };

  const handleApplyManualTranscript = () => {
    const cleaned = manualTranscriptInput.trim();
    if (cleaned.length < 60) {
      setNotesError('Please paste at least a short paragraph (60+ characters) of the video transcript.');
      return;
    }
    setNotesError(null);
    setTranscriptState({
      status: 'manual',
      text: cleaned,
      sourceLabel: 'Student-Provided Video Transcript',
    });
    setShowManualTranscriptBox(false);
  };

  const handleGenerateNotes = async () => {
    setNotesError(null);
    setSavedSuccessToast(false);

    if (!transcriptState.text || transcriptState.text.trim().length < 60) {
      setNotesError(
        'A verified video transcript is not available for this video yet. We do not generate generic notes from the title alone—please select a video with a verified transcript or paste the transcript text.'
      );
      setShowManualTranscriptBox(true);
      return;
    }

    setGeneratingNotes(true);
    setSimplifiedExplanation(null);

    try {
      const notes = await generateVideoNotesApi({
        subject: currentLesson.subject,
        lessonTitle: currentLesson.title,
        level: onboarding.knowledgeLevel,
        videoTitle: activeVideo.title,
        channelName: activeVideo.channelName,
        transcript: transcriptState.text,
        transcriptSource: transcriptState.sourceLabel,
      });
      setNotesForVideo(activeVideo.videoId, notes);
      setActiveTab('notes');
    } catch (err) {
      setNotesError(
        err instanceof Error ? err.message : 'Failed to generate AI notes from video transcript.'
      );
    } finally {
      setGeneratingNotes(false);
    }
  };

  const handleSimplify = async (sectionHeading?: string) => {
    if (!transcriptState.text) {
      setNotesError('Transcript is required to simplify concepts.');
      return;
    }
    setSimplifying(true);
    setNotesError(null);
    try {
      const simplifiedText = await simplifyTopicNotesApi({
        subject: currentLesson.subject,
        lessonTitle: currentLesson.title,
        level: onboarding.knowledgeLevel,
        videoTitle: activeVideo.title,
        channelName: activeVideo.channelName,
        transcript: transcriptState.text,
        simplifySectionHeading: sectionHeading,
      });
      setSimplifiedExplanation({
        heading: sectionHeading || 'Simplified Breakdown of Difficult Concepts',
        text: simplifiedText,
      });
    } catch (err) {
      setNotesError(
        err instanceof Error ? err.message : 'Unable to simplify explanation right now.'
      );
    } finally {
      setSimplifying(false);
    }
  };

  const handleSaveNotes = () => {
    if (!currentNotes) return;
    saveNoteToLibrary({
      lessonId: currentLesson.id,
      subject: currentLesson.subject,
      lessonTitle: currentLesson.title,
      videoId: activeVideo.videoId,
      videoTitle: activeVideo.title,
      channelName: activeVideo.channelName,
      notes: currentNotes,
    });
    setSavedSuccessToast(true);
    setTimeout(() => setSavedSuccessToast(false), 3000);
  };

  const handleDownloadPdf = () => {
    if (!currentNotes) return;
    downloadNotesAsPdf({
      notes: currentNotes,
      subject: currentLesson.subject,
      lessonTitle: currentLesson.title,
      videoTitle: activeVideo.title,
      channelName: activeVideo.channelName,
    });
  };

  const handleSendTutorMessage = async (
    messageText: string,
    options?: { teachMode?: boolean; overrideLang?: TutorLanguage }
  ) => {
    const trimmed = messageText.trim();
    if (!trimmed || tutorLoading) return;

    const lower = trimmed.toLowerCase();
    const effectiveLang =
      options?.overrideLang ??
      (lower.includes('tanglish')
        ? 'Tanglish'
        : lower.includes('in tamil')
          ? 'Tamil'
          : lower.includes('in english')
            ? 'English'
            : tutorLanguage);

    if (options?.overrideLang) {
      setTutorLanguage(options.overrideLang);
    }

    setTutorError(null);
    const userMsg: TutorChatMessage = {
      id: `msg-u-${Date.now()}`,
      role: 'user',
      text: trimmed,
      isTeachMode: options?.teachMode,
      timestampLabel: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    const historyBefore = chatMessages;
    appendTutorMessages(currentLesson.id, [userMsg]);
    setChatInput('');
    setTutorLoading(true);

    const notesSummaryText = currentNotes
      ? `${currentNotes.overview}\nKey sections: ${currentNotes.sections
          .map((s) => `${s.heading}: ${s.explanation}`)
          .join(' | ')}`
      : '';

    try {
      const response = await sendTutorMessageApi({
        subject: currentLesson.subject,
        lessonTitle: currentLesson.title,
        level: onboarding.knowledgeLevel,
        videoTitle: activeVideo.title,
        transcript: transcriptState.text,
        notesSummary: notesSummaryText,
        languagePreference: effectiveLang,
        teachMode: Boolean(options?.teachMode),
        history: historyBefore,
        message: trimmed,
      });

      const tutorMsg: TutorChatMessage = {
        id: `msg-m-${Date.now()}`,
        role: 'model',
        text: response.reply,
        followUpQuestions: response.followUpQuestions,
        isTeachMode: options?.teachMode,
        timestampLabel: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
      appendTutorMessages(currentLesson.id, [tutorMsg]);
    } catch (err) {
      setTutorError(
        err instanceof Error
          ? err.message
          : 'Unable to reach EDUPATH AI Personal Tutor right now.'
      );
    } finally {
      setTutorLoading(false);
    }
  };

  const handleTeachMeTopic = () => {
    setActiveTab('tutor');
    handleSendTutorMessage(
      `Teach me "${currentLesson.title}" (${currentLesson.subject}) step by step at a ${onboarding.knowledgeLevel} level, give examples, and ask me a couple of quick understanding questions.`,
      { teachMode: true }
    );
  };

  const suggestedPrompts = useMemo(
    () => getSuggestedPrompts(currentLesson.subject),
    [currentLesson.subject]
  );

  return (
    <div className="space-y-6">
      {/* Lesson Selector & Context Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#6D28D9]">
              AI Video Learning &amp; Personal Tutor · {currentLesson.subject} ·{' '}
              {onboarding.knowledgeLevel} Level
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0B1120]">
              {currentLesson.title}
            </h2>
            <p className="mt-1 text-sm text-slate-600 max-w-3xl">
              {currentLesson.summary}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3 shrink-0">
            <div>
              <label
                htmlFor="subject-picker"
                className="block text-[11px] font-semibold text-slate-500 mb-1"
              >
                Subject
              </label>
              <select
                id="subject-picker"
                value={currentLesson.subject}
                onChange={(e) => {
                  const firstInSubject = VIDEO_LESSONS.find(
                    (l) => l.subject === e.target.value
                  );
                  if (firstInSubject) {
                    setSelectedLessonId(firstInSubject.id);
                  }
                }}
                className="w-full sm:w-48 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-[#0B1120] focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
              >
                {LESSON_SUBJECTS.map((subj) => (
                  <option key={subj} value={subj}>
                    {subj}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="lesson-picker"
                className="block text-[11px] font-semibold text-slate-500 mb-1"
              >
                Lesson
              </label>
              <select
                id="lesson-picker"
                value={currentLesson.id}
                onChange={(e) => setSelectedLessonId(e.target.value)}
                className="w-full sm:w-64 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-[#0B1120] focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
              >
                {lessonsInSelectedSubject.map((lesson) => (
                  <option key={lesson.id} value={lesson.id}>
                    {lesson.title}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleTeachMeTopic}
              className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-[#0B1120] text-sm font-semibold text-white hover:bg-[#5B21B6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <GraduationCap className="h-4 w-4 text-[#C4B5FD]" aria-hidden="true" />
              <span>Teach Me This Topic</span>
            </button>
          </div>
        </div>

        {/* 3 Main Lesson Tabs */}
        <div
          role="tablist"
          aria-label="Lesson workspace tabs"
          className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4"
        >
          <button
            role="tab"
            type="button"
            aria-selected={activeTab === 'video'}
            onClick={() => setActiveTab('video')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'video'
                ? 'bg-gradient-to-r from-[#5B21B6] to-[#4F46E5] text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
            }`}
          >
            <PlaySquare className="h-4 w-4" aria-hidden="true" />
            <span>1. Video</span>
          </button>

          <button
            role="tab"
            type="button"
            aria-selected={activeTab === 'notes'}
            onClick={() => setActiveTab('notes')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'notes'
                ? 'bg-gradient-to-r from-[#5B21B6] to-[#4F46E5] text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
            }`}
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>2. AI Notes</span>
            {currentNotes && (
              <span className="ml-1 text-[11px] font-mono opacity-90">· Ready</span>
            )}
          </button>

          <button
            role="tab"
            type="button"
            aria-selected={activeTab === 'tutor'}
            onClick={() => setActiveTab('tutor')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'tutor'
                ? 'bg-gradient-to-r from-[#5B21B6] to-[#4F46E5] text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
            }`}
          >
            <Bot className="h-4 w-4" aria-hidden="true" />
            <span>3. AI Personal Tutor</span>
            {chatMessages.length > 0 && (
              <span className="ml-1 text-[11px] font-mono tabular-nums opacity-90">
                ({chatMessages.length})
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => navigate('/dashboard/library')}
            className="ml-auto text-xs font-semibold text-[#5B21B6] hover:underline cursor-pointer"
          >
            Saved Study Library ({savedNotes.length}) →
          </button>
        </div>
      </section>

      {/* TAB 1: VIDEO */}
      {activeTab === 'video' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Embedded YouTube Player + Generate AI Notes CTA */}
          <div className="lg:col-span-8 space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
              <div className="aspect-video w-full bg-[#0B1120]">
                <iframe
                  key={activeVideo.videoId}
                  src={`https://www.youtube.com/embed/${activeVideo.videoId}?rel=0`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#5B21B6]">
                      {activeVideo.channelName} · {activeVideo.duration}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-[#0B1120]">
                      {activeVideo.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    disabled={generatingNotes || transcriptState.status === 'loading'}
                    onClick={handleGenerateNotes}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#4F46E5] text-sm font-semibold text-white shadow-sm hover:brightness-110 disabled:opacity-60 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {generatingNotes ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Analyzing Transcript...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" aria-hidden="true" />
                        <span>Generate AI Notes</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Transcript Verification Status */}
                <div className="mt-5 pt-4 border-t border-slate-100">
                  {transcriptState.status === 'loading' && (
                    <p className="inline-flex items-center gap-2 text-xs text-slate-500">
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      <span>Verifying YouTube video transcript access...</span>
                    </p>
                  )}

                  {(transcriptState.status === 'live' ||
                    transcriptState.status === 'verified-lesson' ||
                    transcriptState.status === 'manual') && (
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        <span>{transcriptState.sourceLabel}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowManualTranscriptBox((v) => !v)}
                        className="text-slate-500 hover:text-[#0B1120] underline cursor-pointer"
                      >
                        {showManualTranscriptBox ? 'Hide transcript editor' : 'View / edit transcript'}
                      </button>
                    </div>
                  )}

                  {transcriptState.status === 'unavailable' && (
                    <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs sm:text-sm text-amber-950 space-y-2">
                      <div className="flex items-start gap-2.5">
                        <AlertCircle className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          <p className="font-semibold">
                            Video Transcript Unavailable From YouTube
                          </p>
                          <p className="mt-1 text-xs text-amber-900 leading-relaxed">
                            {transcriptState.reason} EDUPATH AI does not generate generic notes solely from a video title. Open “Show transcript” on YouTube, paste the transcript below, and generate verified notes.
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowManualTranscriptBox(true)}
                        className="text-xs font-semibold text-[#5B21B6] hover:underline cursor-pointer"
                      >
                        Paste Video Transcript →
                      </button>
                    </div>
                  )}

                  {showManualTranscriptBox && (
                    <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                      <label
                        htmlFor="manual-transcript"
                        className="block text-xs font-semibold text-[#0B1120]"
                      >
                        Video Transcript Text (used strictly as ground truth for AI Notes &amp; Tutor)
                      </label>
                      <textarea
                        id="manual-transcript"
                        rows={5}
                        value={manualTranscriptInput || transcriptState.text}
                        onChange={(e) => setManualTranscriptInput(e.target.value)}
                        placeholder="Paste the official YouTube transcript here..."
                        className="w-full rounded-xl border border-slate-300 bg-white p-3 text-xs sm:text-sm text-[#0B1120] focus:border-[#6D28D9] focus:outline-none"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setShowManualTranscriptBox(false)}
                          className="px-3 py-1.5 text-xs font-semibold text-slate-600 cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={handleApplyManualTranscript}
                          className="px-4 py-2 rounded-lg bg-[#0B1120] text-xs font-semibold text-white hover:bg-[#5B21B6] transition-colors cursor-pointer"
                        >
                          Use This Transcript
                        </button>
                      </div>
                    </div>
                  )}

                  {notesError && (
                    <p
                      role="alert"
                      className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs sm:text-sm font-medium text-rose-800"
                    >
                      {notesError}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Video Playlist + Load Any YouTube URL */}
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-[#0B1120]">
                  Educational Videos for {currentLesson.subject}
                </h3>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Select a video or filter by difficulty level to watch and generate transcript-based notes.
              </p>

              {lessonsInSelectedSubject.length > 1 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {(['All Levels', 'Beginner', 'Intermediate', 'Advanced'] as const).map(
                    (lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => {
                          setPlaylistLevelFilter(lvl);
                          if (lvl === 'All Levels') {
                            setSelectedVideoId(currentLesson.videos[0].videoId);
                          } else {
                            const firstMatch = subjectAllVideos.find(
                              (v) => (v.level ?? currentLesson.level) === lvl
                            );
                            if (firstMatch) {
                              setSelectedVideoId(firstMatch.videoId);
                            }
                          }
                        }}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                          playlistLevelFilter === lvl
                            ? 'bg-[#0B1120] text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {lvl}
                      </button>
                    )
                  )}
                </div>
              )}

              <div className="mt-4 space-y-3">
                {filteredPlaylistVideos.map((vid) => {
                  const selected = vid.videoId === activeVideo.videoId;
                  const hasNotes = Boolean(generatedNotesByVideo[vid.videoId]);
                  return (
                    <button
                      key={vid.videoId}
                      type="button"
                      onClick={() => setSelectedVideoId(vid.videoId)}
                      className={`w-full text-left rounded-xl border p-2.5 flex items-start gap-3 transition-all cursor-pointer ${
                        selected
                          ? 'border-[#6D28D9] bg-[#6D28D9]/[0.05]'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <img
                        src={vid.thumbnailUrl}
                        alt={vid.title}
                        referrerPolicy="no-referrer"
                        className="h-16 w-24 rounded-lg object-cover bg-slate-900 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-[#0B1120] line-clamp-2">
                          {vid.title}
                        </p>
                        <p className="mt-1 text-[11px] text-slate-500 truncate">
                          {vid.channelName} · {vid.duration}
                          {vid.level ? ` · ${vid.level}` : ''}
                        </p>
                        {vid.topicTag && (
                          <p className="mt-0.5 text-[11px] font-medium text-slate-600 truncate">
                            {vid.topicTag}
                          </p>
                        )}
                        {hasNotes && (
                          <p className="mt-1 text-[11px] font-semibold text-[#5B21B6]">
                            AI Notes Ready
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Load Any Educational YouTube URL */}
            <form
              onSubmit={handleLoadCustomVideo}
              className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3"
              noValidate
            >
              <h3 className="font-display text-sm font-semibold text-[#0B1120]">
                Load Another YouTube Lesson Video
              </h3>
              <p className="text-xs text-slate-500">
                Paste any educational YouTube URL to fetch its metadata and transcript.
              </p>
              <input
                type="url"
                value={youtubeUrlInput}
                onChange={(e) => setYoutubeUrlInput(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                aria-label="YouTube video URL"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs sm:text-sm text-[#0B1120] focus:border-[#6D28D9] focus:outline-none"
              />
              {urlError && (
                <p role="alert" className="text-xs font-medium text-rose-600">
                  {urlError}
                </p>
              )}
              <button
                type="submit"
                disabled={loadingUrl}
                className="w-full min-h-[40px] rounded-xl bg-[#0B1120] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E293B] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {loadingUrl ? 'Loading Video...' : 'Load YouTube Video'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TAB 2: AI NOTES */}
      {activeTab === 'notes' && (
        <div className="space-y-6">
          {!currentNotes ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center max-w-2xl mx-auto">
              <FileText className="mx-auto h-10 w-10 text-[#6D28D9]" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-bold text-[#0B1120]">
                No AI Notes Generated Yet for This Video
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Click Generate AI Notes below to analyze the verified transcript of{' '}
                <span className="font-semibold text-[#0B1120]">{activeVideo.title}</span> and create structured headings, definitions, examples, formulas, Q&amp;A, and a revision summary.
              </p>

              {notesError && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs sm:text-sm font-medium text-rose-800 text-left"
                >
                  {notesError}
                </p>
              )}

              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  disabled={generatingNotes || transcriptState.status === 'loading'}
                  onClick={handleGenerateNotes}
                  className="inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#4F46E5] text-sm font-semibold text-white hover:brightness-110 disabled:opacity-60 transition-all cursor-pointer"
                >
                  {generatingNotes ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Generating Detailed Notes...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                      <span>Generate AI Notes</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('video')}
                  className="min-h-[46px] px-5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-[#0B1120] hover:bg-slate-50 cursor-pointer"
                >
                  Back to Video
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Notes Action Toolbar */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#5B21B6]">
                    Transcript-Grounded Study Notes · {activeVideo.channelName}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#0B1120]">
                    {currentNotes.title}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleSaveNotes}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-[#0B1120] hover:border-[#6D28D9]/50 cursor-pointer"
                  >
                    {isNoteSaved || savedSuccessToast ? (
                      <>
                        <BookmarkCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                        <span>{savedSuccessToast ? 'Saved to Library!' : 'Saved in Library'}</span>
                      </>
                    ) : (
                      <>
                        <Bookmark className="h-4 w-4 text-[#6D28D9]" aria-hidden="true" />
                        <span>Save Notes</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-[#0B1120] text-xs font-semibold text-white hover:bg-[#1E293B] cursor-pointer"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download PDF</span>
                  </button>

                  <button
                    type="button"
                    disabled={generatingNotes}
                    onClick={handleGenerateNotes}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-[#0B1120] hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
                  >
                    <RefreshCw
                      className={`h-3.5 w-3.5 ${generatingNotes ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                    <span>Regenerate Notes</span>
                  </button>

                  <button
                    type="button"
                    disabled={simplifying}
                    onClick={() => handleSimplify()}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-gradient-to-r from-[#5B21B6] to-[#4F46E5] text-xs font-semibold text-white hover:brightness-110 disabled:opacity-60 cursor-pointer"
                  >
                    <Wand2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{simplifying ? 'Simplifying...' : 'Ask AI to Simplify'}</span>
                  </button>
                </div>
              </div>

              {notesError && (
                <p
                  role="alert"
                  className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs sm:text-sm font-medium text-rose-800"
                >
                  {notesError}
                </p>
              )}

              {/* Simplified Explanation Drawer if requested */}
              {simplifiedExplanation && (
                <div className="rounded-2xl border border-[#6D28D9]/40 bg-[#6D28D9]/[0.04] p-6">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xs font-semibold text-[#5B21B6]">
                      AI Simplified Explanation · {simplifiedExplanation.heading}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSimplifiedExplanation(null)}
                      className="text-xs font-semibold text-slate-500 hover:text-[#0B1120] cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                  <div className="mt-3 text-[#0B1120]">
                    <FormattedTutorText text={simplifiedExplanation.text} />
                  </div>
                </div>
              )}

              {/* Structured Notes Content */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-8 space-y-5">
                  {/* Overview */}
                  <div className="rounded-2xl border border-slate-200 bg-white p-6">
                    <h4 className="font-display text-lg font-bold text-[#0B1120]">Overview</h4>
                    <p className="mt-2 text-sm sm:text-base text-slate-700 leading-relaxed">
                      {currentNotes.overview}
                    </p>
                  </div>

                  {/* Concept Sections */}
                  {currentNotes.sections.map((section, idx) => (
                    <section
                      key={section.heading}
                      className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h4 className="font-display text-lg font-bold text-[#0B1120]">
                          <span className="font-mono text-[#6D28D9] mr-2">0{idx + 1}.</span>
                          {section.heading}
                        </h4>
                        <button
                          type="button"
                          disabled={simplifying}
                          onClick={() => handleSimplify(section.heading)}
                          className="text-xs font-semibold text-[#5B21B6] hover:underline cursor-pointer"
                        >
                          Simplify this section
                        </button>
                      </div>

                      <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                        {section.explanation}
                      </p>

                      {section.keyPoints.length > 0 && (
                        <div className="pt-2">
                          <p className="text-xs font-semibold text-[#0B1120]">Key Points</p>
                          <ul className="mt-2 space-y-1.5 list-disc pl-5 text-sm text-slate-700">
                            {section.keyPoints.map((pt) => (
                              <li key={pt}>{pt}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {section.examples.length > 0 && (
                        <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4">
                          <p className="text-xs font-semibold text-[#5B21B6]">Examples</p>
                          <ul className="mt-1.5 space-y-1.5 text-sm text-slate-700">
                            {section.examples.map((ex) => (
                              <li key={ex}>• {ex}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </section>
                  ))}

                  {/* Important Q&A */}
                  {currentNotes.importantQA.length > 0 && (
                    <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
                      <h4 className="font-display text-lg font-bold text-[#0B1120]">
                        Important Questions &amp; Answers
                      </h4>
                      <div className="divide-y divide-slate-100">
                        {currentNotes.importantQA.map((qa, qIdx) => (
                          <div key={qIdx} className="py-3.5 first:pt-0 last:pb-0">
                            <p className="text-sm font-semibold text-[#0B1120]">
                              Q{qIdx + 1}: {qa.question}
                            </p>
                            <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
                              {qa.answer}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </div>

                {/* Right Column: Definitions, Formulas & Revision Summary */}
                <div className="lg:col-span-4 space-y-5">
                  {currentNotes.definitions.length > 0 && (
                    <section className="rounded-2xl border border-slate-200 bg-white p-5">
                      <h4 className="font-display text-base font-bold text-[#0B1120]">
                        Important Definitions
                      </h4>
                      <dl className="mt-3 divide-y divide-slate-100 text-sm">
                        {currentNotes.definitions.map((def) => (
                          <div key={def.term} className="py-2.5 first:pt-0 last:pb-0">
                            <dt className="font-semibold text-[#5B21B6]">{def.term}</dt>
                            <dd className="mt-0.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                              {def.meaning}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </section>
                  )}

                  {currentNotes.formulas.length > 0 && (
                    <section className="rounded-2xl border border-slate-200 bg-white p-5">
                      <h4 className="font-display text-base font-bold text-[#0B1120]">
                        Formulas &amp; Explanations
                      </h4>
                      <div className="mt-3 space-y-3">
                        {currentNotes.formulas.map((f, idx) => (
                          <div
                            key={idx}
                            className="rounded-xl bg-[#0B1120] p-3.5 text-white space-y-1.5"
                          >
                            <p className="font-mono text-sm font-semibold text-[#C4B5FD]">
                              {f.formula}
                            </p>
                            <p className="text-xs text-slate-200 leading-relaxed">
                              {f.explanation}
                            </p>
                            <p className="text-[11px] text-slate-400">
                              Variables: {f.variables}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  <section className="rounded-2xl border border-slate-200 bg-[#0B1120] p-5 text-white">
                    <h4 className="font-display text-base font-bold text-white">
                      Quick Revision Summary
                    </h4>
                    <ul className="mt-3 space-y-2 text-xs sm:text-sm text-slate-200">
                      {currentNotes.revisionSummary.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2
                            className="h-4 w-4 text-[#A78BFA] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => setActiveTab('tutor')}
                      className="mt-5 w-full min-h-[40px] rounded-xl bg-gradient-to-r from-[#5B21B6] to-[#4F46E5] px-4 py-2 text-xs font-semibold text-white hover:brightness-110 transition-all cursor-pointer"
                    >
                      Ask AI Personal Tutor About These Notes
                    </button>
                  </section>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: AI PERSONAL TUTOR */}
      {activeTab === 'tutor' && (
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col">
          {/* Tutor Header & Context Bar */}
          <div className="bg-[#0B1120] p-5 sm:p-6 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <Bot className="h-5 w-5 text-[#C4B5FD]" aria-hidden="true" />
                <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight">
                  EDUPATH AI PERSONAL TUTOR
                </h3>
              </div>
              <p className="mt-1 text-xs text-slate-300">
                Context: {currentLesson.subject} · {onboarding.knowledgeLevel} Level ·{' '}
                {currentLesson.title} · Video: {activeVideo.title}
                {currentNotes ? ' · AI Notes Loaded' : ''}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Language Switcher */}
              <div className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-white/10 p-1">
                <Languages className="h-3.5 w-3.5 text-[#C4B5FD] ml-2 mr-1" aria-hidden="true" />
                {(['English', 'Tamil', 'Tanglish', 'Bilingual'] as TutorLanguage[]).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setTutorLanguage(lang)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      tutorLanguage === lang
                        ? 'bg-white text-[#0B1120]'
                        : 'text-slate-200 hover:text-white'
                    }`}
                  >
                    {lang === 'Tamil' ? 'தமிழ் / Tamil' : lang}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleTeachMeTopic}
                disabled={tutorLoading}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#5B21B6] to-[#4F46E5] text-xs font-semibold text-white hover:brightness-110 disabled:opacity-60 cursor-pointer"
              >
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Teach Me This Topic</span>
              </button>

              {chatMessages.length > 0 && (
                <button
                  type="button"
                  onClick={() => clearTutorMessages(currentLesson.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-white/15 text-xs font-semibold text-slate-200 hover:bg-white/10 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Clear Chat</span>
                </button>
              )}
            </div>
          </div>

          {/* Conversation Area */}
          <div className="p-5 sm:p-6 space-y-5 min-h-[380px] max-h-[540px] overflow-y-auto bg-[#F8FAFC]">
            {chatMessages.length === 0 ? (
              <div className="max-w-2xl mx-auto text-center py-6 space-y-4">
                <Bot className="mx-auto h-9 w-9 text-[#6D28D9]" aria-hidden="true" />
                <div>
                  <h4 className="font-display text-lg font-bold text-[#0B1120]">
                    Ask Anything About {currentLesson.title}
                  </h4>
                  <p className="mt-1 text-sm text-slate-600">
                    I automatically adapt to {currentLesson.subject}, your {onboarding.knowledgeLevel} level, video transcript, and study notes. Ask in English, Tamil, or Tanglish, or click Teach Me This Topic for a guided lesson.
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-2 pt-2">
                  {suggestedPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => handleSendTutorMessage(prompt)}
                      className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-[#0B1120] hover:border-[#6D28D9] hover:text-[#5B21B6] transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[88%] sm:max-w-[78%] rounded-2xl p-4 sm:p-5 ${
                        msg.role === 'user'
                          ? 'bg-gradient-to-r from-[#5B21B6] to-[#4F46E5] text-white'
                          : 'bg-white border border-slate-200 text-[#0B1120]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4 mb-1.5 text-[11px] opacity-80">
                        <span className="font-semibold">
                          {msg.role === 'user'
                            ? 'You'
                            : msg.isTeachMode
                              ? 'EDUPATH AI · Teaching Mode'
                              : 'EDUPATH AI Personal Tutor'}
                        </span>
                        <span className="font-mono tabular-nums">{msg.timestampLabel}</span>
                      </div>

                      <FormattedTutorText text={msg.text} />

                      {msg.role === 'model' &&
                        msg.followUpQuestions &&
                        msg.followUpQuestions.length > 0 && (
                          <div className="mt-4 pt-3 border-t border-slate-100">
                            <p className="text-[11px] font-semibold text-slate-500 mb-2">
                              Suggested Follow-up Questions
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {msg.followUpQuestions.map((fq) => (
                                <button
                                  key={fq}
                                  type="button"
                                  disabled={tutorLoading}
                                  onClick={() => handleSendTutorMessage(fq)}
                                  className="text-left rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-[#5B21B6] hover:border-[#6D28D9] transition-colors cursor-pointer"
                                >
                                  {fq}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                    </div>
                  </div>
                ))}

                {tutorLoading && (
                  <div className="flex justify-start">
                    <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 inline-flex items-center gap-2 text-xs font-medium text-slate-600">
                      <Loader2 className="h-4 w-4 animate-spin text-[#6D28D9]" aria-hidden="true" />
                      <span>EDUPATH AI Personal Tutor is thinking...</span>
                    </div>
                  </div>
                )}

                <div ref={chatBottomRef} />
              </>
            )}
          </div>

          {/* Quick Prompt Bar + Input Box */}
          <div className="border-t border-slate-200 bg-white p-4 sm:p-5 space-y-3">
            {chatMessages.length > 0 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {suggestedPrompts.slice(0, 5).map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={tutorLoading}
                    onClick={() => handleSendTutorMessage(prompt)}
                    className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-[#6D28D9] hover:text-[#5B21B6] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {tutorError && (
              <p
                role="alert"
                className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800"
              >
                {tutorError}
              </p>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendTutorMessage(chatInput);
              }}
              className="flex items-center gap-3"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={`Ask anything about ${currentLesson.title} in ${tutorLanguage}...`}
                aria-label="Ask EDUPATH AI Personal Tutor"
                className="flex-1 min-h-[46px] rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#0B1120] focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
              />
              <button
                type="submit"
                disabled={tutorLoading || !chatInput.trim()}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#4F46E5] text-sm font-semibold text-white hover:brightness-110 disabled:opacity-50 transition-all shrink-0 cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Send</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
