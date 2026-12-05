import { FormEvent, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface AuthModalProps {
  mode: 'login' | 'signup';
  onClose: () => void;
  onSwitchMode: (mode: 'login' | 'signup') => void;
}

const LEARNING_GOALS = [
  'School & University Subjects',
  'Programming & Web / AI Skills',
  'Career Roadmap & Internships',
];

export function AuthModal({ mode, onClose, onSwitchMode }: AuthModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [goal, setGoal] = useState(LEARNING_GOALS[0]);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (mode === 'signup' && name.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1120]/60 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#6D28D9]">EDUPATH AI</p>
            <h2
              id="auth-modal-title"
              className="mt-1 font-display text-2xl font-bold text-[#0B1120]"
            >
              {mode === 'login' ? 'Welcome back' : 'Create your learner profile'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-[#0B1120] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="mt-5 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => {
              onSwitchMode('signup');
              setSubmitted(false);
              setError(null);
            }}
            className={`py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              mode === 'signup'
                ? 'bg-white text-[#0B1120] shadow-xs'
                : 'text-slate-600 hover:text-[#0B1120]'
            }`}
          >
            Get Started
          </button>
          <button
            type="button"
            onClick={() => {
              onSwitchMode('login');
              setSubmitted(false);
              setError(null);
            }}
            className={`py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              mode === 'login'
                ? 'bg-white text-[#0B1120] shadow-xs'
                : 'text-slate-600 hover:text-[#0B1120]'
            }`}
          >
            Login
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-center">
            <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-700" aria-hidden="true" />
            <h3 className="mt-3 font-display text-lg font-semibold text-emerald-950">
              {mode === 'login' ? 'Signed in to Preview' : 'Profile Preferences Saved'}
            </h3>
            <p className="mt-1.5 text-sm text-emerald-900 leading-relaxed">
              {mode === 'login'
                ? `Welcome back (${email}). Full student workspace modules are launching in upcoming releases.`
                : `Thanks, ${name.trim()}! Your interest in "${goal}" is noted for the upcoming interactive modules.`}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 w-full min-h-[44px] rounded-xl bg-[#0B1120] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1E293B] transition-colors cursor-pointer"
            >
              Return to Landing Page
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            {mode === 'signup' && (
              <div>
                <label htmlFor="auth-name" className="block text-xs font-semibold text-slate-700">
                  Full Name
                </label>
                <input
                  id="auth-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1120] placeholder:text-slate-400 focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
                />
              </div>
            )}

            <div>
              <label htmlFor="auth-email" className="block text-xs font-semibold text-slate-700">
                Email Address
              </label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1120] placeholder:text-slate-400 focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
              />
            </div>

            <div>
              <label htmlFor="auth-password" className="block text-xs font-semibold text-slate-700">
                Password
              </label>
              <input
                id="auth-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1120] placeholder:text-slate-400 focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
              />
            </div>

            {mode === 'signup' && (
              <div>
                <label htmlFor="auth-goal" className="block text-xs font-semibold text-slate-700">
                  Primary Focus
                </label>
                <select
                  id="auth-goal"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1120] focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
                >
                  {LEARNING_GOALS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {error && (
              <p role="alert" className="text-xs font-medium text-rose-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full min-h-[44px] rounded-xl bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#4F46E5] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:brightness-110 transition-all cursor-pointer"
            >
              {mode === 'login' ? 'Sign In' : 'Start Learning Free'}
            </button>

            <p className="text-center text-xs text-slate-500">
              Early-access profile preview. No backend account is created on this landing page yet.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
