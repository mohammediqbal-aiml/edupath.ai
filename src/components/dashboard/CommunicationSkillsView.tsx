import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpenCheck,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Mic,
  MicOff,
  Sparkles,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { useEduPath } from '../../context/EduPathContext';
import { COMMUNICATION_MODULES } from '../../data/communicationData';
import {
  evaluateCommunicationApi,
  explainCommunicationApi,
} from '../../services/aiLessonService';
import {
  CommunicationEvaluationResult,
  LearningLevel,
  TutorLanguage,
} from '../../types/eduPath';

const LEVELS: LearningLevel[] = ['Beginner', 'Intermediate', 'Advanced'];
const COACH_LANGUAGES: TutorLanguage[] = ['English', 'Tamil', 'Tanglish', 'Bilingual'];

type CategoryFilter =
  | 'All Topics'
  | 'Speaking & Fluency'
  | 'Career & Public Speaking'
  | 'Language Foundations'
  | 'Writing & Clarity';

const CATEGORIES: CategoryFilter[] = [
  'All Topics',
  'Speaking & Fluency',
  'Career & Public Speaking',
  'Language Foundations',
  'Writing & Clarity',
];

interface BrowserSpeechRecognition {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function CommunicationSkillsView() {
  const { completedCommModules, toggleCommModuleComplete } = useEduPath();

  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All Topics');
  const [selectedModuleId, setSelectedModuleId] = useState<string>(
    COMMUNICATION_MODULES[0].id
  );
  const [selectedLevel, setSelectedLevel] = useState<LearningLevel>('Beginner');
  const [coachLanguage, setCoachLanguage] = useState<TutorLanguage>('English');

  // Audio playback & Listening drill states
  const [speakingTextKey, setSpeakingTextKey] = useState<string | null>(null);
  const [showListeningScript, setShowListeningScript] = useState(false);

  // Quick check state per module+level
  const [quickPick, setQuickPick] = useState<number | null>(null);
  const [quickSubmitted, setQuickSubmitted] = useState(false);

  // Practice Lab & AI Coach states
  const [practiceResponse, setPracticeResponse] = useState('');
  const [evaluating, setEvaluating] = useState(false);
  const [evalError, setEvalError] = useState<string | null>(null);
  const [evaluation, setEvaluation] = useState<CommunicationEvaluationResult | null>(null);

  // AI Explain states
  const [customQuestion, setCustomQuestion] = useState('');
  const [explaining, setExplaining] = useState(false);
  const [explainError, setExplainError] = useState<string | null>(null);
  const [aiExplanation, setAiExplanation] = useState<{
    explanation: string;
    extraExamples: string[];
    practiceTip: string;
  } | null>(null);

  // Voice dictation (Web Speech API SpeechRecognition)
  const [isListeningVoice, setIsListeningVoice] = useState(false);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);

