import { useState } from 'react';
import { CheckCircle2, Circle, Clock, PlayCircle, PlaySquare } from 'lucide-react';
import { LEARNING_ROADMAPS } from '../../data/dashboardData';
import { useEduPath } from '../../context/EduPathContext';
import { RoadmapStepStatus } from '../../types/eduPath';

export function RoadmapView() {
  const {
    activeRoadmapId,
    setActiveRoadmapId,
    roadmapCompletedLevels,
    completeRoadmapLevel,
    openCourseVideoLesson,
  } = useEduPath();

  const roadmap =
    LEARNING_ROADMAPS.find((r) => r.id === activeRoadmapId) ?? LEARNING_ROADMAPS[0];

  const completedUpTo = roadmapCompletedLevels[roadmap.id] ?? 0;
  const currentLevelNumber = Math.min(roadmap.levels.length, completedUpTo + 1);
  const [selectedLevelNumber, setSelectedLevelNumber] = useState<number>(currentLevelNumber);

  const inspectedLevel =
    roadmap.levels.find((l) => l.level === selectedLevelNumber) ??
    roadmap.levels[currentLevelNumber - 1] ??
    roadmap.levels[0];

  const getStatus = (levelNumber: number): RoadmapStepStatus => {
    if (levelNumber <= completedUpTo) return 'completed';
    if (levelNumber === completedUpTo + 1) return 'current';
    return 'upcoming';
  };

  const progressPct = Math.round((completedUpTo / roadmap.levels.length) * 100);

  const handleResume = () => {
    const resumeTarget = Math.min(roadmap.levels.length, completedUpTo + 1);
    setSelectedLevelNumber(resumeTarget);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#6D28D9]">
            Personalized Learning Roadmap
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0B1120]">
            {roadmap.title}
          </h2>
          <p className="mt-1 text-sm text-slate-600 max-w-2xl">{roadmap.description}</p>
        </div>

        {/* Track Selector */}
        <div className="flex flex-wrap items-center gap-2">
          {LEARNING_ROADMAPS.map((rm) => (
            <button
              key={rm.id}
              type="button"
              onClick={() => {
                setActiveRoadmapId(rm.id);
                const nextLvl = Math.min(
                  rm.levels.length,
                  (roadmapCompletedLevels[rm.id] ?? 0) + 1
                );
                setSelectedLevelNumber(nextLvl);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                rm.id === roadmap.id
                  ? 'border-[#6D28D9] bg-[#6D28D9] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
              }`}
            >
              {rm.title.replace(' Roadmap', '')}
            </button>
          ))}
        </div>
      </div>

      {/* Summary & Resume Strip */}
      <div className="rounded-2xl bg-[#0B1120] p-6 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex-1">
          <div className="flex items-center gap-4 text-xs text-slate-300">
            <span>Track Level: {roadmap.levelLabel}</span>
            <span>·</span>
            <span className="font-mono tabular-nums">
              {completedUpTo} of {roadmap.levels.length} Levels Completed ({progressPct}%)
            </span>
          </div>
          <div className="mt-3 h-2 w-full max-w-xl rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#7C3AED] to-[#60A5FA] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={handleResume}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#4F46E5] text-sm font-semibold text-white hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer"
        >
          <PlayCircle className="h-4 w-4" aria-hidden="true" />
          <span>
            {completedUpTo >= roadmap.levels.length
              ? 'Review Final Level'
              : `Resume Level ${currentLevelNumber}`}
          </span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: 10-Level Stepper List */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100 overflow-hidden">
          {roadmap.levels.map((lvl) => {
            const status = getStatus(lvl.level);
            const isSelected = inspectedLevel.level === lvl.level;

            return (
              <button
                key={lvl.level}
                type="button"
                onClick={() => setSelectedLevelNumber(lvl.level)}
                className={`w-full text-left p-4 sm:p-5 flex items-start justify-between gap-4 transition-colors cursor-pointer ${
                  isSelected ? 'bg-[#6D28D9]/[0.05]' : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="mt-0.5 shrink-0">
                    {status === 'completed' ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />
                    ) : status === 'current' ? (
                      <PlayCircle className="h-5 w-5 text-[#6D28D9]" aria-hidden="true" />
                    ) : (
                      <Circle className="h-5 w-5 text-slate-300" aria-hidden="true" />
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                      <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums">
                        Level {lvl.level}
                      </span>
                      <span className="text-slate-300">·</span>
                      <span
                        className={`text-xs font-semibold ${
                          status === 'completed'
                            ? 'text-emerald-700'
                            : status === 'current'
                              ? 'text-[#6D28D9]'
                              : 'text-slate-500'
                        }`}
                      >
                        {status === 'completed'
                          ? 'Completed'
                          : status === 'current'
                            ? 'Current Lesson'
                            : 'Upcoming'}
                      </span>
                    </div>

                    <p className="mt-1 font-display text-base font-semibold text-[#0B1120]">
                      {lvl.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-600 line-clamp-2">{lvl.summary}</p>
                  </div>
                </div>

                <span className="font-mono text-xs text-slate-500 whitespace-nowrap shrink-0 tabular-nums">
                  {lvl.estimatedMinutes} min
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Active Level Inspector & Lesson Actions */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 sticky top-24">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono font-semibold text-[#6D28D9] tabular-nums">
              Level {inspectedLevel.level} of {roadmap.levels.length}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-500 tabular-nums">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {inspectedLevel.estimatedMinutes} min lesson
            </span>
          </div>

          <h3 className="mt-2 font-display text-xl font-bold text-[#0B1120]">
            {inspectedLevel.title}
          </h3>

          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            {inspectedLevel.summary}
          </p>

          <div className="mt-5 pt-4 border-t border-slate-100">
            <p className="text-xs font-semibold text-[#0B1120]">Topics Covered</p>
            <ul className="mt-2.5 space-y-2">
              {inspectedLevel.topics.map((topic) => (
                <li key={topic} className="flex items-center gap-2 text-sm text-slate-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6D28D9]" aria-hidden="true" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
            <p className="text-xs font-semibold text-[#5B21B6]">Key Lesson Takeaway</p>
            <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
              {inspectedLevel.sampleLessonNote}
            </p>
          </div>

          <div className="mt-6 space-y-2.5">
            <button
              type="button"
              onClick={() => openCourseVideoLesson(roadmap.courseId)}
              className="w-full min-h-[42px] inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#0B1120] hover:border-[#6D28D9]/50 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <PlaySquare className="h-4 w-4 text-[#6D28D9]" aria-hidden="true" />
              <span>Watch Video Lesson &amp; AI Tutor</span>
            </button>

            {getStatus(inspectedLevel.level) === 'completed' ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-center text-sm font-semibold text-emerald-800">
                Level {inspectedLevel.level} Completed
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  completeRoadmapLevel(roadmap.id, inspectedLevel.level);
                  if (inspectedLevel.level < roadmap.levels.length) {
                    setSelectedLevelNumber(inspectedLevel.level + 1);
                  }
                }}
                className="w-full min-h-[44px] rounded-xl bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110 transition-all cursor-pointer"
              >
                Mark Level {inspectedLevel.level} Complete &amp; Continue
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
