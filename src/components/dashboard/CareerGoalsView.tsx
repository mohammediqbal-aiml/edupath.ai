import { ArrowRight, Check, Compass } from 'lucide-react';
import { CAREER_BLUEPRINTS, COURSE_LIBRARY } from '../../data/dashboardData';
import { useEduPath } from '../../context/EduPathContext';

export function CareerGoalsView() {
  const { onboarding, selectCareerGoal, courseProgress, startOrOpenCourseRoadmap } =
    useEduPath();

  const selectedCareer =
    CAREER_BLUEPRINTS.find((c) => c.id === onboarding.dreamCareer) ?? CAREER_BLUEPRINTS[0];

  const mappedCourses = selectedCareer.recommendedCourseIds
    .map((id) => COURSE_LIBRARY.find((c) => c.id === id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-[#6D28D9]">Career Goal Blueprint</p>
        <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0B1120]">
          Select Your Target Career Path
        </h2>
        <p className="mt-1 text-sm text-slate-600 max-w-2xl">
          Choose a career direction to inspect the foundational skills, mapped EDUPATH AI courses, and practical milestones needed to prepare effectively.
        </p>
      </div>

      {/* 6 Selectable Career Goal Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CAREER_BLUEPRINTS.map((career) => {
          const isSelected = career.id === selectedCareer.id;
          return (
            <button
              key={career.id}
              type="button"
              onClick={() => selectCareerGoal(career.id)}
              className={`text-left rounded-2xl border p-5 transition-all cursor-pointer ${
                isSelected
                  ? 'border-[#6D28D9] bg-[#0B1120] text-white shadow-md'
                  : 'border-slate-200 bg-white text-[#0B1120] hover:border-[#6D28D9]/45'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <Compass
                  className={`h-5 w-5 ${isSelected ? 'text-[#C4B5FD]' : 'text-[#6D28D9]'}`}
                  aria-hidden="true"
                />
                {isSelected && (
                  <span className="text-xs font-semibold text-[#C4B5FD]">Active Goal</span>
                )}
              </div>
              <h3 className="mt-3 font-display text-lg font-bold">{career.title}</h3>
              <p
                className={`mt-1.5 text-xs leading-relaxed ${
                  isSelected ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {career.summary}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selected Career Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 space-y-6">
          <div>
            <p className="text-xs font-semibold text-[#6D28D9]">Core Competency Areas</p>
            <h3 className="mt-1 font-display text-xl font-bold text-[#0B1120]">
              Skills for {selectedCareer.title}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {selectedCareer.coreSkills.map((skill) => (
                <li key={skill} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check
                    className="h-4 w-4 text-[#6D28D9] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-5 border-t border-slate-100">
            <h4 className="font-display text-base font-semibold text-[#0B1120]">
              Preparation Milestones
            </h4>
            <ul className="mt-3 space-y-2">
              {selectedCareer.readinessMilestones.map((milestone, idx) => (
                <li key={milestone} className="text-xs sm:text-sm text-slate-600 flex gap-2.5">
                  <span className="font-mono font-semibold text-[#5B21B6]">0{idx + 1}.</span>
                  <span>{milestone}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-3.5 text-xs text-slate-600 leading-relaxed">
            Note: EDUPATH AI provides structured skill guidance and practice pathways to build career readiness. Employment outcomes depend on individual practice, projects, and external hiring processes—no guaranteed placements are promised.
          </p>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="font-display text-xl font-bold text-[#0B1120]">
            Associated Courses for {selectedCareer.title}
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Follow these courses in sequence to build both technical depth and communication clarity.
          </p>

          <div className="mt-5 divide-y divide-slate-100 border border-slate-200 rounded-xl">
            {mappedCourses.map((course) => {
              const pct = courseProgress[course.id] ?? 0;
              return (
                <div
                  key={course.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-[#5B21B6]">{course.category}</span>
                      <span>·</span>
                      <span>{course.difficulty}</span>
                    </div>
                    <h4 className="mt-1 font-display text-base font-semibold text-[#0B1120]">
                      {course.title}
                    </h4>
                    <p className="mt-1 text-xs text-slate-600">{course.description}</p>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                    <span className="font-mono text-xs font-semibold text-[#5B21B6] tabular-nums">
                      {pct}% complete
                    </span>
                    <button
                      type="button"
                      onClick={() => startOrOpenCourseRoadmap(course.id)}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-lg bg-[#0B1120] text-xs font-semibold text-white hover:bg-[#5B21B6] transition-colors cursor-pointer"
                    >
                      <span>{pct > 0 ? 'Continue' : 'Start'}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
