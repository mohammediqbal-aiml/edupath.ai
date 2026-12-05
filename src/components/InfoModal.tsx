import { FormEvent, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { INFO_MODAL_CONTENT, InfoModalTopic } from '../data/landingData';

interface InfoModalProps {
  topic: InfoModalTopic;
  onClose: () => void;
}

export function InfoModal({ topic, onClose }: InfoModalProps) {
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactSent, setContactSent] = useState(false);

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    setContactError(null);

    if (contactName.trim().length < 2) {
      setContactError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      setContactError('Please enter a valid email address.');
      return;
    }
    if (contactMessage.trim().length < 10) {
      setContactError('Please include a short message (at least 10 characters).');
      return;
    }

    setContactSent(true);
  };

  const docContent = topic !== 'contact' ? INFO_MODAL_CONTENT[topic] : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1120]/60 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xl max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#6D28D9]">EDUPATH AI</p>
            <h2
              id="info-modal-title"
              className="mt-1 font-display text-2xl font-bold text-[#0B1120]"
            >
              {topic === 'contact' ? 'Contact Us' : docContent?.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-[#0B1120] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {topic === 'contact' ? (
          contactSent ? (
            <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-center">
              <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-700" aria-hidden="true" />
              <p className="mt-3 font-display text-base font-semibold text-emerald-950">
                Inquiry Recorded
              </p>
              <p className="mt-1 text-sm text-emerald-900">
                Thank you, {contactName.trim()}. We have captured your message for our learner support team.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-4 min-h-[40px] rounded-lg bg-[#0B1120] px-4 py-2 text-sm font-semibold text-white cursor-pointer"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="mt-5 space-y-4" noValidate>
              <p className="text-sm text-slate-600">
                Have questions about upcoming EDUPATH AI modules or institutional access? Send us a note.
              </p>
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1120] focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1120] focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="How can we help?"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1120] focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
                />
              </div>
              {contactError && (
                <p role="alert" className="text-xs font-medium text-rose-600">
                  {contactError}
                </p>
              )}
              <button
                type="submit"
                className="w-full min-h-[44px] rounded-xl bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#4F46E5] px-4 py-2.5 text-sm font-semibold text-white hover:brightness-110 transition-all cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )
        ) : (
          docContent && (
            <div className="mt-4 space-y-5">
              <p className="text-sm text-slate-600">{docContent.subtitle}</p>
              <div className="space-y-4 pt-2 border-t border-slate-100">
                {docContent.sections.map((section) => (
                  <div key={section.heading}>
                    <h3 className="font-display text-sm font-semibold text-[#0B1120]">
                      {section.heading}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">{section.body}</p>
                  </div>
                ))}
              </div>
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[40px] rounded-xl bg-[#0B1120] px-5 py-2 text-sm font-semibold text-white hover:bg-[#1E293B] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
