import { useState } from 'react';
import { ArrowRight, BookOpen, Compass } from 'lucide-react';
import { HERO_COVERAGE } from '../data/landingData';

interface HeroSectionProps {
  onStartLearning: () => void;
  onExploreFeatures: () => void;
}

export function HeroSection({ onStartLearning, onExploreFeatures }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#F8FAFC] to-white pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-slate-200/70"
    >
      {/* Subtle ambient background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[460px] w-[460px] rounded-full bg-[#6D28D9]/[0.06] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[360px] w-[360px] rounded-full bg-[#0F172A]/[0.04] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Copy & Primary Actions */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-semibold tracking-wide text-[#5B21B6] mb-4">
              Learn Anything · Build Every Skill · Become Career Ready
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4vw,3.65rem)] font-bold tracking-tight leading-[1.08] text-[#0B1120] text-balance">
              Your Complete Learning &amp; Career Growth Partner
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 max-w-xl">
              From learning your first subject to becoming industry-ready, EDUPATH AI guides you at every step with personalized AI-powered education.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartLearning}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm sm:text-base font-semibold text-white rounded-xl bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#4F46E5] shadow-md shadow-[#6D28D9]/20 hover:brightness-110 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] focus-visible:ring-offset-2 cursor-pointer"
              >
                <span>Start Learning Free</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreFeatures}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm sm:text-base font-semibold text-[#0F172A] bg-white border border-slate-300 rounded-xl hover:border-[#6D28D9]/50 hover:bg-slate-50 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] focus-visible:ring-offset-2 cursor-pointer"
              >
                <span>Explore Features</span>
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-600">
              <span className="inline-flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-[#6D28D9]" aria-hidden="true" />
                <span>Personalized AI explanations</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Compass className="h-4 w-4 text-[#0F172A]" aria-hidden="true" />
                <span>Structured skill &amp; career roadmaps</span>
              </span>
            </div>
          </div>

          {/* Right Column: Student Learning with AI Assistant Illustration */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full rounded-2xl border border-slate-200/90 bg-white p-2.5 sm:p-3 shadow-sm overflow-hidden flex flex-col">
              <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:flex-1 rounded-xl overflow-hidden bg-[#0F172A]">
                {!imageError ? (
                  <img
                    src="/src/assets/images/hero_student_ai_tutor_1795853829854.jpg"
                    alt="Student studying Python programming and physics wave equations with an AI assistant tablet at a clean desk"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1120] via-[#1E1B4B] to-[#312E81] p-8 text-center text-white">
                    <BookOpen className="h-12 w-12 text-[#C4B5FD] mb-4" aria-hidden="true" />
                    <p className="font-display text-lg font-semibold">AI-Guided Study Workspace</p>
                    <p className="mt-1 text-sm text-slate-300 max-w-xs">
                      Interactive concepts, bilingual voice explanations, and guided skill roadmaps.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-2.5 px-2 py-1.5 flex items-center justify-between gap-4 text-xs text-slate-600">
                <span className="font-medium text-[#0B1120]">
                  Guided Study Session · Physics &amp; Python
                </span>
                <span className="text-slate-500 whitespace-nowrap shrink-0">
                  Adaptive Pace · Voice Ready
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Curriculum & Capability Strip */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 rounded-2xl bg-[#0B1120] p-6 sm:p-7 text-white">
          {HERO_COVERAGE.map((item) => (
            <div
              key={item.label}
              className="flex flex-col justify-between border-b sm:border-b-0 sm:border-r border-white/10 pb-4 sm:pb-0 sm:pr-5 last:border-none last:pb-0 last:pr-0"
            >
              <span className="text-xs font-medium text-slate-400">{item.label}</span>
              <span className="mt-1.5 font-display text-sm sm:text-base font-semibold tracking-tight text-white">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
