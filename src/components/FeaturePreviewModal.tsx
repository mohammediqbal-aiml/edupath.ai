import { Check, X } from 'lucide-react';
import { FeatureItem } from '../data/landingData';

interface FeaturePreviewModalProps {
  feature: FeatureItem;
  onClose: () => void;
  onStartLearning: () => void;
}

export function FeaturePreviewModal({
  feature,
  onClose,
  onStartLearning,
}: FeaturePreviewModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="feature-preview-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1120]/60 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#6D28D9]">
              Module Preview · {feature.category}
            </p>
            <h2
              id="feature-preview-title"
              className="mt-1 font-display text-2xl font-bold text-[#0B1120]"
            >
              {feature.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close feature preview"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-[#0B1120] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          {feature.description}
        </p>

        {/* Key Highlights */}
        <ul className="mt-5 space-y-2.5">
          {feature.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-[#0B1120]">
              <Check className="h-4 w-4 text-[#6D28D9] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Sample Interactive Demonstration Snippet */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-[#0B1120] p-4 sm:p-5 text-white">
          <p className="text-xs font-medium text-[#C4B5FD]">Sample Interaction Preview</p>
          <p className="mt-2 font-mono text-xs sm:text-sm text-slate-300">
            {feature.samplePrompt}
          </p>
          <div className="mt-3 pt-3 border-t border-white/10 text-sm text-slate-100 leading-relaxed">
            {feature.sampleOutput}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-4 py-2 text-sm font-semibold text-slate-600 hover:text-[#0B1120] transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onStartLearning();
            }}
            className="min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white rounded-xl bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#4F46E5] hover:brightness-110 transition-all cursor-pointer"
          >
            Start Learning Free
          </button>
        </div>
      </div>
    </div>
  );
}
