import { useState } from 'react';
import { Edit3, ShieldCheck } from 'lucide-react';
import { CAREER_BLUEPRINTS } from '../../data/dashboardData';
import { useEduPath } from '../../context/EduPathContext';
import { OnboardingPage } from '../../pages/OnboardingPage';

export function ProfileSettingsView() {
  const { student, onboarding, isDemoMode, navigate } = useEduPath();
  const [editingOnboarding, setEditingOnboarding] = useState(false);

  const careerTitle =
    CAREER_BLUEPRINTS.find((c) => c.id === onboarding.dreamCareer)?.title ?? 'Not specified';

  if (editingOnboarding) {
    return (
      <div className="space-y-4">
        <OnboardingPage
          isEditingExisting
          onFinishEdit={() => setEditingOnboarding(false)}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#6D28D9]">Student Profile &amp; Preferences</p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0B1120]">
            Account &amp; Onboarding Answers
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setEditingOnboarding(true)}
          className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#4F46E5] text-sm font-semibold text-white hover:brightness-110 transition-all self-start sm:self-auto cursor-pointer"
        >
          <Edit3 className="h-4 w-4" aria-hidden="true" />
          <span>Edit Onboarding Answers</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Profile Details */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <h3 className="font-display text-lg font-semibold text-[#0B1120]">
            Academic Profile
          </h3>
          <dl className="divide-y divide-slate-100 text-sm">
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Full Name</dt>
              <dd className="font-semibold text-[#0B1120] text-right">{student?.fullName}</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Email</dt>
              <dd className="font-medium text-[#0B1120] text-right truncate">{student?.email}</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Education Level</dt>
              <dd className="font-medium text-[#0B1120] text-right">{student?.educationLevel}</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">College / School</dt>
              <dd className="font-medium text-[#0B1120] text-right">{student?.institution}</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Department</dt>
              <dd className="font-medium text-[#0B1120] text-right">{student?.department}</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Year of Study</dt>
              <dd className="font-medium text-[#0B1120] text-right">{student?.yearOfStudy}</dd>
            </div>
          </dl>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-[#6D28D9] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-xs text-slate-600 leading-relaxed">
              {isDemoMode
                ? 'Active in Frontend Demonstration Mode. Passwords are never saved to browser localStorage.'
                : 'Authenticated session active.'}
              <button
                type="button"
                onClick={() => navigate('/register')}
                className="block mt-1 font-semibold text-[#5B21B6] hover:underline cursor-pointer"
              >
                Register a fresh student profile →
              </button>
            </div>
          </div>
        </div>

        {/* Onboarding Preferences */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-[#0B1120]">
              Saved Onboarding Preferences
            </h3>
            <span className="text-xs font-semibold text-[#5B21B6]">
              {onboarding.knowledgeLevel} Level
            </span>
          </div>

          <div className="space-y-4 text-sm">
            <div className="p-4 rounded-xl border border-slate-200">
              <p className="text-xs font-semibold text-slate-500">Subjects to Learn</p>
              <p className="mt-1 font-medium text-[#0B1120]">
                {onboarding.subjectsToLearn.join(' · ')}
              </p>
            </div>

            <div className="p-4 rounded-xl border border-slate-200">
              <p className="text-xs font-semibold text-slate-500">Programming Languages Known</p>
              <p className="mt-1 font-medium text-[#0B1120]">
                {onboarding.knownLanguages.join(' · ')}
              </p>
            </div>

            <div className="p-4 rounded-xl border border-slate-200">
              <p className="text-xs font-semibold text-slate-500">Target Skills</p>
              <p className="mt-1 font-medium text-[#0B1120]">
                {onboarding.skillsToDevelop.join(' · ')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl border border-slate-200">
                <p className="text-xs font-semibold text-slate-500">Dream Career</p>
                <p className="mt-1 font-semibold text-[#5B21B6]">{careerTitle}</p>
              </div>
              <div className="p-4 rounded-xl border border-slate-200">
                <p className="text-xs font-semibold text-slate-500">Daily Study Time</p>
                <p className="mt-1 font-semibold text-[#0B1120]">{onboarding.dailyStudyTime}</p>
              </div>
              <div className="p-4 rounded-xl border border-slate-200">
                <p className="text-xs font-semibold text-slate-500">Preferred Language</p>
                <p className="mt-1 font-semibold text-[#0B1120]">{onboarding.preferredLanguage}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
