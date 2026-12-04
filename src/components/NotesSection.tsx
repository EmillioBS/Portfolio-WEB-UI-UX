import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, BookOpen, CheckCircle2, Clock, X } from 'lucide-react';
import { BLOG_NOTES, BlogNote, Lang, UI_COPY } from '../data/portfolioData';

interface NotesSectionProps {
  lang: Lang;
  selectedNote: BlogNote | null;
  onSelectNote: (note: BlogNote | null) => void;
}

export const NotesSection: React.FC<NotesSectionProps> = ({
  lang,
  selectedNote,
  onSelectNote,
}) => {
  const t = UI_COPY[lang].notes;

  useEffect(() => {
    if (!selectedNote) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectNote(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedNote, onSelectNote]);

  return (
    <>
      <section
        id="notes"
        className="relative py-28 sm:py-32 bg-gradient-to-b from-[#04060C] via-[#060B18] to-[#050914] overflow-x-clip border-t border-blue-500/10 scroll-mt-16"
      >
        <div className="pointer-events-none absolute bottom-12 left-[-120px] w-[420px] h-[420px] rounded-full bg-blue-600/12 blur-[140px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2.5 mb-12">
            <span className="inline-flex items-center gap-2 text-[11px] font-mono-tech uppercase tracking-[0.22em] text-blue-400">
              <BookOpen className="w-3.5 h-3.5" />
              {t.eyebrow}
            </span>
            <h2 className="font-serif-display text-4xl sm:text-6xl text-white leading-[0.98]">
              {t.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-300/85 leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BLOG_NOTES.map((note, idx) => (
              <motion.article
                key={note.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                onClick={() => onSelectNote(note)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectNote(note);
                  }
                }}
                tabIndex={0}
                role="button"
                className="group glass-card rounded-3xl overflow-hidden hover:border-blue-400/50 transition-all duration-300 flex flex-col sm:flex-row cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <div className="sm:w-44 md:w-48 h-48 sm:h-auto relative overflow-hidden shrink-0 bg-[#050A18]">
                  <img
                    src={note.cover}
                    alt={note.title[lang]}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-107"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-[#070D1D]/70" />
                  <span className="absolute top-3 left-3 rounded-full bg-black/75 backdrop-blur-md border border-blue-400/35 px-2.5 py-0.5 text-[10px] font-mono-tech text-blue-200">
                    {note.metricBadge}
                  </span>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-tech text-slate-400">
                      <span className="text-blue-300">{note.category[lang]}</span>
                      <span>•</span>
                      <span>{note.date}</span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {note.readTime}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-white leading-snug group-hover:text-blue-200 transition-colors">
                      {note.title[lang]}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-300/85 leading-relaxed line-clamp-3">
                      {note.excerpt[lang]}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-300 group-hover:text-white transition-colors">
                    <span>{t.readMore}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {selectedNote && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onSelectNote(null)}
            className="fixed inset-0 z-[70] bg-[#02040A]/88 backdrop-blur-xl p-3 sm:p-6 flex items-center justify-center overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label={selectedNote.title[lang]}
          >
            <motion.article
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#070D1D] border border-blue-400/30 shadow-[0_32px_90px_rgba(0,0,0,0.95)]"
            >
              <button
                type="button"
                onClick={() => onSelectNote(null)}
                className="sticky top-4 float-right mr-4 mt-4 z-30 w-9 h-9 rounded-full bg-black/75 hover:bg-blue-600 text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close note"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-black">
                <img
                  src={selectedNote.cover}
                  alt={selectedNote.title[lang]}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070D1D] via-[#070D1D]/45 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tech text-blue-300">
                    <span className="rounded-full bg-blue-600/30 border border-blue-400/40 px-2.5 py-0.5">
                      {selectedNote.category[lang]}
                    </span>
                    <span>{selectedNote.date}</span>
                    <span>•</span>
                    <span>{selectedNote.readTime}</span>
                  </div>
                  <h3 className="mt-2 font-serif-display text-3xl sm:text-4xl text-white leading-tight">
                    {selectedNote.title[lang]}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed font-medium">
                  {selectedNote.excerpt[lang]}
                </p>

                <div className="space-y-5">
                  {selectedNote.sections.map((sec) => (
                    <div key={sec.heading.en} className="space-y-2">
                      <h4 className="text-base sm:text-lg font-bold text-white">
                        {sec.heading[lang]}
                      </h4>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {sec.body[lang]}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl bg-blue-600/10 border border-blue-400/25 p-5 space-y-3">
                  <p className="text-xs font-mono-tech uppercase tracking-wider text-blue-300">
                    {lang === 'id' ? 'Poin Utama' : 'Key Takeaways'}
                  </p>
                  <ul className="space-y-2">
                    {selectedNote.takeaways.map((point, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200"
                      >
                        <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                        <span>{point[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
