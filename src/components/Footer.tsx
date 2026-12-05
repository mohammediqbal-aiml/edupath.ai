import { Github, Linkedin, Twitter, Youtube } from 'lucide-react';
import { InfoModalTopic } from '../data/landingData';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onOpenInfo: (topic: InfoModalTopic) => void;
}

export function Footer({ onOpenInfo }: FooterProps) {
  const socialLinks = [
    { name: 'LinkedIn', href: 'https://linkedin.com', Icon: Linkedin },
    { name: 'GitHub', href: 'https://github.com', Icon: Github },
    { name: 'X (Twitter)', href: 'https://x.com', Icon: Twitter },
    { name: 'YouTube', href: 'https://youtube.com', Icon: Youtube },
  ];

  return (
    <footer className="border-t border-slate-200 bg-[#F8FAFC] text-slate-600">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] rounded-md"
            >
              <BrandLogo size={36} />
              <span className="font-display text-lg font-bold tracking-tight text-[#0B1120]">
                EDUPATH <span className="text-[#6D28D9]">AI</span>
              </span>
            </a>

            <p className="mt-3 text-sm font-medium text-[#0B1120]">
              Learn Anything. Build Every Skill. Become Career Ready.
            </p>
            <p className="mt-2 text-sm text-slate-500 max-w-sm leading-relaxed">
              Personalized AI-powered academic support, multilingual voice explanations, practical coding tracks, and structured career roadmaps.
            </p>
          </div>

          {/* Company & Legal Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-4 text-sm">
            <div className="space-y-3">
              <p className="font-display text-xs font-semibold text-[#0B1120]">
                Platform
              </p>
              <ul className="space-y-2.5">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('about')}
                    className="hover:text-[#0B1120] transition-colors cursor-pointer"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('contact')}
                    className="hover:text-[#0B1120] transition-colors cursor-pointer"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="font-display text-xs font-semibold text-[#0B1120]">
                Legal
              </p>
              <ul className="space-y-2.5">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('privacy')}
                    className="hover:text-[#0B1120] transition-colors cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('terms')}
                    className="hover:text-[#0B1120] transition-colors cursor-pointer"
                  >
                    Terms and Conditions
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Social Links */}
          <div className="md:col-span-3 md:text-right">
            <p className="font-display text-xs font-semibold text-[#0B1120]">
              Connect
            </p>
            <div className="mt-3 flex items-center md:justify-end gap-2.5">
              {socialLinks.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`EDUPATH AI on ${name}`}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-[#6D28D9]/50 hover:text-[#6D28D9] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} EDUPATH AI. All rights reserved.</p>
          <p>Built for curious learners everywhere.</p>
        </div>
      </div>
    </footer>
  );
}
