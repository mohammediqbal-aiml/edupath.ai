import { useMemo, useState } from 'react';
import { BookOpen, Download, ExternalLink, Search, Trash2 } from 'lucide-react';
import { useEduPath } from '../../context/EduPathContext';
import { downloadNotesAsPdf } from '../../services/pdfExportService';

export function StudyLibraryView() {
  const { savedNotes, deleteSavedNote, openSavedNoteInLesson, navigate } = useEduPath();
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return savedNotes;
    return savedNotes.filter(
      (item) =>
        item.notes.title.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q) ||
        item.lessonTitle.toLowerCase().includes(q) ||
        item.videoTitle.toLowerCase().includes(q)
    );
  }, [savedNotes, searchQuery]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#6D28D9]">Personal Study Library</p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0B1120]">
            Your Saved AI Video Study Notes
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Reopen saved lesson notes, export formatted PDFs, or continue studying with your Personal AI Tutor.
          </p>
        </div>

        <div className="relative">
          <Search
            className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search saved notes..."
            aria-label="Search saved notes"
            className="w-full sm:w-64 rounded-xl border border-slate-300 bg-white pl-10 pr-3.5 py-2 text-sm text-[#0B1120] focus:border-[#6D28D9] focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <BookOpen className="mx-auto h-9 w-9 text-[#6D28D9]" aria-hidden="true" />
          <h3 className="mt-3 font-display text-lg font-bold text-[#0B1120]">
            {savedNotes.length === 0
              ? 'Your Personal Study Library Is Empty'
              : 'No Saved Notes Match Your Search'}
          </h3>
          <p className="mt-1.5 text-sm text-slate-600 max-w-md mx-auto">
            {savedNotes.length === 0
              ? 'Open any video lesson, generate AI notes from the transcript, and click Save Notes to store them here.'
              : 'Try a different subject or keyword.'}
          </p>
          <button
            type="button"
            onClick={() => navigate('/dashboard/lesson')}
            className="mt-5 min-h-[42px] px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#5B21B6] to-[#4F46E5] text-sm font-semibold text-white hover:brightness-110 transition-all cursor-pointer"
          >
            Open AI Video Lessons
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-[#5B21B6]">
                    {item.subject} · {item.lessonTitle}
                  </span>
                  <span>Saved {item.savedAtLabel}</span>
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-[#0B1120]">
                  {item.notes.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Video: {item.videoTitle} ({item.channelName})
                </p>
                <p className="mt-3 text-sm text-slate-600 line-clamp-3 leading-relaxed">
                  {item.notes.overview}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => openSavedNoteInLesson(item)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0B1120] text-xs font-semibold text-white hover:bg-[#5B21B6] transition-colors cursor-pointer"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open in Lesson</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      downloadNotesAsPdf({
                        notes: item.notes,
                        subject: item.subject,
                        lessonTitle: item.lessonTitle,
                        videoTitle: item.videoTitle,
                        channelName: item.channelName,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-[#0B1120] hover:bg-slate-50 cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>PDF</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteSavedNote(item.id)}
                    aria-label={`Delete saved note ${item.notes.title}`}
                    className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-rose-600 hover:border-rose-200 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
