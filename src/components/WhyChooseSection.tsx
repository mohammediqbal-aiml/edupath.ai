import { useState } from 'react';
import { Check, Compass } from 'lucide-react';
import { WHY_CHOOSE_BENEFITS } from '../data/landingData';

export function WhyChooseSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="why-edupath" className="py-20 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Left Column: Visual */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl border border-slate-200 bg-[#F8FAFC] p-2.5 sm:p-3 flex flex-col">
              <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:flex-1 rounded-xl overflow-hidden bg-[#0F172A]">
                {!imageError ? (
                  <img
                    src="/src/assets/images/career_roadmap_study_1795853830502.jpg"
                    alt="Student organizing a career roadmap and technical skill plan on a tablet and laptop"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1120] to-[#312E81] p-8 text-center text-white">
                    <Compass className="h-10 w-10 text-[#C4B5FD] mb-3" aria-hidden="true" />
                    <p className="font-display text-lg font-semibold">Structured Career Planning</p>
                    <p className="mt-1 text-sm text-slate-300">
                      Guided skills, bilingual clarity, and steady progress tracking.
                    </p>
                  </div>
                )}
              </div>
              <div className="mt-2.5 px-2 py-1.5 flex items-center justify-between text-xs text-slate-600">
                <span className="font-medium text-[#0B1120]">Built for Steady Growth</span>
                <span>Concept Mastery to Industry Readiness</span>
              </div>
            </div>
          </div>

          {/* Right Column: 6 Benefits */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#6D28D9]">Why Choose EDUPATH AI?</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1120] text-balance">
              Designed Around How Learners Actually Build Confidence
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-2xl">
              Instead of fragmented video playlists or generic chat prompts, EDUPATH AI connects clear explanations, language accessibility, practical coding, and career direction in one place.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              {WHY_CHOOSE_BENEFITS.map((benefit) => (
                <div
                  key={benefit.id}
                  className="pt-4 border-t border-slate-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#6D28D9]/10 text-[#5B21B6] shrink-0">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-base font-semibold text-[#0B1120]">
                        {benefit.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                  <p className="mt-2.5 text-xs font-medium text-slate-500">
                    {benefit.metricContext}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
