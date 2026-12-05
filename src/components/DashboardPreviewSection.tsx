import { useState } from 'react';
import {
  BookOpenCheck,
  CalendarClock,
  Check,
  CheckCircle2,
  Circle,
  Compass,
  Target,
} from 'lucide-react';
import {
  INITIAL_DAILY_GOALS,
  RECOMMENDED_SKILLS,
  SAMPLE_COURSES,
  SAMPLE_QUIZ_QUESTION,
  UPCOMING_QUIZZES,
} from '../data/landingData';

type DashboardTab = 'overview' | 'courses' | 'quizzes';

export function DashboardPreviewSection() {
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [goals, setGoals] = useState(INITIAL_DAILY_GOALS);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);

  const toggleGoal = (id: string) => {
    setGoals((prev) =>
      prev.map((goal) => (goal.id === id ? { ...goal, completed: !goal.completed } : goal))
    );
  };

  const completedGoalsCount = goals.filter((g) => g.completed).length;
  const totalLessonsCompleted = SAMPLE_COURSES.reduce((acc, c) => acc + c.lessonsCompleted, 0);
  const overallProgress = Math.round(
    SAMPLE_COURSES.reduce((acc, c) => acc + c.progress, 0) / SAMPLE_COURSES.length
  );

  return (
    <section id="dashboard-preview" className="py-20 sm:py-24 bg-[#F8FAFC] border-b border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#6D28D9]">
              Student Dashboard Preview · Sample Demonstration Data
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1120] text-balance">
              One Organized Workspace for Daily Study &amp; Skill Growth
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Explore a live preview of how learners track progress, manage daily goals, build recommended skills, and prepare for upcoming quizzes.
            </p>
          </div>

          {/* Interactive Workspace Filter Tabs */}
          <div
            role="tablist"
            aria-label="Dashboard preview sections"
            className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl self-start lg:self-auto"
          >
            {(
              [
                { id: 'overview', label: 'Overview' },
                { id: 'courses', label: 'Courses & Skills' },
                { id: 'quizzes', label: 'Upcoming Quizzes' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${
                  activeTab === tab.id
                    ? 'bg-white text-[#0B1120] shadow-xs'
                    : 'text-slate-600 hover:text-[#0B1120]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Sample Dashboard Frame */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          {/* Top Workspace Strip */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-4 bg-[#0B1120] text-white">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="font-display text-sm font-semibold tracking-wide">
                Student Workspace Preview
              </span>
              <span className="text-xs text-slate-400">
                Sample Learner: Aarav M. · Year 2 CS &amp; Physics Track
              </span>
            </div>
            <span className="text-xs font-mono text-[#C4B5FD] tabular-nums">
              Weekly Goal Pace: 4.5 / 6.0 hrs
            </span>
          </div>

          {/* Summary KPI Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-slate-200 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            <div className="p-5 sm:p-6">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Learning Progress</span>
                <Target className="h-4 w-4 text-[#6D28D9]" aria-hidden="true" />
              </div>
              <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0B1120] tabular-nums">
                {overallProgress}%
              </p>
              <p className="mt-1 text-xs text-slate-500">Across 4 active tracks</p>
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Current Courses</span>
                <Compass className="h-4 w-4 text-[#0F172A]" aria-hidden="true" />
              </div>
              <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0B1120] tabular-nums">
                {SAMPLE_COURSES.length}
              </p>
              <p className="mt-1 text-xs text-slate-500">Science, Code &amp; Communication</p>
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Completed Lessons</span>
                <BookOpenCheck className="h-4 w-4 text-[#6D28D9]" aria-hidden="true" />
              </div>
              <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0B1120] tabular-nums">
                {totalLessonsCompleted} / 66
              </p>
              <p className="mt-1 text-xs text-slate-500">+6 lessons completed this week</p>
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Daily Learning Goals</span>
                <CalendarClock className="h-4 w-4 text-[#0F172A]" aria-hidden="true" />
              </div>
              <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0B1120] tabular-nums">
                {completedGoalsCount} / {goals.length}
              </p>
              <p className="mt-1 text-xs text-slate-500">Interactive checklist below</p>
            </div>
          </div>

          {/* Tabbed Content Panels */}
          <div className="p-6 sm:p-8">
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left: Learning Progress & Current Courses */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#0B1120]">
                      Current Courses &amp; Lesson Progress
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Sample progress across core academic and technical tracks
                    </p>
                  </div>

                  <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl">
                    {SAMPLE_COURSES.map((course) => (
                      <div key={course.id} className="p-4 sm:p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <p className="text-sm font-semibold text-[#0B1120]">{course.title}</p>
                            <p className="mt-0.5 text-xs text-slate-500">
                              {course.track} · Next: {course.nextLesson}
                            </p>
                          </div>
                          <div className="text-right tabular-nums">
                            <span className="text-sm font-bold text-[#5B21B6]">
                              {course.progress}%
                            </span>
                            <p className="text-xs text-slate-500">
                              {course.lessonsCompleted}/{course.totalLessons} lessons
                            </p>
                          </div>
                        </div>
                        <div className="mt-3 h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#5B21B6] to-[#4F46E5] transition-all duration-300"
                            style={{ width: `${course.progress}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Interactive Daily Goals & Recommended Skills */}
                <div className="lg:col-span-5 space-y-8">
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-lg font-semibold text-[#0B1120]">
                        Daily Learning Goals
                      </h3>
                      <span className="text-xs font-mono text-[#5B21B6] tabular-nums">
                        {completedGoalsCount} of {goals.length} done
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">
                      Click any task to test interactive goal tracking
                    </p>

                    <div className="mt-4 divide-y divide-slate-100 border border-slate-200 rounded-xl">
                      {goals.map((goal) => (
                        <button
                          key={goal.id}
                          type="button"
                          onClick={() => toggleGoal(goal.id)}
                          className="w-full text-left flex items-start gap-3 p-3.5 hover:bg-slate-50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
                        >
                          {goal.completed ? (
                            <CheckCircle2
                              className="h-5 w-5 text-[#6D28D9] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          ) : (
                            <Circle
                              className="h-5 w-5 text-slate-300 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          )}
                          <div className="flex-1 min-w-0">
                            <p
                              className={`text-sm font-medium ${
                                goal.completed
                                  ? 'text-slate-400 line-through'
                                  : 'text-[#0B1120]'
                              }`}
                            >
                              {goal.label}
                            </p>
                          </div>
                          <span className="text-xs font-mono text-slate-500 whitespace-nowrap shrink-0 tabular-nums">
                            {goal.target}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Recommended Skills & Upcoming Quizzes Summary */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#0B1120]">
                        Recommended Skills Next
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {RECOMMENDED_SKILLS.slice(0, 3).map((skill) => (
                          <li
                            key={skill.name}
                            className="flex items-start justify-between gap-3 py-2 border-b border-slate-100 last:border-none"
                          >
                            <div>
                              <p className="text-sm font-medium text-[#0B1120]">{skill.name}</p>
                              <p className="text-xs text-slate-500">{skill.reason}</p>
                            </div>
                            <span className="text-xs font-medium text-[#5B21B6] whitespace-nowrap shrink-0">
                              {skill.level}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div className="flex items-center justify-between">
                        <h3 className="font-display text-base font-semibold text-[#0B1120]">
                          Upcoming Quizzes
                        </h3>
                        <button
                          type="button"
                          onClick={() => setActiveTab('quizzes')}
                          className="text-xs font-semibold text-[#6D28D9] hover:underline cursor-pointer"
                        >
                          Try sample question
                        </button>
                      </div>
                      <ul className="mt-3 space-y-2.5">
                        {UPCOMING_QUIZZES.map((quiz) => (
                          <li
                            key={quiz.id}
                            className="flex items-center justify-between gap-3 py-2 border-b border-slate-100 last:border-none"
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-[#0B1120] truncate">
                                {quiz.title}
                              </p>
                              <p className="text-xs text-slate-500">
                                {quiz.subject} · {quiz.dueLabel}
                              </p>
                            </div>
                            <span className="text-xs font-mono text-slate-600 whitespace-nowrap shrink-0 tabular-nums">
                              {quiz.questionCount} Qs · {quiz.durationMinutes}m
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'courses' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7 space-y-4">
                  <h3 className="font-display text-lg font-semibold text-[#0B1120]">
                    Active Courses &amp; Completed Lessons
                  </h3>
                  <div className="space-y-3">
                    {SAMPLE_COURSES.map((course) => (
                      <div
                        key={course.id}
                        className="rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div>
                          <span className="text-xs font-medium text-[#5B21B6]">
                            {course.track}
                          </span>
                          <h4 className="mt-0.5 font-display text-base font-semibold text-[#0B1120]">
                            {course.title}
                          </h4>
                          <p className="mt-1 text-xs text-slate-500">
                            Next lesson: {course.nextLesson}
                          </p>
                        </div>
                        <div className="sm:text-right tabular-nums shrink-0">
                          <p className="text-base font-bold text-[#0B1120]">{course.progress}%</p>
                          <p className="text-xs text-slate-500">
                            {course.lessonsCompleted} of {course.totalLessons} lessons done
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <h3 className="font-display text-lg font-semibold text-[#0B1120]">
                    Recommended Skills for Your Roadmap
                  </h3>
                  <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl">
                    {RECOMMENDED_SKILLS.map((skill) => (
                      <div key={skill.name} className="p-4">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-sm font-semibold text-[#0B1120]">{skill.name}</p>
                          <span className="text-xs font-medium text-[#5B21B6]">{skill.level}</span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600">{skill.reason}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'quizzes' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-5 space-y-4">
                  <h3 className="font-display text-lg font-semibold text-[#0B1120]">
                    Scheduled Practice &amp; Checkpoints
                  </h3>
                  <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl">
                    {UPCOMING_QUIZZES.map((quiz) => (
                      <div key={quiz.id} className="p-4">
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                          <span>{quiz.subject}</span>
                          <span className="font-mono tabular-nums">
                            {quiz.questionCount} questions · {quiz.durationMinutes} min
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-semibold text-[#0B1120]">{quiz.title}</p>
                        <p className="mt-1 text-xs text-[#5B21B6]">{quiz.dueLabel}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold text-[#5B21B6]">
                      Interactive Sample Question · Python Data Structures
                    </span>
                    {selectedQuizOption !== null && (
                      <button
                        type="button"
                        onClick={() => setSelectedQuizOption(null)}
                        className="text-xs font-medium text-slate-600 hover:text-[#0B1120] underline cursor-pointer"
                      >
                        Reset answer
                      </button>
                    )}
                  </div>

                  <p className="mt-3 font-display text-base sm:text-lg font-semibold text-[#0B1120]">
                    {SAMPLE_QUIZ_QUESTION.prompt}
                  </p>

                  <div className="mt-4 space-y-2.5">
                    {SAMPLE_QUIZ_QUESTION.options.map((option, idx) => {
                      const isPicked = selectedQuizOption === idx;
                      const isCorrect = idx === SAMPLE_QUIZ_QUESTION.correctIndex;
                      const showFeedback = selectedQuizOption !== null;

                      let buttonStyle =
                        'border-slate-200 bg-white text-[#0B1120] hover:border-[#6D28D9]/50';
                      if (showFeedback && isCorrect) {
                        buttonStyle = 'border-emerald-600 bg-emerald-50 text-emerald-950';
                      } else if (showFeedback && isPicked && !isCorrect) {
                        buttonStyle = 'border-rose-500 bg-rose-50 text-rose-950';
                      }

                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSelectedQuizOption(idx)}
                          className={`w-full text-left flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${buttonStyle}`}
                        >
                          <span>{option}</span>
                          {showFeedback && isCorrect && (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                              <Check className="h-4 w-4" aria-hidden="true" />
                              Correct
                            </span>
                          )}
                          {showFeedback && isPicked && !isCorrect && (
                            <span className="text-xs font-semibold text-rose-700 shrink-0">
                              Incorrect
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {selectedQuizOption !== null && (
                    <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
                      <span className="font-semibold text-[#0B1120]">AI Tutor Explanation: </span>
                      {SAMPLE_QUIZ_QUESTION.explanation}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
