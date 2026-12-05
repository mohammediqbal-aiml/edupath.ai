import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import {
  CAREER_BLUEPRINTS,
  DAILY_STUDY_TIME_OPTIONS,
  LANGUAGE_OPTIONS,
  ONBOARDING_LANGUAGE_KNOWN_OPTIONS,
  ONBOARDING_SKILL_OPTIONS,
  ONBOARDING_SUBJECT_OPTIONS,
} from '../data/dashboardData';
import { useEduPath } from '../context/EduPathContext';
import { CareerGoalId, LearningLevel, OnboardingAnswers } from '../types/eduPath';
import { BrandLogo } from '../components/BrandLogo';

interface OnboardingPageProps {
  isEditingExisting?: boolean;
  onFinishEdit?: () => void;
}

const TOTAL_STEPS = 7;

export function OnboardingPage({ isEditingExisting = false, onFinishEdit }: OnboardingPageProps) {
  const { student, onboarding, saveOnboarding, navigate } = useEduPath();
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState<OnboardingAnswers>(onboarding);
  const [stepError, setStepError] = useState<string | null>(null);

  const toggleMulti = (
    field: 'subjectsToLearn' | 'knownLanguages' | 'skillsToDevelop',
    value: string
  ) => {
    setStepError(null);
    setDraft((prev) => {
      const current = prev[field];
      if (field === 'knownLanguages' && value === 'None yet (Complete Beginner)') {
        return { ...prev, knownLanguages: [value] };
      }
      const filtered =
        field === 'knownLanguages'
          ? current.filter((item) => item !== 'None yet (Complete Beginner)')
          : current;

      const exists = filtered.includes(value);
      const next = exists ? filtered.filter((item) => item !== value) : [...filtered, value];
      return { ...prev, [field]: next };
    });
  };

  const handleNext = () => {
    setStepError(null);
    if (step === 1 && draft.subjectsToLearn.length === 0) {
      setStepError('Select at least one subject to personalize your roadmap.');
      return;
    }
    if (step === 3 && draft.knownLanguages.length === 0) {
      setStepError('Select at least one option (or "None yet").');
      return;
    }
    if (step === 4 && draft.skillsToDevelop.length === 0) {
      setStepError('Select at least one skill you want to develop.');
      return;
    }

    if (step < TOTAL_STEPS) {
      setStep((s) => s + 1);
    } else {
      saveOnboarding(draft, !isEditingExisting);
      if (isEditingExisting && onFinishEdit) {
        onFinishEdit();
      }
    }
  };

  const progressPercent = Math.round((step / TOTAL_STEPS) * 100);

  return (
    <div className={isEditingExisting ? '' : 'min-h-screen bg-[#F8FAFC] flex flex-col'}>
      {!isEditingExisting && (
        <header className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <BrandLogo size={32} />
            <span className="font-display text-lg font-bold tracking-tight text-[#0B1120]">
              EDUPATH <span className="text-[#6D28D9]">AI</span>
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#0B1120] cursor-pointer"
          >
            Skip to Dashboard
          </button>
        </header>
      )}

      <main className={isEditingExisting ? '' : 'flex-1 mx-auto w-full max-w-3xl px-4 sm:px-6 py-10 sm:py-14'}>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-9 shadow-sm">
          {/* Progress Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#6D28D9]">
                {isEditingExisting ? 'Update Learning Preferences' : 'Student Onboarding'}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                {student ? `Personalizing for ${student.fullName}` : 'Personalizing your learning workspace'}
              </p>
            </div>
            <span className="font-mono text-xs font-semibold text-[#0B1120] tabular-nums">
              Question {step} of {TOTAL_STEPS}
            </span>
          </div>

          <div className="mt-4 h-2 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#4F46E5] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Step 1: Subjects */}
          {step === 1 && (
            <div className="mt-8">
              <h2 className="font-display text-2xl font-bold text-[#0B1120]">
                1. What subjects do you want to learn?
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Select all subjects you want included in your courses and study recommendations.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ONBOARDING_SUBJECT_OPTIONS.map((subject) => {
                  const active = draft.subjectsToLearn.includes(subject);
                  return (
                    <button
                      key={subject}
                      type="button"
                      onClick={() => toggleMulti('subjectsToLearn', subject)}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-sm font-medium transition-all cursor-pointer ${
                        active
                          ? 'border-[#6D28D9] bg-[#6D28D9]/[0.06] text-[#4C1D95]'
                          : 'border-slate-200 bg-white text-[#0B1120] hover:border-slate-300'
                      }`}
                    >
                      <span>{subject}</span>
                      {active && <Check className="h-4 w-4 text-[#6D28D9]" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 2: Current Knowledge Level */}
          {step === 2 && (
            <div className="mt-8">
              <h2 className="font-display text-2xl font-bold text-[#0B1120]">
                2. What is your current knowledge level?
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                This sets the starting difficulty for your roadmap and course recommendations.
              </p>

              <div className="mt-6 space-y-3">
                {(
                  [
                    {
                      level: 'Beginner',
                      desc: 'Starting fresh or building core foundations with step-by-step explanations.',
                    },
                    {
                      level: 'Intermediate',
                      desc: 'Comfortable with fundamentals and ready for structured coding and projects.',
                    },
                    {
                      level: 'Advanced',
                      desc: 'Experienced learner looking for deeper system design, ML, and optimization.',
                    },
                  ] as { level: LearningLevel; desc: string }[]
                ).map((item) => {
                  const active = draft.knowledgeLevel === item.level;
                  return (
                    <button
                      key={item.level}
                      type="button"
                      onClick={() => {
                        setStepError(null);
                        setDraft((prev) => ({ ...prev, knowledgeLevel: item.level }));
                      }}
                      className={`w-full text-left flex items-start justify-between gap-4 rounded-xl border p-4 transition-all cursor-pointer ${
                        active
                          ? 'border-[#6D28D9] bg-[#6D28D9]/[0.06]'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div>
                        <p className="font-display text-base font-semibold text-[#0B1120]">
                          {item.level}
                        </p>
                        <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
                      </div>
                      {active && <Check className="h-5 w-5 text-[#6D28D9] shrink-0" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 3: Programming Languages Known */}
          {step === 3 && (
            <div className="mt-8">
              <h2 className="font-display text-2xl font-bold text-[#0B1120]">
                3. Which programming languages do you know?
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Select any languages you have already tried, or choose complete beginner.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ONBOARDING_LANGUAGE_KNOWN_OPTIONS.map((lang) => {
                  const active = draft.knownLanguages.includes(lang);
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => toggleMulti('knownLanguages', lang)}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-sm font-medium transition-all cursor-pointer ${
                        active
                          ? 'border-[#6D28D9] bg-[#6D28D9]/[0.06] text-[#4C1D95]'
                          : 'border-slate-200 bg-white text-[#0B1120] hover:border-slate-300'
                      }`}
                    >
                      <span>{lang}</span>
                      {active && <Check className="h-4 w-4 text-[#6D28D9]" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 4: Skills to Develop */}
          {step === 4 && (
            <div className="mt-8">
              <h2 className="font-display text-2xl font-bold text-[#0B1120]">
                4. What skills do you want to develop?
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Pick technical and communication skills to prioritize in your daily planner.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ONBOARDING_SKILL_OPTIONS.map((skill) => {
                  const active = draft.skillsToDevelop.includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => toggleMulti('skillsToDevelop', skill)}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-sm font-medium transition-all cursor-pointer ${
                        active
                          ? 'border-[#6D28D9] bg-[#6D28D9]/[0.06] text-[#4C1D95]'
                          : 'border-slate-200 bg-white text-[#0B1120] hover:border-slate-300'
                      }`}
                    >
                      <span>{skill}</span>
                      {active && <Check className="h-4 w-4 text-[#6D28D9]" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 5: Dream Career */}
          {step === 5 && (
            <div className="mt-8">
              <h2 className="font-display text-2xl font-bold text-[#0B1120]">
                5. What is your dream career?
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                We map relevant courses and skill milestones to help you prepare steadily.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CAREER_BLUEPRINTS.map((career) => {
                  const active = draft.dreamCareer === career.id;
                  return (
                    <button
                      key={career.id}
                      type="button"
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          dreamCareer: career.id as CareerGoalId,
                        }))
                      }
                      className={`text-left flex items-start justify-between gap-3 rounded-xl border p-4 transition-all cursor-pointer ${
                        active
                          ? 'border-[#6D28D9] bg-[#6D28D9]/[0.06]'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div>
                        <p className="font-display text-sm font-semibold text-[#0B1120]">
                          {career.title}
                        </p>
                        <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                          {career.summary}
                        </p>
                      </div>
                      {active && <Check className="h-4 w-4 text-[#6D28D9] shrink-0" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 6: Daily Study Time */}
          {step === 6 && (
            <div className="mt-8">
              <h2 className="font-display text-2xl font-bold text-[#0B1120]">
                6. How much time can you study daily?
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Consistent daily practice matters more than cramming. Choose a realistic pace.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DAILY_STUDY_TIME_OPTIONS.map((timeOption) => {
                  const active = draft.dailyStudyTime === timeOption;
                  return (
                    <button
                      key={timeOption}
                      type="button"
                      onClick={() => setDraft((prev) => ({ ...prev, dailyStudyTime: timeOption }))}
                      className={`flex items-center justify-between rounded-xl border px-4 py-4 text-sm font-semibold transition-all cursor-pointer ${
                        active
                          ? 'border-[#6D28D9] bg-[#6D28D9]/[0.06] text-[#4C1D95]'
                          : 'border-slate-200 bg-white text-[#0B1120] hover:border-slate-300'
                      }`}
                    >
                      <span>{timeOption}</span>
                      {active && <Check className="h-4 w-4 text-[#6D28D9]" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 7: Preferred Language */}
          {step === 7 && (
            <div className="mt-8">
              <h2 className="font-display text-2xl font-bold text-[#0B1120]">
                7. Which language do you prefer?
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Sets your preferred explanation language for upcoming multilingual AI study features.
              </p>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {LANGUAGE_OPTIONS.map((lang) => {
                  const active = draft.preferredLanguage === lang;
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setDraft((prev) => ({ ...prev, preferredLanguage: lang }))}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-medium transition-all cursor-pointer ${
                        active
                          ? 'border-[#6D28D9] bg-[#6D28D9]/[0.06] text-[#4C1D95]'
                          : 'border-slate-200 bg-white text-[#0B1120] hover:border-slate-300'
                      }`}
                    >
                      <span>{lang}</span>
                      {active && <Check className="h-4 w-4 text-[#6D28D9]" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {stepError && (
            <p role="alert" className="mt-4 text-xs font-medium text-rose-600">
              {stepError}
            </p>
          )}

          {/* Navigation Controls */}
          <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => {
                setStepError(null);
                if (step > 1) {
                  setStep((s) => s - 1);
                } else if (isEditingExisting && onFinishEdit) {
                  onFinishEdit();
                } else {
                  navigate('/register');
                }
              }}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 text-sm font-semibold text-slate-600 hover:text-[#0B1120] transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{step === 1 && isEditingExisting ? 'Cancel' : 'Previous'}</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white rounded-xl bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#4F46E5] hover:brightness-110 transition-all cursor-pointer"
            >
              <span>
                {step === TOTAL_STEPS
                  ? isEditingExisting
                    ? 'Save Preferences'
                    : 'Complete & Open Dashboard'
                  : 'Next Step'}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
