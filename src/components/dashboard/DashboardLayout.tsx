import { ReactNode, useState } from 'react';
import {
  BarChart3,
  BookmarkCheck,
  BookOpen,
  CalendarCheck2,
  Compass,
  Home,
  LayoutDashboard,
  LogOut,
  Map,
  Menu,
  MessageSquareText,
  PlaySquare,
  Sparkles,
  UserCog,
  X,
} from 'lucide-react';
import { useEduPath } from '../../context/EduPathContext';
import { AppRoute } from '../../types/eduPath';
import { BrandLogo } from '../BrandLogo';

interface DashboardLayoutProps {
  children: ReactNode;
}

const SIDEBAR_ITEMS: {
  route: AppRoute;
  label: string;
  Icon: typeof LayoutDashboard;
}[] = [
  { route: '/dashboard', label: 'Dashboard Overview', Icon: LayoutDashboard },
  { route: '/dashboard/lesson', label: 'AI Video Lessons', Icon: PlaySquare },
  { route: '/dashboard/communication', label: 'Communication Skills', Icon: MessageSquareText },
  { route: '/dashboard/library', label: 'Saved Study Library', Icon: BookmarkCheck },
  { route: '/dashboard/courses', label: 'Course Library', Icon: BookOpen },
  { route: '/dashboard/roadmap', label: 'Learning Roadmap', Icon: Map },
  { route: '/dashboard/planner', label: 'Daily Study Planner', Icon: CalendarCheck2 },
  { route: '/dashboard/recommendations', label: 'AI Recommendations', Icon: Sparkles },
  { route: '/dashboard/quizzes', label: 'Quiz & Performance', Icon: BarChart3 },
  { route: '/dashboard/career', label: 'Career Goals', Icon: Compass },
  { route: '/dashboard/profile', label: 'Profile & Onboarding', Icon: UserCog },
];

const ROUTE_TITLES: Record<string, string> = {
  '/dashboard': 'Overview',
  '/dashboard/lesson': 'AI Video Learning & Personal Tutor',
  '/dashboard/communication': 'Advanced Communication Skills',
  '/dashboard/library': 'Saved Study Library',
  '/dashboard/courses': 'Course Library',
  '/dashboard/roadmap': 'Personalized Learning Roadmap',
  '/dashboard/planner': 'Daily Study Planner',
  '/dashboard/recommendations': 'AI Course Recommendations',
  '/dashboard/quizzes': 'Unlimited AI Quiz & Performance Analytics',
  '/dashboard/career': 'Career Goals',
  '/dashboard/profile': 'Profile & Onboarding Preferences',
};

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const { currentRoute, navigate, student, isDemoMode, logout } = useEduPath();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const initials = (student?.fullName || 'Student')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join('');

  const activeTitle = ROUTE_TITLES[currentRoute] ?? 'Dashboard';

  const handleNav = (route: AppRoute) => {
    setMobileMenuOpen(false);
    navigate(route);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      {/* Desktop Deep Navy Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-[#0B1120] text-white border-r border-slate-800">
        <div className="h-16 px-5 flex items-center justify-between border-b border-white/10">
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <BrandLogo size={34} />
            <span className="font-display text-base font-bold tracking-tight text-white">
              EDUPATH <span className="text-[#C4B5FD]">AI</span>
            </span>
          </button>
        </div>

        <nav aria-label="Dashboard sidebar navigation" className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
          {SIDEBAR_ITEMS.map(({ route, label, Icon }) => {
            const active = currentRoute === route;
            return (
              <button
                key={route}
                type="button"
                onClick={() => handleNav(route)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#5B21B6] to-[#4F46E5] text-white shadow-sm'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:bg-white/5 hover:text-white transition-colors cursor-pointer"
          >
            <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Back to Homepage</span>
          </button>

          <button
            type="button"
            onClick={logout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-rose-300 hover:bg-rose-500/10 hover:text-rose-200 transition-colors cursor-pointer"
          >
            <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{isDemoMode ? 'Exit Demo Session' : 'Logout'}</span>
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0B1120]/60 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] bg-[#0B1120] text-white flex flex-col h-full">
            <div className="h-16 px-5 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <BrandLogo size={30} />
                <span className="font-display text-base font-bold tracking-tight text-white">
                  EDUPATH <span className="text-[#C4B5FD]">AI</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close sidebar menu"
                className="p-2 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
              {SIDEBAR_ITEMS.map(({ route, label, Icon }) => {
                const active = currentRoute === route;
                return (
                  <button
                    key={route}
                    type="button"
                    onClick={() => handleNav(route)}
                    className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-[#5B21B6] to-[#4F46E5] text-white'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="p-4 border-t border-white/10 space-y-2">
              <button
                type="button"
                onClick={() => handleNav('/')}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-slate-300 hover:bg-white/5 cursor-pointer"
              >
                <Home className="h-4 w-4" aria-hidden="true" />
                <span>Homepage</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  logout();
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-rose-300 hover:bg-rose-500/10 cursor-pointer"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>Logout</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open dashboard menu"
              className="lg:hidden flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="hidden sm:inline text-slate-400">Student Workspace</span>
              <span className="hidden sm:inline text-slate-300">/</span>
              <h1 className="font-display font-semibold text-[#0B1120] truncate">
                {activeTitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden md:inline text-xs font-medium text-slate-500 whitespace-nowrap">
              {isDemoMode
                ? 'Frontend Demonstration · Sample Data'
                : 'Active Session'}
            </span>

            <button
              type="button"
              onClick={() => handleNav('/dashboard/profile')}
              className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 hover:border-[#6D28D9]/40 transition-colors cursor-pointer"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0B1120] text-xs font-bold text-white">
                {initials || 'ST'}
              </span>
              <span className="hidden sm:inline text-xs font-semibold text-[#0B1120] max-w-[130px] truncate">
                {student?.fullName ?? 'Student'}
              </span>
            </button>
          </div>
        </header>

        {/* Honest Demonstration Notice Bar */}
        <div className="bg-[#0B1120]/[0.03] border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <span>
            Phase 2 Interactive Student Dashboard — metrics and course datasets are sample demonstration data until live backend &amp; AI tutor APIs are connected.
          </span>
          <button
            type="button"
            onClick={() => handleNav('/dashboard/profile')}
            className="font-semibold text-[#5B21B6] hover:underline whitespace-nowrap cursor-pointer"
          >
            Edit Onboarding Answers
          </button>
        </div>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
