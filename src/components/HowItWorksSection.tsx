import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/landingData';

interface HowItWorksSectionProps {
  onStartJourney: () => void;
}

export function HowItWorksSection({ onStartJourney }: HowItWorksSectionProps) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activeStep = HOW_IT_WORKS_STEPS[activeStepIndex];

  return (
    <section
      id="how-it-works"
      className="py-20 sm:py-24 bg-[#0B1120] text-white border-y border-slate-800"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#C4B5FD]">
              How It Works
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Four Clear Steps From Starting Out to Career Readiness
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-300 max-w-md leading-relaxed">
            A calm, structured progression that adapts as your understanding deepens. Click any step to inspect what happens at each stage.
          </p>
        </div>

        {/* 4-Step Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOW_IT_WORKS_STEPS.map((step, index) => {
            const isActive = index === activeStepIndex;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveStepIndex(index)}
                className={`text-left flex flex-col justify-between rounded-2xl border p-6 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] cursor-pointer ${
                  isActive
                    ? 'border-[#8B5CF6] bg-[#161F38] shadow-lg shadow-[#6D28D9]/15'
                    : 'border-white/10 bg-[#11192E] hover:border-white/25 hover:bg-[#151F36]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-semibold text-[#C4B5FD] tabular-nums">
                      Step {step.number}
                    </span>
                    {isActive && (
                      <span className="text-xs font-medium text-[#C4B5FD]">Selected</span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold tracking-wide text-white">
                    {step.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-xs font-medium text-slate-300">
                  <CheckCircle2 className="h-4 w-4 text-[#A78BFA] shrink-0" aria-hidden="true" />
                  <span>{step.outcome}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Step Detail Strip */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-[#11192E] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#C4B5FD] tabular-nums">
              Stage {activeStep.number} Overview · {activeStep.title}
            </p>
            <p className="mt-2 text-base sm:text-lg text-slate-200 leading-relaxed">
              {activeStep.detail}
            </p>
          </div>
          <button
            type="button"
            onClick={onStartJourney}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white rounded-xl bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#4F46E5] hover:brightness-110 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] cursor-pointer"
          >
            <span>Begin Step 01</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
