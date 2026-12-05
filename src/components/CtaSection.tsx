import { ArrowRight } from 'lucide-react';

interface CtaSectionProps {
  onStartJourney: () => void;
}

export function CtaSection({ onStartJourney }: CtaSectionProps) {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#0B1120] px-6 py-14 sm:px-12 sm:py-16 lg:px-16 text-center text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(109,40,217,0.35),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(79,70,229,0.22),transparent_50%)]"
          />

          <div className="relative mx-auto max-w-2xl">
            <p className="text-sm font-medium text-[#C4B5FD]">
              Learn Anything · Build Every Skill · Become Career Ready
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-tight text-white text-balance">
              Your Future Starts With What You Learn Today.
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              Create your learner profile, explore personalized AI tutoring, and follow a roadmap built around your goals.
            </p>

            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={onStartJourney}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 text-base font-semibold text-white rounded-xl bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#4F46E5] shadow-lg shadow-[#6D28D9]/25 hover:brightness-110 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD] cursor-pointer"
              >
                <span>Start Your Journey</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
