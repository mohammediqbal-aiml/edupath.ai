import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  History,
  Loader2,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useEduPath } from '../../context/EduPathContext';
import { AI_QUIZ_SUBJECTS } from '../../data/quizCatalogData';
import { generateQuizBatchApi } from '../../services/aiLessonService';
import { AiQuizQuestion, LearningLevel } from '../../types/eduPath';

const DIFFICULTIES: LearningLevel[] = ['Beginner', 'Intermediate', 'Advanced'];
type TimerMode = 'off' | 'stopwatch' | 'countdown';

function formatTimer(seconds: number): string {
  const safe = Math.max(0, seconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function QuizPerformanceView() {
  const {
    subjectPerformance,
    quizAttempts,
    courseProgress,
    recordQuizAttempt,
    startOrOpenCourseRoadmap,
  } = useEduPath();

  // Generator controls
  const [selectedSubject, setSelectedSubject] = useState<string>(
    AI_QUIZ_SUBJECTS[2].subject // Python default
  );
  const subjectConfig = useMemo(
    () =>
      AI_QUIZ_SUBJECTS.find((s) => s.subject === selectedSubject) ??
      AI_QUIZ_SUBJECTS[0],
    [selectedSubject]
  );

  const [selectedTopic, setSelectedTopic] = useState<string>(
    subjectConfig.topics[0]
  );
  const [useCustomTopic, setUseCustomTopic] = useState(false);
  const [customTopic, setCustomTopic] = useState('');
  const [difficulty, setDifficulty] = useState<LearningLevel>('Beginner');
  const [timerMode, setTimerMode] = useState<TimerMode>('off');

  // Unlimited 5-Question Quiz Session State
  const [questions, setQuestions] = useState<AiQuizQuestion[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [roundNumber, setRoundNumber] = useState(0);
  const [askedPrompts, setAskedPrompts] = useState<string[]>([]);
  const [sessionAttempted, setSessionAttempted] = useState(0);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [quizError, setQuizError] = useState<string | null>(null);

  // Timer state
  const [timerSeconds, setTimerSeconds] = useState(0);

  // Update default topic when subject changes
  useEffect(() => {
    setSelectedTopic(subjectConfig.topics[0]);
    setUseCustomTopic(false);
    setCustomTopic('');
  }, [subjectConfig]);

  // Adaptive context computed from user progress & past subject performance
  const activeSubjectPerf = useMemo(
    () =>
      subjectPerformance.find(
        (s) => s.subject.toLowerCase() === selectedSubject.toLowerCase()
      ),
    [subjectPerformance, selectedSubject]
  );
  const activeCourseProgress = courseProgress[subjectConfig.relatedCourseId] ?? 0;
  const activeAccuracy = activeSubjectPerf?.accuracyPercent ?? 75;
  const activeWeakTopic = activeSubjectPerf?.revisionTopic ?? '';

  // Top summary KPIs
  const overallAccuracy = Math.round(
    subjectPerformance.reduce((sum, s) => sum + s.accuracyPercent, 0) /
      Math.max(1, subjectPerformance.length)
  );
  const totalAssessments = subjectPerformance.reduce(
    (sum, s) => sum + s.assessmentsCompleted,
    0
  );
  const needsReviewItems = useMemo(
    () =>
      [...subjectPerformance]
        .sort((a, b) => a.accuracyPercent - b.accuracyPercent),
    [subjectPerformance]
  );
  const flaggedCount = subjectPerformance.filter(
    (s) => s.status === 'Needs Review'
  ).length;

  // Timer tick when a round is active and unsubmitted
  useEffect(() => {
    if (questions.length === 0 || submitted || timerMode === 'off') {
      return;
    }
    const interval = window.setInterval(() => {
      setTimerSeconds((prev) => {
        if (timerMode === 'countdown') {
          return prev > 0 ? prev - 1 : 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [questions.length, submitted, timerMode]);

  const effectiveTopic =
    useCustomTopic && customTopic.trim() ? customTopic.trim() : selectedTopic;

  const loadRound = async (options: {
    targetRound: number;
    previousPrompts: string[];
    resetSessionTotals?: boolean;
  }) => {
    setQuizError(null);
    setIsGenerating(true);

    try {
      const batch = await generateQuizBatchApi({
        subject: selectedSubject,
        topic: effectiveTopic,
        difficulty,
        roundNumber: options.targetRound,
        userProgressPercent: activeCourseProgress,
        accuracyPercent: activeAccuracy,
        weakTopic: activeWeakTopic || undefined,
        previousQuestions: options.previousPrompts,
      });

      if (options.resetSessionTotals) {
        setSessionAttempted(0);
        setSessionCorrect(0);
      }

      setQuestions(batch);
      setSelectedAnswers({});
      setSubmitted(false);
      setRoundNumber(options.targetRound);
      setAskedPrompts([...options.previousPrompts, ...batch.map((q) => q.prompt)]);
      setTimerSeconds(timerMode === 'countdown' ? 180 : 0);
    } catch (err) {
      setQuizError(
        err instanceof Error
          ? err.message
          : 'Unable to generate a new 5-question quiz batch right now.'
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleStartFreshQuiz = () => {
    void loadRound({
      targetRound: 1,
      previousPrompts: [],
      resetSessionTotals: true,
    });
  };

  const handleNextFiveQuestions = () => {
    void loadRound({
      targetRound: roundNumber + 1,
      previousPrompts: askedPrompts,
      resetSessionTotals: false,
    });
  };

  const handleRestartQuiz = () => {
    void loadRound({
      targetRound: 1,
      previousPrompts: [],
      resetSessionTotals: true,
    });
  };

  const answeredCount = questions.filter(
    (q) => selectedAnswers[q.id] !== undefined
  ).length;

  const roundCorrectCount = questions.reduce(
    (acc, q) => acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  const handleSubmitAnswers = () => {
    if (questions.length !== 5 || answeredCount < 5 || submitted) return;
    setSubmitted(true);

    const nextAttempted = sessionAttempted + questions.length;
    const nextCorrect = sessionCorrect + roundCorrectCount;
    setSessionAttempted(nextAttempted);
    setSessionCorrect(nextCorrect);

    const scorePercent = Math.round((roundCorrectCount / questions.length) * 100);
    recordQuizAttempt({
      quizId: `ai-quiz-${Date.now()}`,
      quizTitle: `${effectiveTopic} · ${difficulty} (Round ${roundNumber})`,
      subject: selectedSubject,
      scorePercent,
      correctCount: roundCorrectCount,
      totalCount: questions.length,
    });
  };

  const sessionAccuracy =
    sessionAttempted > 0
      ? Math.round((sessionCorrect / sessionAttempted) * 100)
      : null;

  const scrollToQuestion = (index: number) => {
    const el = document.getElementById(`ai-quiz-question-${index}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <p className="text-xs font-semibold text-[#6D28D9]">
          Unlimited AI Quiz System · Adaptive 5-Question Rounds
        </p>
        <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0B1120]">
          Smart AI Quiz Generator &amp; Performance Analytics
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Practice unlimited non-repeating 5-question rounds tailored to your subject, topic, difficulty level, and live progress.
        </p>
      </div>

      {/* Top Performance Summary KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Overall Subject Accuracy</p>
          <p className="mt-2 font-display text-3xl font-bold text-[#0B1120] tabular-nums">
            {overallAccuracy}%
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Across {subjectPerformance.length} tracked subjects
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Completed Assessments</p>
          <p className="mt-2 font-display text-3xl font-bold text-[#0B1120] tabular-nums">
            {totalAssessments}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {quizAttempts.length} logged rounds in history
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Topics Flagged for Revision</p>
          <p className="mt-2 font-display text-3xl font-bold text-amber-700 tabular-nums">
            {flaggedCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">Accuracy below 70% threshold</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-[#0B1120] p-5 text-white">
          <p className="text-xs font-medium text-slate-300">Live Session Accuracy</p>
          <p className="mt-2 font-display text-3xl font-bold text-white tabular-nums">
            {sessionAccuracy !== null ? `${sessionAccuracy}%` : 'Ready'}
          </p>
          <p className="mt-1 text-xs text-[#C4B5FD] tabular-nums">
            {sessionAttempted > 0
              ? `${sessionCorrect} / ${sessionAttempted} correct · Round ${roundNumber}`
              : 'Generate Round 1 below'}
          </p>
        </div>
      </div>

      {/* Smart AI Quiz Generator + Active 5-Question Round */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div>
            <p className="text-xs font-semibold text-[#6D28D9]">
              Smart AI Quiz Generator · Batch of 5 Questions
            </p>
            <h3 className="mt-0.5 font-display text-xl font-bold text-[#0B1120]">
              Configure Your Assessment Round
            </h3>
            <p className="mt-1 text-xs text-slate-500 tabular-nums">
              Adaptive Input · Course Progress: {activeCourseProgress}% · Subject Accuracy:{' '}
              {activeAccuracy}%
              {activeWeakTopic ? ` · Revision Priority: ${activeWeakTopic}` : ''}
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl self-start lg:self-auto">
            {DIFFICULTIES.map((lvl) => {
              const active = difficulty === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setDifficulty(lvl)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#0B1120] text-white'
                      : 'text-slate-600 hover:text-[#0B1120]'
                  }`}
                >
                  {lvl}
                </button>
              );
            })}
          </div>
        </div>

        {/* Generator Selectors */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-4">
            <label
              htmlFor="quiz-subject-select"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Subject
            </label>
            <select
              id="quiz-subject-select"
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-[#0B1120] focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
            >
              {AI_QUIZ_SUBJECTS.map((item) => (
                <option key={item.subject} value={item.subject}>
                  {item.subject}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-4">
            <label
              htmlFor="quiz-topic-select"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Topic
            </label>
            <select
              id="quiz-topic-select"
              value={useCustomTopic ? '__custom__' : selectedTopic}
              onChange={(e) => {
                if (e.target.value === '__custom__') {
                  setUseCustomTopic(true);
                } else {
                  setUseCustomTopic(false);
                  setSelectedTopic(e.target.value);
                }
              }}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-[#0B1120] focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
            >
              {subjectConfig.topics.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
              <option value="__custom__">Custom Topic...</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="quiz-timer-select"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Timer (Optional)
            </label>
            <select
              id="quiz-timer-select"
              value={timerMode}
              onChange={(e) => setTimerMode(e.target.value as TimerMode)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-[#0B1120] focus:border-[#6D28D9] focus:outline-none"
            >
              <option value="off">Off</option>
              <option value="stopwatch">Stopwatch</option>
              <option value="countdown">3-Min Round</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <button
              type="button"
              disabled={isGenerating}
              onClick={handleStartFreshQuiz}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[42px] rounded-xl bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#4F46E5] px-4 py-2.5 text-xs font-semibold text-white hover:brightness-110 disabled:opacity-60 transition-all whitespace-nowrap cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Generate 5 Questions</span>
                </>
              )}
            </button>
          </div>
        </div>

        {useCustomTopic && (
          <div>
            <label
              htmlFor="quiz-custom-topic"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Enter Custom Topic for {selectedSubject}
            </label>
            <input
              id="quiz-custom-topic"
              type="text"
              value={customTopic}
              onChange={(e) => setCustomTopic(e.target.value)}
              placeholder={`e.g. Recursion & Backtracking, JLPT N4 Verb Te-form, Email Etiquette...`}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0B1120] focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
            />
          </div>
        )}

        {quizError && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900 flex items-start justify-between gap-3">
            <div className="flex items-start gap-2">
              <AlertCircle className="h-4 w-4 text-rose-600 mt-0.5 shrink-0" aria-hidden="true" />
              <span>{quizError}</span>
            </div>
            <button
              type="button"
              onClick={() =>
                void loadRound({
                  targetRound: Math.max(1, roundNumber || 1),
                  previousPrompts: roundNumber > 0 ? askedPrompts : [],
                  resetSessionTotals: roundNumber === 0,
                })
              }
              className="text-xs font-semibold text-rose-800 underline shrink-0 cursor-pointer"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Loading Skeleton */}
        {isGenerating && (
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8 text-center space-y-3">
            <Sparkles className="mx-auto h-7 w-7 text-[#6D28D9] animate-pulse" aria-hidden="true" />
            <p className="font-display text-base font-semibold text-[#0B1120]">
              Generating 5 unique {difficulty} questions on {effectiveTopic}...
            </p>
            <p className="text-xs text-slate-500">
              Checking {askedPrompts.length} previously asked questions in this session to ensure zero repeats.
            </p>
          </div>
        )}

        {/* Empty Initial State */}
        {!isGenerating && questions.length === 0 && !quizError && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-[#F8FAFC] p-8 text-center space-y-3">
            <p className="font-display text-lg font-semibold text-[#0B1120]">
              Ready for Unlimited 5-Question AI Quizzes
            </p>
            <p className="text-sm text-slate-600 max-w-xl mx-auto">
              Choose any of the 12 subjects above—including English, Communication Skills, C, Python, Java, AI/ML, Math, Science, Japanese, or German—and click <strong>Generate 5 Questions</strong> to start Round 1.
            </p>
          </div>
        )}

        {/* Active 5-Question Round */}
        {!isGenerating && questions.length > 0 && (
          <div className="space-y-6 pt-2">
            {/* Round Header & Progress Strip */}
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#5B21B6]">
                    Round {roundNumber} · {selectedSubject} · {effectiveTopic} · {difficulty}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600 tabular-nums">
                    Session Totals: {sessionAttempted} Attempted · {sessionCorrect} Correct ·{' '}
                    {sessionAccuracy !== null ? `${sessionAccuracy}% Accuracy` : 'Round in progress'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {timerMode !== 'off' && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#0B1120] tabular-nums">
                      <Clock className="h-3.5 w-3.5 text-[#6D28D9]" aria-hidden="true" />
                      {formatTimer(timerSeconds)}
                    </span>
                  )}

                  {/* Question 1-5 Quick Indicators */}
                  <div className="flex items-center gap-1.5">
                    {questions.map((q, idx) => {
                      const picked = selectedAnswers[q.id];
                      const isAnswered = picked !== undefined;
                      const isCorrect = submitted && picked === q.correctIndex;
                      const isWrong = submitted && picked !== q.correctIndex;

                      let btnStyle =
                        'border-slate-300 bg-white text-slate-700 hover:border-[#6D28D9]';
                      if (!submitted && isAnswered) {
                        btnStyle = 'border-[#6D28D9] bg-[#6D28D9] text-white';
                      } else if (isCorrect) {
                        btnStyle = 'border-emerald-600 bg-emerald-600 text-white';
                      } else if (isWrong) {
                        btnStyle = 'border-rose-600 bg-rose-600 text-white';
                      }

                      return (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => scrollToQuestion(idx)}
                          aria-label={`Jump to question ${idx + 1}`}
                          className={`h-8 w-8 rounded-lg border text-xs font-mono font-semibold tabular-nums transition-colors cursor-pointer ${btnStyle}`}
                        >
                          {idx + 1}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums">
                  <span>Round Progress</span>
                  <span className="font-mono font-semibold text-[#0B1120]">
                    {answeredCount} / {questions.length} answered
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#5B21B6] to-[#4F46E5] transition-all duration-300"
                    style={{
                      width: `${Math.round((answeredCount / Math.max(1, questions.length)) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Post-Submission Round Score Banner */}
            {submitted && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white shrink-0">
                    <Trophy className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-lg font-bold text-emerald-950 tabular-nums">
                      Round {roundNumber} Score: {roundCorrectCount} / 5 (
                      {Math.round((roundCorrectCount / 5) * 100)}%)
                    </p>
                    <p className="text-xs sm:text-sm text-emerald-900">
                      {roundCorrectCount >= 4
                        ? 'Excellent mastery! Load the next 5 questions to keep building momentum.'
                        : 'Review each highlighted answer and explanation below, then try the next 5 questions.'}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={handleNextFiveQuestions}
                    className="inline-flex items-center gap-2 min-h-[42px] rounded-xl bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#4F46E5] px-4 py-2 text-xs font-semibold text-white hover:brightness-110 transition-all cursor-pointer"
                  >
                    <span>Next 5 Questions</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleRestartQuiz}
                    className="inline-flex items-center gap-1.5 min-h-[42px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0B1120] hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Restart Quiz</span>
                  </button>
                </div>
              </div>
            )}

            {/* 5 Question Cards */}
            <div className="space-y-5">
              {questions.map((question, qIndex) => {
                const picked = selectedAnswers[question.id];
                const isQuestionCorrect = submitted && picked === question.correctIndex;

                return (
                  <div
                    key={question.id}
                    id={`ai-quiz-question-${qIndex}`}
                    className="rounded-xl border border-slate-200 bg-white p-5 space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <p className="font-display text-sm sm:text-base font-semibold text-[#0B1120]">
                        <span className="font-mono text-[#6D28D9] mr-2">
                          0{qIndex + 1}.
                        </span>
                        {question.prompt}
                      </p>
                      {question.subtopic && (
                        <span className="text-xs font-medium text-slate-500 shrink-0">
                          {question.subtopic}
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {question.options.map((opt, optIdx) => {
                        const isSelected = picked === optIdx;
                        const isCorrect = optIdx === question.correctIndex;

                        let style =
                          'border-slate-200 bg-white text-[#0B1120] hover:border-[#6D28D9]/50';
                        if (!submitted && isSelected) {
                          style =
                            'border-[#6D28D9] bg-[#6D28D9]/[0.06] text-[#4C1D95]';
                        } else if (submitted && isCorrect) {
                          style =
                            'border-emerald-600 bg-emerald-50 text-emerald-950';
                        } else if (submitted && isSelected && !isCorrect) {
                          style = 'border-rose-500 bg-rose-50 text-rose-950';
                        }

                        return (
                          <button
                            key={`${question.id}-opt-${optIdx}`}
                            type="button"
                            disabled={submitted}
                            onClick={() =>
                              setSelectedAnswers((prev) => ({
                                ...prev,
                                [question.id]: optIdx,
                              }))
                            }
                            className={`text-left min-h-[44px] rounded-xl border px-4 py-3 text-sm font-medium transition-colors cursor-pointer disabled:cursor-default flex items-start justify-between gap-3 ${style}`}
                          >
                            <span>
                              <span className="font-mono text-xs font-semibold mr-2 opacity-75">
                                {String.fromCharCode(65 + optIdx)}.
                              </span>
                              {opt}
                            </span>

                            {submitted && isCorrect && (
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                                <span>Correct Answer</span>
                              </span>
                            )}
                            {submitted && isSelected && !isCorrect && (
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 shrink-0">
                                <XCircle className="h-4 w-4" aria-hidden="true" />
                                <span>Your Choice · Incorrect</span>
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {submitted && (
                      <div
                        className={`rounded-xl border p-3.5 text-xs sm:text-sm ${
                          isQuestionCorrect
                            ? 'border-emerald-200 bg-emerald-50/50 text-slate-800'
                            : 'border-slate-200 bg-[#F8FAFC] text-slate-800'
                        }`}
                      >
                        <p className="font-semibold text-[#0B1120]">
                          Correct Answer: {String.fromCharCode(65 + question.correctIndex)}.{' '}
                          {question.options[question.correctIndex]}
                        </p>
                        <p className="mt-1 text-slate-700">
                          <span className="font-semibold text-[#0B1120]">Why: </span>
                          {question.explanation}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Bottom Submit / Next 5 / Restart Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={handleRestartQuiz}
                className="inline-flex items-center gap-2 min-h-[44px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#0B1120] hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Restart Quiz</span>
              </button>

              {!submitted ? (
                <button
                  type="button"
                  disabled={answeredCount < questions.length}
                  onClick={handleSubmitAnswers}
                  className="min-h-[44px] rounded-xl bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#4F46E5] px-6 py-2.5 text-sm font-semibold text-white disabled:opacity-50 hover:brightness-110 transition-all cursor-pointer"
                >
                  {answeredCount < questions.length
                    ? `Submit Answers (${questions.length - answeredCount} remaining)`
                    : 'Submit Answers'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNextFiveQuestions}
                  className="inline-flex items-center gap-2 min-h-[44px] rounded-xl bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#4F46E5] px-6 py-2.5 text-sm font-semibold text-white hover:brightness-110 transition-all cursor-pointer"
                >
                  <span>Next 5 Questions</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Subject-Wise Results & Recommended Revision Priorities */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="font-display text-lg font-semibold text-[#0B1120]">
            Subject-Wise Quiz Results
          </h3>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                  <th className="py-3 pr-4">Subject</th>
                  <th className="py-3 pr-4 text-right">Quizzes</th>
                  <th className="py-3 pr-4 text-right">Accuracy</th>
                  <th className="py-3">Standing</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {subjectPerformance.map((row) => (
                  <tr key={row.subject} className="hover:bg-slate-50/70">
                    <td className="py-3.5 pr-4 font-semibold text-[#0B1120]">
                      {row.subject}
                    </td>
                    <td className="py-3.5 pr-4 text-right font-mono text-slate-600 tabular-nums">
                      {row.assessmentsCompleted}
                    </td>
                    <td className="py-3.5 pr-4 text-right font-mono font-semibold text-[#5B21B6] tabular-nums">
                      {row.accuracyPercent}%
                    </td>
                    <td className="py-3.5">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                          row.status === 'Strong'
                            ? 'text-emerald-700'
                            : row.status === 'Steady'
                              ? 'text-[#0F172A]'
                              : 'text-amber-700'
                        }`}
                      >
                        {row.status === 'Needs Review' ? (
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <h3 className="font-display text-lg font-semibold text-[#0B1120]">
            Recommended Revision Topics
          </h3>
          <p className="text-xs text-slate-500">
            Prioritized lowest accuracy first so targeted review lifts your overall score.
          </p>

          <div className="space-y-3">
            {needsReviewItems.slice(0, 4).map((item) => (
              <div
                key={item.subject}
                className="rounded-xl border border-slate-200 p-4 flex items-start justify-between gap-3"
              >
                <div>
                  <p className="text-xs font-semibold text-[#5B21B6] tabular-nums">
                    {item.subject} · {item.accuracyPercent}%
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#0B1120]">
                    {item.revisionTopic}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startOrOpenCourseRoadmap(item.recommendedCourseId)}
                  className="text-xs font-semibold text-[#0B1120] hover:text-[#6D28D9] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Review →
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Previous Quiz History */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <History className="h-4 w-4 text-[#6D28D9]" aria-hidden="true" />
            <h3 className="font-display text-lg font-semibold text-[#0B1120]">
              Previous Quiz History
            </h3>
          </div>
          <span className="text-xs font-mono text-slate-500 tabular-nums">
            {quizAttempts.length} recorded attempts
          </span>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                <th className="py-3 pr-4">Quiz / Topic</th>
                <th className="py-3 pr-4">Subject</th>
                <th className="py-3 pr-4 text-right">Score</th>
                <th className="py-3 pr-4 text-right">Accuracy</th>
                <th className="py-3 text-right">Completed</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {quizAttempts.slice(0, 12).map((att) => (
                <tr key={att.id} className="hover:bg-slate-50/70">
                  <td className="py-3 pr-4 font-medium text-[#0B1120]">
                    {att.quizTitle}
                  </td>
                  <td className="py-3 pr-4 text-slate-600">{att.subject}</td>
                  <td className="py-3 pr-4 text-right font-mono text-slate-700 tabular-nums">
                    {att.correctCount}/{att.totalCount}
                  </td>
                  <td className="py-3 pr-4 text-right font-mono font-semibold text-[#5B21B6] tabular-nums">
                    {att.scorePercent}%
                  </td>
                  <td className="py-3 text-right text-xs text-slate-500 whitespace-nowrap">
                    {att.completedAtLabel}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
