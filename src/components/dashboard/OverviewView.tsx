import {
  ArrowRight,
  Award,
  BookOpen,
  Clock,
  Flame,
  GraduationCap,
  TrendingUp,
} from 'lucide-react';
import { useMemo } from 'react';
import {
  CAREER_BLUEPRINTS,
  COURSE_LIBRARY,
  WEEKLY_STUDY_HOURS,
} from '../../data/dashboardData';
import { useEduPath } from '../../context/EduPathContext';
import { computeCourseRecommendations } from '../../services/recommendationService';

export function OverviewView() {
  const {
    student,
    onboarding,
    courseProgress,
    quizAttempts,
    subjectPerformance,
    studyStreakDays,
    plannerTasks,
    navigate,
    startOrOpenCourseRoadmap,
  } = useEduPath();

  const enrolledCourses = COURSE_LIBRARY.filter((c) => (courseProgress[c.id] ?? 0) > 0);
  const overallProgress = Math.round(
    enrolledCourses.reduce((sum, c) => sum + (courseProgress[c.id] ?? 0), 0) /
      Math.max(1, enrolledCourses.length)
  );
  const lessonsCompleted = enrolledCourses.reduce(
    (sum, c) => sum + Math.round(((courseProgress[c.id] ?? 0) / 100) * c.totalLessons),
    0
  );
  const avgQuizAccuracy = Math.round(
    subjectPerformance.reduce((sum, s) => sum + s.accuracyPercent, 0) /
      Math.max(1, subjectPerformance.length)
  );
  const weeklyHoursTotal = WEEKLY_STUDY_HOURS.reduce((sum, d) => sum + d.hours, 0).toFixed(1);
  const maxWeeklyHour = Math.max(...WEEKLY_STUDY_HOURS.map((d) => d.hours), 2.5);

  const careerTitle =
    CAREER_BLUEPRINTS.find((c) => c.id === onboarding.dreamCareer)?.title ?? 'AI/ML Engineer';

  const recommendations = useMemo(
    () =>
      computeCourseRecommendations(
        student!,
        onboarding,
        courseProgress,
        subjectPerformance
      ).slice(0, 3),
    [student, onboarding, courseProgress, subjectPerformance]
  );

  const upcomingTasks = plannerTasks.filter((t) => !t.completed).slice(0, 3);

  return (
    <div className="space-y-8">
      {/* Welcome & Student Profile Header Card */}
      <section className="rounded-2xl bg-[#0B1120] p-6 sm:p-8 text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#6D28D9]/30 blur-3xl"
        />
        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold text-[#C4B5FD]">
              Student Learning Workspace · Sample Demonstration Overview
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Welcome back, {student?.fullName ?? 'Learner'}
            </h2>
            <p className="mt-2 text-sm text-slate-300 max-w-2xl">
              {student?.institution} · {student?.department} ({student?.yearOfStudy}) ·{' '}
              <span className="text-white font-medium">{onboarding.knowledgeLevel} Level</span> ·{' '}
              Preferred Language: <span className="text-white font-medium">{onboarding.preferredLanguage}</span>
            </p>
            <p className="mt-1.5 text-xs text-slate-400">
              Active Career Target: <span className="text-[#C4B5FD] font-semibold">{careerTitle}</span> · Daily Study Commitment: {onboarding.dailyStudyTime}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/dashboard/lesson')}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#4F46E5] text-sm font-semibold text-white hover:brightness-110 transition-all cursor-pointer"
            >
              <span>AI Video Lessons &amp; Tutor</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/dashboard/roadmap')}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-white/20 bg-white/5 text-sm font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <span>Resume Roadmap</span>
            </button>
          </div>
        </div>
      </section>

      {/* 6 Primary Analytics KPI Cards */}
      <section aria-label="Learning statistics">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Overall Progress</span>
              <TrendingUp className="h-4 w-4 text-[#6D28D9]" aria-hidden="true" />
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-[#0B1120] tabular-nums">
              {overallProgress}%
            </p>
            <div className="mt-2.5 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#5B21B6] to-[#4F46E5]"
                style={{ width: `${overallProgress}%` }}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Courses Enrolled</span>
              <BookOpen className="h-4 w-4 text-[#0F172A]" aria-hidden="true" />
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-[#0B1120] tabular-nums">
              {enrolledCourses.length}
            </p>
            <p className="mt-1 text-xs text-slate-500">of {COURSE_LIBRARY.length} available</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Lessons Completed</span>
              <GraduationCap className="h-4 w-4 text-[#6D28D9]" aria-hidden="true" />
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-[#0B1120] tabular-nums">
              {lessonsCompleted}
            </p>
            <p className="mt-1 text-xs text-slate-500">Across active courses</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Quiz Performance</span>
              <Award className="h-4 w-4 text-[#0F172A]" aria-hidden="true" />
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-[#0B1120] tabular-nums">
              {avgQuizAccuracy}%
            </p>
            <p className="mt-1 text-xs text-slate-500">{quizAttempts.length} logged assessments</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Daily Study Streak</span>
              <Flame className="h-4 w-4 text-amber-600" aria-hidden="true" />
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-[#0B1120] tabular-nums">
              {studyStreakDays} days
            </p>
            <p className="mt-1 text-xs text-slate-500">Consistent daily habit</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Study Hours (Week)</span>
              <Clock className="h-4 w-4 text-[#6D28D9]" aria-hidden="true" />
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-[#0B1120] tabular-nums">
              {weeklyHoursTotal}h
            </p>
            <p className="mt-1 text-xs text-slate-500">Target: {onboarding.dailyStudyTime}</p>
          </div>
        </div>
      </section>

      {/* Middle Analytics Row: Weekly Study Hours Chart + Active Course Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Weekly Study Hours Bar Chart */}
        <section className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#0B1120]">
                Weekly Study Hours
              </h3>
              <p className="text-xs text-slate-500">
                Sample daily study distribution vs. target pace
              </p>
            </div>
            <span className="font-mono text-xs font-semibold text-[#5B21B6] tabular-nums">
              {weeklyHoursTotal} hrs total
            </span>
          </div>

          <div className="mt-6 flex items-end justify-between gap-3 h-48 pt-6 border-b border-slate-100">
            {WEEKLY_STUDY_HOURS.map((item) => {
              const heightPct = Math.round((item.hours / maxWeeklyHour) * 100);
              return (
                <div key={item.day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <span className="font-mono text-[11px] font-medium text-slate-500 tabular-nums">
                    {item.hours}h
                  </span>
                  <div className="w-full max-w-[36px] flex-1 flex items-end">
                    <div
                      className="w-full rounded-t-lg bg-gradient-to-t from-[#0F172A] via-[#4F46E5] to-[#7C3AED] transition-all duration-300"
                      style={{ height: `${heightPct}%` }}
                      title={`${item.day}: ${item.hours} hrs`}
                    />
                  </div>
                  <span className="text-xs font-medium text-slate-600 pb-2">{item.day}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Active Courses & Subject Quiz Accuracy */}
        <section className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#0B1120]">
                  Active Course Progress
                </h3>
                <p className="text-xs text-slate-500">Jump back into any started track</p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/dashboard/courses')}
                className="text-xs font-semibold text-[#6D28D9] hover:underline cursor-pointer"
              >
                View all {COURSE_LIBRARY.length} courses
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {enrolledCourses.slice(0, 4).map((course) => {
                const pct = courseProgress[course.id] ?? 0;
                return (
                  <div key={course.id}>
                    <div className="flex items-center justify-between text-sm">
                      <button
                        type="button"
                        onClick={() => startOrOpenCourseRoadmap(course.id)}
                        className="font-semibold text-[#0B1120] hover:text-[#6D28D9] transition-colors cursor-pointer text-left"
                      >
                        {course.flag ? `${course.flag} ` : ''}
                        {course.title}
                      </button>
                      <span className="font-mono text-xs font-semibold text-[#5B21B6] tabular-nums">
                        {pct}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#5B21B6] to-[#4F46E5]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Next scheduled study tasks: {upcomingTasks.length} remaining</span>
            <button
              type="button"
              onClick={() => navigate('/dashboard/planner')}
              className="font-semibold text-[#0B1120] hover:text-[#6D28D9] cursor-pointer"
            >
              Open Study Planner →
            </button>
          </div>
        </section>
      </div>

      {/* Recommended Courses Preview */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-semibold text-[#0B1120]">
              Recommended Next Courses For You
            </h3>
            <p className="text-xs text-slate-500">
              Matched to your {onboarding.knowledgeLevel} level, {careerTitle} goal, and quiz performance
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/dashboard/recommendations')}
            className="text-xs sm:text-sm font-semibold text-[#6D28D9] hover:underline cursor-pointer self-start sm:self-auto"
          >
            See full recommendation reasoning →
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5">
          {recommendations.map(({ course, matchScore, reasons }) => (
            <div
              key={course.id}
              className="rounded-xl border border-slate-200 p-5 flex flex-col justify-between hover:border-[#6D28D9]/45 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-500">{course.difficulty}</span>
                  <span className="font-mono font-semibold text-[#5B21B6] tabular-nums">
                    {matchScore}% match
                  </span>
                </div>
                <h4 className="mt-2 font-display text-base font-semibold text-[#0B1120] flex items-center gap-1.5">
                  {course.flag && <span aria-hidden="true">{course.flag}</span>}
                  <span>{course.title}</span>
                </h4>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{reasons[0]}</p>
              </div>

              <button
                type="button"
                onClick={() => startOrOpenCourseRoadmap(course.id)}
                className="mt-4 w-full min-h-[40px] rounded-lg bg-[#0B1120] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E293B] transition-colors cursor-pointer"
              >
                Start Learning
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
