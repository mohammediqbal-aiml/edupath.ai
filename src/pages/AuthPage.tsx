import { FormEvent, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import {
  CAREER_BLUEPRINTS,
  EDUCATION_LEVEL_OPTIONS,
  LANGUAGE_OPTIONS,
  YEAR_OF_STUDY_OPTIONS,
} from '../data/dashboardData';
import { useEduPath } from '../context/EduPathContext';
import {
  isBackendAuthConfigured,
  loginStudentAccount,
  registerStudentAccount,
  validateEmailFormat,
} from '../services/authService';
import { CareerGoalId } from '../types/eduPath';
import { BrandLogo } from '../components/BrandLogo';

interface AuthPageProps {
  initialMode: 'login' | 'register';
}

export function AuthPage({ initialMode }: AuthPageProps) {
  const { navigate, loginWithProfile, enterDemoWorkspace } = useEduPath();
  const [viewMode, setViewMode] = useState<'login' | 'register' | 'forgot'>(initialMode);

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Registration state (all 9 required fields)
  const [fullName, setFullName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [educationLevel, setEducationLevel] = useState(EDUCATION_LEVEL_OPTIONS[1]);
  const [institution, setInstitution] = useState('');
  const [department, setDepartment] = useState('');
  const [yearOfStudy, setYearOfStudy] = useState(YEAR_OF_STUDY_OPTIONS[2]);
  const [preferredLanguage, setPreferredLanguage] = useState(LANGUAGE_OPTIONS[0]);
  const [careerInterest, setCareerInterest] = useState<CareerGoalId>('ai-ml-engineer');

  // Forgot password state
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  // Form feedback
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const backendConfigured = isBackendAuthConfigured();

  const handleLoginSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSubmitting(true);

    const res = await loginStudentAccount(loginEmail, loginPassword);
    setSubmitting(false);

    if (!res.success || !res.profile) {
      setErrorMessage(res.error ?? 'Unable to sign in. Please check your entries.');
      return;
    }

    loginWithProfile(res.profile, '/dashboard');
  };

  const handleRegisterSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!institution.trim()) {
      setErrorMessage('Please enter your college or school name.');
      return;
    }
    if (!department.trim()) {
      setErrorMessage('Please enter your department or stream.');
      return;
    }

    setSubmitting(true);
    const res = await registerStudentAccount({
      fullName,
      email: regEmail,
      password: regPassword,
      educationLevel,
      institution,
      department,
      yearOfStudy,
      preferredLanguage,
      careerInterest,
    });
    setSubmitting(false);

    if (!res.success || !res.profile) {
      setErrorMessage(res.error ?? 'Please check all required fields.');
      return;
    }

    // Clear password fields from memory immediately after validation
    setRegPassword('');
    loginWithProfile(res.profile, '/onboarding');
  };

  const handleForgotSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!validateEmailFormat(forgotEmail)) {
      setErrorMessage('Please enter a valid registered email address.');
      return;
    }
    setForgotSent(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      {/* Top Minimal Header */}
      <header className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-[#0B1120] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('/')}
          className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-[#0B1120] cursor-pointer"
        >
          <BrandLogo size={32} />
          <span>
            EDUPATH <span className="text-[#6D28D9]">AI</span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => enterDemoWorkspace('/dashboard')}
          className="text-xs sm:text-sm font-semibold text-[#5B21B6] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
        >
          Explore Demo Dashboard
        </button>
      </header>

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Context Column */}
          <div className="lg:col-span-5 rounded-2xl bg-[#0B1120] p-7 sm:p-9 text-white">
            <p className="text-xs font-semibold text-[#C4B5FD]">
              Student Learning Portal · Phase 2
            </p>
            <h1 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              {viewMode === 'register'
                ? 'Build Your Personalized Learning Profile'
                : viewMode === 'forgot'
                  ? 'Reset Account Access'
                  : 'Welcome Back to EDUPATH AI'}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Access your structured learning roadmaps, 19 skill and academic courses, daily study planner, and quiz analytics in one unified workspace.
            </p>

            <div className="mt-8 space-y-4 border-t border-white/10 pt-6 text-sm text-slate-200">
              <div className="flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 text-[#A78BFA] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Privacy &amp; Security Architecture</p>
                  <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                    {backendConfigured
                      ? 'Connected to configured authentication API.'
                      : 'Running in Frontend Demonstration Mode. Passwords are never saved to localStorage or browser storage.'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Lock className="h-5 w-5 text-[#A78BFA] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Quick Preview Option</p>
                  <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                    Want to inspect the dashboard immediately with sample learner data?
                  </p>
                  <button
                    type="button"
                    onClick={() => enterDemoWorkspace('/dashboard')}
                    className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C4B5FD] hover:text-white transition-colors cursor-pointer"
                  >
                    <span>Open Sample Student Dashboard</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            {/* Mode Switcher */}
            {viewMode !== 'forgot' && (
              <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 mb-6">
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('register');
                    setErrorMessage(null);
                    navigate('/register');
                  }}
                  className={`py-2.5 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                    viewMode === 'register'
                      ? 'bg-white text-[#0B1120] shadow-xs'
                      : 'text-slate-600 hover:text-[#0B1120]'
                  }`}
                >
                  Create Account
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('login');
                    setErrorMessage(null);
                    navigate('/login');
                  }}
                  className={`py-2.5 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                    viewMode === 'login'
                      ? 'bg-white text-[#0B1120] shadow-xs'
                      : 'text-slate-600 hover:text-[#0B1120]'
                  }`}
                >
                  Student Login
                </button>
              </div>
            )}

            {/* LOGIN FORM */}
            {viewMode === 'login' && (
              <form onSubmit={handleLoginSubmit} className="space-y-5" noValidate>
                <div>
                  <h2 className="font-display text-xl font-bold text-[#0B1120]">
                    Sign in to your workspace
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Enter your email and password to access your dashboard.
                  </p>
                </div>

                <div>
                  <label htmlFor="login-email" className="block text-xs font-semibold text-slate-700">
                    Email Address
                  </label>
                  <input
                    id="login-email"
                    type="email"
                    autoComplete="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="student@university.edu"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1120] focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="login-password"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setViewMode('forgot');
                        setErrorMessage(null);
                        setForgotSent(false);
                      }}
                      className="text-xs font-semibold text-[#6D28D9] hover:underline cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative mt-1.5">
                    <input
                      id="login-password"
                      type={showLoginPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 pr-11 text-sm text-[#0B1120] focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword((prev) => !prev)}
                      aria-label={showLoginPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-[#0B1120] cursor-pointer"
                    >
                      {showLoginPassword ? (
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                {errorMessage && (
                  <p role="alert" className="rounded-lg bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                    {errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full min-h-[46px] rounded-xl bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#4F46E5] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:brightness-110 disabled:opacity-60 transition-all cursor-pointer"
                >
                  {submitting ? 'Signing in...' : 'Sign In to Dashboard'}
                </button>
              </form>
            )}

            {/* REGISTRATION FORM */}
            {viewMode === 'register' && (
              <form onSubmit={handleRegisterSubmit} className="space-y-4" noValidate>
                <div>
                  <h2 className="font-display text-xl font-bold text-[#0B1120]">
                    Student Registration
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Complete your academic profile to begin your personalized onboarding.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="reg-fullname" className="block text-xs font-semibold text-slate-700">
                      Full Name
                    </label>
                    <input
                      id="reg-fullname"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g., Ananya Sharma"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1120] focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
                    />
                  </div>

                  <div>
                    <label htmlFor="reg-email" className="block text-xs font-semibold text-slate-700">
                      Email Address
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="ananya@college.edu"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1120] focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="reg-password" className="block text-xs font-semibold text-slate-700">
                    Password (minimum 8 characters with letters and numbers)
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      id="reg-password"
                      type={showRegPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="Create a strong password"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 pr-11 text-sm text-[#0B1120] focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowRegPassword((prev) => !prev)}
                      aria-label={showRegPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-[#0B1120] cursor-pointer"
                    >
                      {showRegPassword ? (
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="reg-edu-level" className="block text-xs font-semibold text-slate-700">
                      Education Level
                    </label>
                    <select
                      id="reg-edu-level"
                      value={educationLevel}
                      onChange={(e) => setEducationLevel(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1120] focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
                    >
                      {EDUCATION_LEVEL_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="reg-institution" className="block text-xs font-semibold text-slate-700">
                      College or School
                    </label>
                    <input
                      id="reg-institution"
                      type="text"
                      value={institution}
                      onChange={(e) => setInstitution(e.target.value)}
                      placeholder="e.g., Delhi Public School / IIT Madras"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1120] focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="reg-department" className="block text-xs font-semibold text-slate-700">
                      Department / Stream
                    </label>
                    <input
                      id="reg-department"
                      type="text"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      placeholder="e.g., Computer Science / Science"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1120] focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
                    />
                  </div>

                  <div>
                    <label htmlFor="reg-year" className="block text-xs font-semibold text-slate-700">
                      Current Year of Study
                    </label>
                    <select
                      id="reg-year"
                      value={yearOfStudy}
                      onChange={(e) => setYearOfStudy(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1120] focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
                    >
                      {YEAR_OF_STUDY_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="reg-language" className="block text-xs font-semibold text-slate-700">
                      Preferred Language
                    </label>
                    <select
                      id="reg-language"
                      value={preferredLanguage}
                      onChange={(e) => setPreferredLanguage(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1120] focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
                    >
                      {LANGUAGE_OPTIONS.map((lang) => (
                        <option key={lang} value={lang}>
                          {lang}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="reg-career" className="block text-xs font-semibold text-slate-700">
                      Career Interest
                    </label>
                    <select
                      id="reg-career"
                      value={careerInterest}
                      onChange={(e) => setCareerInterest(e.target.value as CareerGoalId)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1120] focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
                    >
                      {CAREER_BLUEPRINTS.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {errorMessage && (
                  <p role="alert" className="rounded-lg bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                    {errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full min-h-[46px] rounded-xl bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#4F46E5] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:brightness-110 disabled:opacity-60 transition-all cursor-pointer"
                >
                  {submitting ? 'Creating Profile...' : 'Continue to Onboarding'}
                </button>
              </form>
            )}

            {/* FORGOT PASSWORD FORM */}
            {viewMode === 'forgot' && (
              <div className="space-y-5">
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('login');
                    setErrorMessage(null);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0B1120] cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to Login</span>
                </button>

                <div>
                  <h2 className="font-display text-xl font-bold text-[#0B1120]">
                    Forgot Password
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Enter your email address to preview the password recovery workflow.
                  </p>
                </div>

                {forgotSent ? (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-semibold text-emerald-950">
                          Recovery Request Simulated
                        </p>
                        <p className="mt-1 text-xs text-emerald-900 leading-relaxed">
                          In a live backend environment, a password reset link would be emailed to{' '}
                          <span className="font-semibold">{forgotEmail}</span>. No email is dispatched in Frontend Demonstration Mode.
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleForgotSubmit} className="space-y-4" noValidate>
                    <div>
                      <label htmlFor="forgot-email" className="block text-xs font-semibold text-slate-700">
                        Registered Email Address
                      </label>
                      <input
                        id="forgot-email"
                        type="email"
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        placeholder="student@university.edu"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1120] focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
                      />
                    </div>

                    {errorMessage && (
                      <p role="alert" className="text-xs font-medium text-rose-600">
                        {errorMessage}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full min-h-[44px] rounded-xl bg-[#0B1120] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1E293B] transition-colors cursor-pointer"
                    >
                      Send Reset Instructions
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