  const speechSynthesisSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;
  const speechRecognitionSupported =
    typeof window !== 'undefined' &&
    Boolean(
      (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown })
        .SpeechRecognition ||
        (window as unknown as { webkitSpeechRecognition?: unknown }).webkitSpeechRecognition
    );

  const filteredModules = useMemo(() => {
    if (selectedCategory === 'All Topics') return COMMUNICATION_MODULES;
    return COMMUNICATION_MODULES.filter((m) => m.category === selectedCategory);
  }, [selectedCategory]);

  const activeModule = useMemo(
    () =>
      COMMUNICATION_MODULES.find((m) => m.id === selectedModuleId) ??
      COMMUNICATION_MODULES[0],
    [selectedModuleId]
  );

  const activePlan = activeModule.levels[selectedLevel];
  const currentCompletionKey = `${activeModule.id}:${selectedLevel}`;
  const isCurrentLevelCompleted = Boolean(completedCommModules[currentCompletionKey]);

  const totalLevelSlots = COMMUNICATION_MODULES.length * LEVELS.length;
  const completedSlotsCount = useMemo(
    () => Object.values(completedCommModules).filter(Boolean).length,
    [completedCommModules]
  );
  const masteryPercent = Math.round(
    (completedSlotsCount / Math.max(1, totalLevelSlots)) * 100
  );
  const topicsWithAnyCompletion = useMemo(
    () =>
      COMMUNICATION_MODULES.filter((m) =>
        LEVELS.some((lvl) => Boolean(completedCommModules[`${m.id}:${lvl}`]))
      ).length,
    [completedCommModules]
  );

  useEffect(() => {
    setQuickPick(null);
    setQuickSubmitted(false);
    setEvaluation(null);
    setEvalError(null);
    setAiExplanation(null);
    setExplainError(null);
    setShowListeningScript(false);
    if (speechSynthesisSupported) {
      window.speechSynthesis.cancel();
      setSpeakingTextKey(null);
    }
  }, [selectedModuleId, selectedLevel, speechSynthesisSupported]);

  useEffect(() => {
    return () => {
      if (speechSynthesisSupported) {
        window.speechSynthesis.cancel();
      }
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [speechSynthesisSupported]);

  const handleToggleSpeak = (text: string, key: string) => {
    if (!speechSynthesisSupported) return;
    if (speakingTextKey === key) {
      window.speechSynthesis.cancel();
      setSpeakingTextKey(null);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = selectedLevel === 'Beginner' ? 0.92 : 1.0;
    utterance.onend = () => setSpeakingTextKey(null);
    utterance.onerror = () => setSpeakingTextKey(null);
    setSpeakingTextKey(key);
    window.speechSynthesis.speak(utterance);
  };

  const handleToggleDictation = () => {
    if (!speechRecognitionSupported) return;
    if (isListeningVoice && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListeningVoice(false);
      return;
    }

    const SpeechCtor =
      (
        window as unknown as {
          SpeechRecognition?: new () => BrowserSpeechRecognition;
          webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
        }
      ).SpeechRecognition ||
      (
        window as unknown as {
          webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
        }
      ).webkitSpeechRecognition;

    if (!SpeechCtor) return;

    const recognition = new SpeechCtor();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.continuous = false;
    recognition.onresult = (event) => {
      const parts: string[] = [];
      for (let i = 0; i < event.results.length; i++) {
        const transcript = event.results[i]?.[0]?.transcript;
        if (transcript) parts.push(transcript);
      }
      const spoken = parts.join(' ').trim();
      if (spoken) {
        setPracticeResponse((prev) => (prev ? `${prev.trim()} ${spoken}` : spoken));
      }
    };
    recognition.onerror = () => setIsListeningVoice(false);
    recognition.onend = () => setIsListeningVoice(false);
    recognitionRef.current = recognition;
    setIsListeningVoice(true);
    recognition.start();
  };

  const handleEvaluatePractice = async () => {
    setEvalError(null);
    if (practiceResponse.trim().length < 10) {
      setEvalError(
        'Write or speak at least a short sentence (10+ characters) so the AI Coach can review your clarity, grammar, and tone.'
      );
      return;
    }

    setEvaluating(true);
    try {
      const result = await evaluateCommunicationApi({
        topicTitle: activeModule.title,
        level: selectedLevel,
        objective: activePlan.objective,
        exercisePrompt: activePlan.exercisePrompt,
        userResponse: practiceResponse,
        languagePreference: coachLanguage,
      });
      setEvaluation(result);
    } catch (err) {
      setEvalError(
        err instanceof Error ? err.message : 'Could not evaluate your practice response.'
      );
    } finally {
      setEvaluating(false);
    }
  };

  const handleGetAiExplanation = async () => {
    setExplainError(null);
    setExplaining(true);
    try {
      const result = await explainCommunicationApi({
        topicTitle: activeModule.title,
        level: selectedLevel,
        objective: activePlan.objective,
        exercisePrompt: activePlan.exercisePrompt,
        customQuestion: customQuestion.trim() || undefined,
        languagePreference: coachLanguage,
      });
      setAiExplanation(result);
    } catch (err) {
      setExplainError(
        err instanceof Error ? err.message : 'Unable to fetch AI explanation right now.'
      );
    } finally {
      setExplaining(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner + Mastery Progress */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div>
            <p className="text-xs font-semibold text-[#6D28D9]">
              13 Communication Tracks · Beginner, Intermediate &amp; Advanced
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0B1120]">
              Advanced Communication Skills Lab
            </h2>
            <p className="mt-1 text-sm text-slate-600 max-w-2xl">
              Master spoken fluency, daily conversations, interviews, group discussions, public speaking, vocabulary, grammar, pronunciation, and professional writing with AI coaching.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 sm:gap-6 shrink-0 border-t lg:border-t-0 lg:border-l border-slate-200 pt-4 lg:pt-0 lg:pl-6">
            <div>
              <p className="text-xs text-slate-500">Mastery</p>
              <p className="mt-0.5 font-display text-2xl font-bold text-[#0B1120] tabular-nums">
                {masteryPercent}%
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Level Tracks</p>
              <p className="mt-0.5 font-display text-2xl font-bold text-[#5B21B6] tabular-nums">
                {completedSlotsCount}/{totalLevelSlots}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Topics Started</p>
              <p className="mt-0.5 font-display text-2xl font-bold text-[#0B1120] tabular-nums">
                {topicsWithAnyCompletion}/{COMMUNICATION_MODULES.length}
              </p>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs + Level & Language Controls */}
        <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl w-fit">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-white text-[#0B1120] shadow-xs'
                      : 'text-slate-600 hover:text-[#0B1120]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
              {LEVELS.map((lvl) => {
                const active = selectedLevel === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setSelectedLevel(lvl)}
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

            <select
              value={coachLanguage}
              onChange={(e) => setCoachLanguage(e.target.value as TutorLanguage)}
              aria-label="AI Coach language preference"
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#0B1120] focus:border-[#6D28D9] focus:outline-none"
            >
              {COACH_LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  Coach Language: {lang}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Topic Selector List */}
        <aside className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
          <div className="px-2 py-1 flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Communication Modules</span>
            <span className="font-mono tabular-nums">{filteredModules.length} shown</span>
          </div>

          <div className="space-y-1.5 max-h-[620px] overflow-y-auto pr-1">
            {filteredModules.map((mod) => {
              const active = mod.id === activeModule.id;
              const levelCompletedCount = LEVELS.filter(
                (lvl) => completedCommModules[`${mod.id}:${lvl}`]
              ).length;
              const currentLvlDone = Boolean(
                completedCommModules[`${mod.id}:${selectedLevel}`]
              );

              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setSelectedModuleId(mod.id)}
                  className={`w-full text-left rounded-xl border p-3.5 transition-all cursor-pointer ${
                    active
                      ? 'border-[#6D28D9] bg-[#6D28D9]/[0.05]'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-[#5B21B6]">
                        {mod.category}
                      </p>
                      <p className="mt-0.5 font-display text-sm font-semibold text-[#0B1120]">
                        {mod.title}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="font-mono text-xs text-slate-500 tabular-nums">
                        {levelCompletedCount}/3
                      </span>
                      {currentLvlDone && (
                        <CheckCircle2
                          className="h-4 w-4 text-emerald-600"
                          aria-label="Completed at selected level"
                        />
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Active Module Workspace */}
        <div className="lg:col-span-8 space-y-6">
          {/* Objective & Key Rules Card */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-100">
              <div>
                <p className="text-xs font-semibold text-[#6D28D9]">
                  {activeModule.category} · {selectedLevel} Level
                </p>
                <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0B1120]">
                  {activeModule.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">{activeModule.summary}</p>
              </div>

              <button
                type="button"
                onClick={() => toggleCommModuleComplete(activeModule.id, selectedLevel)}
                className={`inline-flex items-center justify-center gap-2 min-h-[42px] rounded-xl px-4 py-2 text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  isCurrentLevelCompleted
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-[#0B1120] text-white hover:bg-[#5B21B6]'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>
                  {isCurrentLevelCompleted ? 'Completed' : 'Mark Level Complete'}
                </span>
              </button>
            </div>

            <div className="mt-5 space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Learning Objective
                </p>
                <p className="mt-1 text-sm sm:text-base font-medium text-[#0B1120]">
                  {activePlan.objective}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Core Guidelines &amp; Techniques
                </p>
                <ul className="mt-2 space-y-2">
                  {activePlan.keyRules.map((rule, idx) => (
                    <li
                      key={rule}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <span className="font-mono text-xs font-semibold text-[#5B21B6] mt-0.5 shrink-0">
                        0{idx + 1}.
                      </span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Practical Examples with Audio Listen */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Practical Model Examples
                </p>
                <div className="mt-2.5 grid grid-cols-1 gap-3">
                  {activePlan.examples.map((ex, idx) => {
                    const exKey = `ex-${idx}`;
                    const isPlaying = speakingTextKey === exKey;
                    return (
                      <div
                        key={ex.label}
                        className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-xs font-semibold text-[#5B21B6]">
                            {ex.label}
                          </span>
                          {speechSynthesisSupported && (
                            <button
                              type="button"
                              onClick={() => handleToggleSpeak(ex.sample, exKey)}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1120] hover:text-[#6D28D9] cursor-pointer"
                            >
                              {isPlaying ? (
                                <>
                                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Stop</span>
                                </>
                              ) : (
                                <>
                                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Listen</span>
                                </>
                              )}
                            </button>
                          )}
                        </div>
                        <p className="mt-1.5 text-sm font-medium text-[#0B1120] leading-relaxed">
                          “{ex.sample}”
                        </p>
                        <p className="mt-1.5 text-xs text-slate-600">{ex.note}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Listening & Shadowing Drill */}
              <div className="rounded-xl border border-[#6D28D9]/25 bg-gradient-to-br from-[#0B1120] to-[#1E1B4B] p-5 text-white">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#C4B5FD]">
                      Listening &amp; Shadowing Drill
                    </p>
                    <p className="mt-0.5 text-sm text-slate-200">
                      Listen once without looking, then repeat aloud matching the rhythm and pauses.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {speechSynthesisSupported && (
                      <button
                        type="button"
                        onClick={() =>
                          handleToggleSpeak(activePlan.listenPhrase, 'listen-drill')
                        }
                        className="inline-flex items-center gap-2 min-h-[38px] rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0B1120] hover:bg-slate-100 cursor-pointer"
                      >
                        {speakingTextKey === 'listen-drill' ? (
                          <>
                            <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Stop Audio</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Play Audio</span>
                          </>
                        )}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setShowListeningScript((s) => !s)}
                      className="inline-flex items-center gap-1.5 min-h-[38px] rounded-lg border border-white/20 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/10 cursor-pointer"
                    >
                      {showListeningScript ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Hide Script</span>
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Show Script</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
                {(showListeningScript || !speechSynthesisSupported) && (
                  <p className="mt-3 pt-3 border-t border-white/15 text-sm text-slate-100 leading-relaxed">
                    “{activePlan.listenPhrase}”
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Quick Understanding Check */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[#6D28D9]">
                Quick Understanding Check
              </p>
              <span className="text-xs text-slate-500">{selectedLevel} Level</span>
            </div>
            <p className="mt-2 font-display text-base font-semibold text-[#0B1120]">
              {activePlan.quickCheck.question}
            </p>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {activePlan.quickCheck.options.map((opt, idx) => {
                const isSelected = quickPick === idx;
                const isCorrect = idx === activePlan.quickCheck.correctIndex;

                let cls =
                  'border-slate-200 bg-white text-[#0B1120] hover:border-[#6D28D9]/50';
                if (!quickSubmitted && isSelected) {
                  cls = 'border-[#6D28D9] bg-[#6D28D9]/[0.06] text-[#4C1D95]';
                } else if (quickSubmitted && isCorrect) {
                  cls = 'border-emerald-600 bg-emerald-50 text-emerald-950';
                } else if (quickSubmitted && isSelected && !isCorrect) {
                  cls = 'border-rose-500 bg-rose-50 text-rose-950';
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={quickSubmitted}
                    onClick={() => setQuickPick(idx)}
                    className={`text-left rounded-xl border px-4 py-3 text-sm font-medium transition-colors cursor-pointer disabled:cursor-default flex items-start justify-between gap-2 ${cls}`}
                  >
                    <span>{opt}</span>
                    {quickSubmitted && isCorrect && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        Correct
                      </span>
                    )}
                    {quickSubmitted && isSelected && !isCorrect && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 shrink-0">
                        <XCircle className="h-4 w-4" aria-hidden="true" />
                        Incorrect
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              {quickSubmitted ? (
                <p className="text-xs sm:text-sm text-slate-700">
                  <span className="font-semibold text-[#0B1120]">Explanation: </span>
                  {activePlan.quickCheck.explanation}
                </p>
              ) : (
                <span className="text-xs text-slate-500">
                  Select an option to check your understanding.
                </span>
              )}

              <button
                type="button"
                disabled={!quickSubmitted && quickPick === null}
                onClick={() => {
                  if (quickSubmitted) {
                    setQuickPick(null);
                    setQuickSubmitted(false);
                  } else {
                    setQuickSubmitted(true);
                  }
                }}
                className="min-h-[40px] rounded-xl bg-[#0B1120] px-4 py-2 text-xs font-semibold text-white disabled:opacity-45 hover:bg-[#5B21B6] transition-colors cursor-pointer shrink-0"
              >
                {quickSubmitted ? 'Try Again' : 'Check Answer'}
              </button>
            </div>
          </section>

          {/* Speaking / Writing Practice Lab + AI Evaluation */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-[#6D28D9]">
                  Hands-On Practice Exercise · AI Coach Feedback
                </p>
                <h4 className="mt-0.5 font-display text-lg font-bold text-[#0B1120]">
                  Practice &amp; Get Personalized AI Coaching
                </h4>
              </div>

              {speechRecognitionSupported && (
                <button
                  type="button"
                  onClick={handleToggleDictation}
                  className={`inline-flex items-center gap-2 min-h-[38px] rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
                    isListeningVoice
                      ? 'border-rose-500 bg-rose-50 text-rose-700'
                      : 'border-slate-300 bg-white text-[#0B1120] hover:border-[#6D28D9]'
                  }`}
                >
                  {isListeningVoice ? (
                    <>
                      <MicOff className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Stop Voice Input</span>
                    </>
                  ) : (
                    <>
                      <Mic className="h-3.5 w-3.5 text-[#6D28D9]" aria-hidden="true" />
                      <span>Dictate Response</span>
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-sm text-[#0B1120]">
              <span className="font-semibold text-[#5B21B6]">Task: </span>
              {activePlan.exercisePrompt}
            </div>

            <textarea
              rows={4}
              value={practiceResponse}
              onChange={(e) => setPracticeResponse(e.target.value)}
              placeholder="Write your spoken script, interview answer, or email draft here (or click Dictate Response if supported)..."
              aria-label="Communication practice input"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0B1120] placeholder:text-slate-400 focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
            />

            {evalError && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs sm:text-sm text-rose-900 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 text-rose-600 mt-0.5 shrink-0" aria-hidden="true" />
                <span>{evalError}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-slate-500">
                Feedback language: <strong className="text-[#0B1120]">{coachLanguage}</strong>
              </span>
              <button
                type="button"
                disabled={evaluating}
                onClick={handleEvaluatePractice}
                className="inline-flex items-center gap-2 min-h-[44px] rounded-xl bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110 disabled:opacity-60 transition-all cursor-pointer"
              >
                {evaluating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Analyzing Response...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>Evaluate My Response (AI Coach)</span>
                  </>
                )}
              </button>
            </div>

            {evaluation && (
              <div className="mt-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
                  <p className="font-display text-base font-bold text-[#0B1120]">
                    AI Coach Evaluation
                  </p>
                  <span className="text-xs font-semibold text-emerald-700">
                    {evaluation.scoreLabel}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-semibold text-emerald-700">Strengths</p>
                    <ul className="mt-1.5 space-y-1.5 text-xs sm:text-sm text-slate-700">
                      {evaluation.strengths.map((s) => (
                        <li key={s} className="flex items-start gap-2">
                          <CheckCircle2
                            className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#5B21B6]">
                      How to Improve
                    </p>
                    <ul className="mt-1.5 space-y-1.5 text-xs sm:text-sm text-slate-700">
                      {evaluation.improvements.map((imp) => (
                        <li key={imp} className="flex items-start gap-2">
                          <BookOpenCheck
                            className="h-4 w-4 text-[#6D28D9] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{imp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#5B21B6]">
                      Polished Model Version
                    </p>
                    {speechSynthesisSupported && (
                      <button
                        type="button"
                        onClick={() =>
                          handleToggleSpeak(evaluation.polishedExample, 'polished-eval')
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1120] hover:text-[#6D28D9] cursor-pointer"
                      >
                        {speakingTextKey === 'polished-eval' ? (
                          <>
                            <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Stop</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Listen to Polished Version</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm text-[#0B1120] leading-relaxed">
                    {evaluation.polishedExample}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                    <p className="text-xs font-semibold text-slate-500">
                      Delivery &amp; Tone Tip
                    </p>
                    <p className="mt-1 text-slate-700">{evaluation.pronunciationOrToneTip}</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                    <p className="text-xs font-semibold text-slate-500">
                      Next Challenge
                    </p>
                    <p className="mt-1 text-slate-700">{evaluation.followUpChallenge}</p>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* AI-Powered Topic Explanation */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <div>
              <p className="text-xs font-semibold text-[#6D28D9]">
                AI-Powered Concept Breakdown
              </p>
              <h4 className="mt-0.5 font-display text-lg font-bold text-[#0B1120]">
                Ask AI Coach for Deeper Examples or Simple Explanation
              </h4>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={customQuestion}
                onChange={(e) => setCustomQuestion(e.target.value)}
                placeholder={`Optional: Ask anything about "${activeModule.title}" (or leave blank for a full guide)...`}
                aria-label="Ask communication AI coach"
                className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0B1120] placeholder:text-slate-400 focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
              />
              <button
                type="button"
                disabled={explaining}
                onClick={handleGetAiExplanation}
                className="inline-flex items-center justify-center gap-2 min-h-[42px] rounded-xl bg-[#0B1120] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#5B21B6] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {explaining ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Generating...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>Explain with AI</span>
                  </>
                )}
              </button>
            </div>

            {explainError && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs sm:text-sm text-rose-900 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 text-rose-600 mt-0.5 shrink-0" aria-hidden="true" />
                <span>{explainError}</span>
              </div>
            )}

            {aiExplanation && (
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 space-y-4">
                <p className="text-sm text-[#0B1120] leading-relaxed whitespace-pre-line">
                  {aiExplanation.explanation}
                </p>

                {aiExplanation.extraExamples.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-[#5B21B6]">
                      Additional Real-World Examples
                    </p>
                    <ul className="mt-1.5 space-y-1.5 text-xs sm:text-sm text-slate-700">
                      {aiExplanation.extraExamples.map((ex) => (
                        <li key={ex} className="rounded-lg bg-white border border-slate-200 px-3.5 py-2.5">
                          {ex}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="text-xs sm:text-sm text-slate-700 bg-white border border-slate-200 rounded-lg px-3.5 py-2.5">
                  <span className="font-semibold text-[#0B1120]">Daily Practice Tip: </span>
                  {aiExplanation.practiceTip}
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
