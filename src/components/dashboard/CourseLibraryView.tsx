import { useMemo, useState } from 'react';
import { BookOpen, Clock, Languages, Search } from 'lucide-react';
import { COURSE_LIBRARY } from '../../data/dashboardData';
import { useEduPath } from '../../context/EduPathContext';
import { CourseCategory, LearningLevel } from '../../types/eduPath';

const CATEGORY_TABS: ('ALL' | CourseCategory)[] = [
  'ALL',
  'PROGRAMMING',
  'ARTIFICIAL INTELLIGENCE',
  'ACADEMIC SUBJECTS',
  'PROFESSIONAL SKILLS',
];

const DIFFICULTY_OPTIONS: ('All Levels' | LearningLevel)[] = [
  'All Levels',
  'Beginner',
  'Intermediate',
  'Advanced',
];

export function CourseLibraryView() {
  const { courseProgress, startOrOpenCourseRoadmap, openCourseVideoLesson, navigate } = useEduPath();
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | CourseCategory>('ALL');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'All Levels' | LearningLevel>('All Levels');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COURSE_LIBRARY.filter((course) => {
      const catMatch = selectedCategory === 'ALL' || course.category === selectedCategory;
      const diffMatch = selectedDifficulty === 'All Levels' || course.difficulty === selectedDifficulty;
      const queryMatch =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.description.toLowerCase().includes(q) ||
        course.topics.some((t) => t.toLowerCase().includes(q));
      return catMatch && diffMatch && queryMatch;
    });
  }, [selectedCategory, selectedDifficulty, searchQuery]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#6D28D9]">
            Curriculum Catalog · 4 Categories · {COURSE_LIBRARY.length} Courses
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0B1120]">
            Explore Courses &amp; Skill Tracks
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Browse programming languages, artificial intelligence, core academics, and professional communication courses.
          </p>
        </div>

        {/* Search & Difficulty Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative">
            <Search
              className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search courses or topics..."
              aria-label="Search courses"
              className="w-full sm:w-64 rounded-xl border border-slate-300 bg-white pl-10 pr-3.5 py-2 text-sm text-[#0B1120] focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
            />
          </div>

          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value as 'All Levels' | LearningLevel)}
            aria-label="Filter by difficulty"
            className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#0B1120] focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
          >
            {DIFFICULTY_OPTIONS.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 rounded-xl w-fit">
        {CATEGORY_TABS.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                active
                  ? 'bg-white text-[#0B1120] shadow-xs'
                  : 'text-slate-600 hover:text-[#0B1120]'
              }`}
            >
              {cat === 'ALL' ? 'All Categories' : cat}
            </button>
          );
        })}
      </div>

      {/* Course Grid or Empty State */}
      {filteredCourses.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <BookOpen className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" />
          <p className="mt-3 font-display text-lg font-semibold text-[#0B1120]">
            No courses match your filters
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Try clearing your search term or selecting All Categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('ALL');
              setSelectedDifficulty('All Levels');
              setSearchQuery('');
            }}
            className="mt-4 min-h-[40px] rounded-xl bg-[#0B1120] px-4 py-2 text-sm font-semibold text-white cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredCourses.map((course) => {
            const progress = courseProgress[course.id] ?? 0;
            return (
              <article
                key={course.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between hover:border-[#6D28D9]/45 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#5B21B6]">{course.category}</span>
                    <span>{course.difficulty}</span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-semibold text-[#0B1120] flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 min-w-0">
                      {course.flag && (
                        <span aria-hidden="true" className="text-xl leading-none shrink-0">
                          {course.flag}
                        </span>
                      )}
                      <span className="truncate">{course.title}</span>
                    </span>
                    {course.flag && (
                      <Languages
                        className="h-4 w-4 text-[#6D28D9] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </h3>

                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {course.description}
                  </p>

                  <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      <span>{course.estimatedDuration}</span>
                    </span>
                    <span className="tabular-nums">{course.totalLessons} lessons</span>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <p className="text-xs font-semibold text-slate-700">Learning Topics</p>
                    <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                      {course.topics.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-medium text-slate-600">Course Progress</span>
                    <span className="font-mono font-semibold text-[#5B21B6] tabular-nums">
                      {progress}%
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#5B21B6] to-[#4F46E5] transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => openCourseVideoLesson(course.id)}
                      className="min-h-[42px] rounded-xl bg-gradient-to-r from-[#5B21B6] to-[#4F46E5] hover:brightness-110 px-3 py-2 text-xs font-semibold text-white transition-all cursor-pointer"
                    >
                      Video &amp; AI Tutor
                    </button>
                    <button
                      type="button"
                      onClick={() => startOrOpenCourseRoadmap(course.id)}
                      className="min-h-[42px] rounded-xl bg-[#0B1120] hover:bg-[#1E293B] px-3 py-2 text-xs font-semibold text-white transition-all cursor-pointer"
                    >
                      {progress > 0 ? 'Continue Roadmap' : 'Start Roadmap'}
                    </button>
                  </div>

                  {(course.id === 'communication-skills' || course.id === 'english-speaking') && (
                    <button
                      type="button"
                      onClick={() => navigate('/dashboard/communication')}
                      className="mt-2.5 w-full min-h-[38px] rounded-xl border border-[#6D28D9]/30 bg-[#6D28D9]/[0.05] hover:bg-[#6D28D9]/[0.1] px-3 py-2 text-xs font-semibold text-[#5B21B6] transition-colors cursor-pointer"
                    >
                      Open Communication Skills Lab →
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
