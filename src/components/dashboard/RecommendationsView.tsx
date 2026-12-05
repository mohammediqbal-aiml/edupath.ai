import { useMemo } from 'react';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { CAREER_BLUEPRINTS } from '../../data/dashboardData';
import { useEduPath } from '../../context/EduPathContext';
import { computeCourseRecommendations } from '../../services/recommendationService';

export function RecommendationsView() {
  const {
    student,
    onboarding,
    courseProgress,
    subjectPerformance,
    startOrOpenCourseRoadmap,
    navigate,
  } = useEduPath();

  const recommendations = useMemo(
    () =>
      computeCourseRecommendations(
        student!,
        onboarding,
        courseProgress,
        subjectPerformance
      ).slice(0, 6),
    [student, onboarding, courseProgress, subjectPerformance]
  );

  const careerTitle =
    CAREER_BLUEPRINTS.find((c) => c.id === onboarding.dreamCareer)?.title ?? 'Career Goal';

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#6D28D9]">
            Intelligent Recommendation Preview · Profile &amp; Performance Driven
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0B1120]">
            Courses Recommended Specifically For You
          </h2>
          <p className="mt-1 text-sm text-slate-600 max-w-2xl">
            Ranked from your onboarding interests, {onboarding.knowledgeLevel} level, {careerTitle} target, completed course progress, and recent quiz accuracy.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/dashboard/profile')}
          className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-semibold text-[#0B1120] hover:border-[#6D28D9]/45 transition-colors self-start lg:self-auto cursor-pointer"
        >
          <span>Refine Profile Inputs</span>
        </button>
      </div>

      {/* Factors Used Banner */}
      <div className="rounded-2xl bg-[#0B1120] p-5 sm:p-6 text-white grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <p className="text-xs text-slate-400">Career Goal</p>
          <p className="mt-1 text-sm font-semibold text-[#C4B5FD]">{careerTitle}</p>
        </div>
        <div>
          <p className="text-xs text-slate-400">Learning Level</p>
          <p className="mt-1 text-sm font-semibold text-white">{onboarding.knowledgeLevel}</p>
        </div>
        <div>
          <p className="text-xs text-slate-400">Selected Interests</p>
          <p className="mt-1 text-sm font-semibold text-white truncate">
            {onboarding.subjectsToLearn.slice(0, 3).join(', ')}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-400">Recommendation Engine</p>
          <p className="mt-1 text-sm font-semibold text-slate-200">
            Transparent Rule Preview (AI Tutor in Phase 3)
          </p>
        </div>
      </div>

      {/* Recommendations List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {recommendations.map(({ course, matchScore, reasons }, idx) => {
          const progress = courseProgress[course.id] ?? 0;
          return (
            <article
              key={course.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between hover:border-[#6D28D9]/45 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold text-slate-500">
                    Rank 0{idx + 1} · {course.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#5B21B6] tabular-nums">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    {matchScore}% Match
                  </span>
                </div>

                <h3 className="mt-2 font-display text-xl font-bold text-[#0B1120] flex items-center gap-2">
                  {course.flag && (
                    <span aria-hidden="true" className="text-xl leading-none">
                      {course.flag}
                    </span>
                  )}
                  <span>{course.title}</span>
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {course.description}
                </p>

                {/* Why Recommended Box */}
                <div className="mt-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                  <p className="text-xs font-semibold text-[#0B1120]">
                    Why this course is recommended:
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {reasons.map((reason) => (
                      <li key={reason} className="flex items-start gap-2 text-xs text-slate-700">
                        <Check
                          className="h-3.5 w-3.5 text-[#6D28D9] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                <div className="text-xs text-slate-500">
                  <span>{course.difficulty}</span>
                  <span className="mx-1.5">·</span>
                  <span className="tabular-nums">{progress}% completed</span>
                </div>

                <button
                  type="button"
                  onClick={() => startOrOpenCourseRoadmap(course.id)}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-gradient-to-r from-[#5B21B6] to-[#4F46E5] text-xs font-semibold text-white hover:brightness-110 transition-all cursor-pointer"
                >
                  <span>{progress > 0 ? 'Continue Course' : 'Start Learning'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
