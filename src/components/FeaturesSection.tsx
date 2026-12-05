import {
  ArrowUpRight,
  BrainCircuit,
  CheckSquare,
  Code2,
  Compass,
  Mic,
  TrendingUp,
} from 'lucide-react';
import { FEATURES, FeatureItem } from '../data/landingData';

interface FeaturesSectionProps {
  selectedFeatureId: string | null;
  onSelectFeature: (feature: FeatureItem) => void;
}

function FeatureIcon({ name }: { name: FeatureItem['iconName'] }) {
  const iconClass = 'h-5 w-5';
  switch (name) {
    case 'brain':
      return <BrainCircuit className={iconClass} aria-hidden="true" />;
    case 'mic':
      return <Mic className={iconClass} aria-hidden="true" />;
    case 'code':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'compass':
      return <Compass className={iconClass} aria-hidden="true" />;
    case 'checkSquare':
      return <CheckSquare className={iconClass} aria-hidden="true" />;
    case 'trendingUp':
      return <TrendingUp className={iconClass} aria-hidden="true" />;
  }
}

export function FeaturesSection({ selectedFeatureId, onSelectFeature }: FeaturesSectionProps) {
  return (
    <section id="features" className="py-20 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#6D28D9]">Core Platform Capabilities</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1120] text-balance">
            Six Integrated Pillars From First Concept to Career Readiness
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Select any capability below to inspect a live preview of how EDUPATH AI supports your daily study and long-term technical growth.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, index) => {
            const isSelected = selectedFeatureId === feature.id;
            return (
              <button
                key={feature.id}
                type="button"
                onClick={() => onSelectFeature(feature)}
                className={`group text-left flex flex-col justify-between rounded-2xl border p-6 sm:p-7 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] cursor-pointer ${
                  isSelected
                    ? 'border-[#6D28D9] bg-[#F8FAFC] shadow-md shadow-[#6D28D9]/10'
                    : 'border-slate-200 bg-white hover:border-[#6D28D9]/45 hover:shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F172A] to-[#4C1D95] text-white transition-transform duration-200 group-hover:scale-105">
                      <FeatureIcon name={feature.iconName} />
                    </div>
                    <span className="text-xs font-medium text-slate-500 tabular-nums">
                      0{index + 1} · {feature.category}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-semibold text-[#0B1120] group-hover:text-[#5B21B6] transition-colors">
                    {feature.title}
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-600">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-[#5B21B6]">
                  <span>Preview capability</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
