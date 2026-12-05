import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/landingData';
import { useEduPath } from '../context/EduPathContext';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onOpenAuth: (mode: 'login' | 'signup') => void;
  onSelectFeature?: (featureId: string) => void;
}

export function Navbar({ onOpenAuth, onSelectFeature }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { student, logout, enterDemoWorkspace, navigate } = useEduPath();

  const handleNavClick = (href: string, featureId?: string) => {
    setMobileOpen(false);
    if (featureId && onSelectFeature) {
      onSelectFeature(featureId);
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8 h-16">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] rounded-md"
        >
          <BrandLogo size={36} />
          <span className="font-display text-lg font-bold tracking-tight text-[#0B1120]">
            EDUPATH <span className="text-[#6D28D9]">AI</span>
          </span>
        </a>

        {/* Zone 2: Primary navigation links + Direct Dashboard access */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 xl:gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href, item.featureId);
              }}
              className="relative py-1 text-sm font-medium text-slate-600 transition-colors duration-150 hover:text-[#0B1120] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#6D28D9] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] rounded-sm"
            >
              {item.label}
            </a>
          ))}

          <button
            type="button"
            onClick={() => enterDemoWorkspace('/dashboard')}
            className="relative py-1 text-sm font-semibold text-[#5B21B6] transition-colors duration-150 hover:text-[#4C1D95] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#6D28D9] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] rounded-sm cursor-pointer"
          >
            Dashboard
          </button>
        </nav>

        {/* Zone 3: Actions + Mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          {student ? (
            <>
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-[#0F172A] hover:text-[#6D28D9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {student.fullName.split(' ')[0]}’s Workspace
              </button>
              <button
                type="button"
                onClick={logout}
                className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white rounded-lg bg-[#0B1120] hover:bg-[#1E293B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-[#0F172A] hover:text-[#6D28D9] transition-colors duration-150 whitespace-nowrap shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] cursor-pointer"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white rounded-lg bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#4F46E5] shadow-sm hover:brightness-110 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] focus-visible:ring-offset-2 cursor-pointer"
              >
                Get Started
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden items-center justify-center h-11 w-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 shadow-lg">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href, item.featureId);
                }}
                className="flex items-center min-h-[44px] px-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0B1120] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                enterDemoWorkspace('/dashboard');
              }}
              className="flex items-center min-h-[44px] px-3 rounded-lg text-sm font-semibold text-[#5B21B6] hover:bg-slate-50 transition-colors text-left cursor-pointer"
            >
              Student Dashboard
            </button>
          </nav>

          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
            {student ? (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  logout();
                }}
                className="w-full min-h-[44px] px-4 py-2.5 text-sm font-semibold text-white rounded-lg bg-[#0B1120] cursor-pointer"
              >
                Logout
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAuth('login');
                  }}
                  className="w-full min-h-[44px] px-4 py-2.5 text-sm font-semibold text-[#0F172A] border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAuth('signup');
                  }}
                  className="w-full min-h-[44px] px-4 py-2.5 text-sm font-semibold text-white rounded-lg bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#4F46E5] hover:brightness-110 transition-all cursor-pointer"
                >
                  Get Started
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
