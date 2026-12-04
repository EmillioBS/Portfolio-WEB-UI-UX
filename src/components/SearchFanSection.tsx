import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { BLOG_NOTES, BlogNote, Lang, Project, PROJECTS, UI_COPY } from '../data/portfolioData';

interface SearchFanSectionProps {
  lang: Lang;
  onSelectProject: (project: Project) => void;
  onSelectNote: (note: BlogNote) => void;
}

const FAN_PROJECTS = [
  PROJECTS[0],
  PROJECTS[1],
  PROJECTS[2],
  PROJECTS[4],
  PROJECTS[5],
  PROJECTS[6],
  PROJECTS[8],
  PROJECTS[11],
  PROJECTS[12],
];

export const SearchFanSection: React.FC<SearchFanSectionProps> = ({
  lang,
  onSelectProject,
  onSelectNote,
}) => {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const t = UI_COPY[lang].fan;

  const quickChips = ['MPL S18', 'MPL S17', 'Political Meme', 'Soundrenaline', 'SG8 AI', 'TRAC'];

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { projects: [], notes: [] };
    const matchedProjects = PROJECTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.client.toLowerCase().includes(q) ||
        p.subtitle[lang].toLowerCase().includes(q) ||
        p.tools.some((tool) => tool.toLowerCase().includes(q)) ||
        p.headlineMetric.toLowerCase().includes(q)
    ).slice(0, 4);

    const matchedNotes = BLOG_NOTES.filter(
      (n) =>
        n.title[lang].toLowerCase().includes(q) ||
        n.excerpt[lang].toLowerCase().includes(q)
    ).slice(0, 2);

    return { projects: matchedProjects, notes: matchedNotes };
  }, [query, lang]);

  const hasQuery = query.trim().length > 0;
  const totalResults = results.projects.length + results.notes.length;

  return (
    <section className="relative py-20 sm:py-28 bg-gradient-to-b from-[#050812] via-[#070E20] to-[#03050A] overflow-x-clip">
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[340px] rounded-full bg-blue-600/15 blur-[130px]" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Headline matching video frames 00:14 - 00:15 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="space-y-1"
        >
          <h2 className="font-serif-display text-4xl sm:text-6xl lg:text-7xl leading-[0.98] text-white">
            {t.titleTop}
          </h2>
          <p className="font-serif-display italic text-4xl sm:text-6xl lg:text-7xl leading-[0.98] bg-gradient-to-r from-blue-300 via-sky-200 to-blue-400 bg-clip-text text-transparent">
            {t.titleBottom}
          </p>
        </motion.div>

        {/* Curved Horizontal Perspective Fan of Real Artwork */}
        <div className="mt-10 sm:mt-12 flex items-center justify-center perspective-1400 overflow-hidden py-4">
          <div className="flex items-center justify-center -space-x-4 sm:-space-x-3">
            {FAN_PROJECTS.map((proj, idx) => {
              const mid = (FAN_PROJECTS.length - 1) / 2;
              const offset = idx - mid; // -4 to +4
              const abs = Math.abs(offset);
              const scale = 1 - abs * 0.055;
              const rotateY = offset * -11;
              const translateY = Math.pow(abs, 1.55) * 4;

              return (
                <motion.button
                  key={proj.id}
                  type="button"
                  onClick={() => onSelectProject(proj)}
                  whileHover={{ y: translateY - 18, scale: 1.12, rotateY: 0, zIndex: 40 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  style={{
                    transform: `translateY(${translateY}px) rotateY(${rotateY}deg) scale(${scale})`,
                    zIndex: 20 - Math.round(abs),
                  }}
                  className="relative w-[78px] h-[98px] sm:w-[110px] sm:h-[138px] md:w-[126px] md:h-[158px] rounded-xl sm:rounded-2xl overflow-hidden border border-blue-300/25 bg-[#0A1124] shadow-[0_18px_40px_-14px_rgba(0,0,0,0.85)] cursor-pointer shrink-0"
                  aria-label={proj.title}
                >
                  <img
                    src={proj.cover}
                    alt={proj.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                </motion.button>
              );
            })}
          </div>
        </div>

        <p className="mt-7 max-w-xl mx-auto text-sm sm:text-base text-slate-300/85 leading-relaxed">
          {t.desc}
        </p>

        {/* Interactive Search Pill (matching frames 00:14 - 00:15 dark search bar) */}
        <div className="mt-7 max-w-xl mx-auto relative">
          <div
            className={`flex items-center gap-3 rounded-full px-4 sm:px-5 py-3 transition-all duration-300 ${
              focused || hasQuery
                ? 'bg-[#091229] border border-blue-400/70 shadow-[0_0_35px_-6px_rgba(37,99,235,0.6)]'
                : 'bg-[#090F20]/90 border border-blue-400/25 hover:border-blue-400/45'
            }`}
          >
            <Search className="w-4 h-4 text-blue-400 shrink-0" />
            <input
              type="text"
              value={query}
              onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 180)}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.placeholder}
              className="w-full bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
              aria-label="Search portfolio projects and notes"
            />
            {hasQuery ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-200 cursor-pointer shrink-0"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : (
              <span className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            )}
          </div>

          {/* Quick filter tags */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            {quickChips.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => setQuery(chip)}
                className="rounded-full bg-white/5 hover:bg-blue-600/25 border border-white/10 hover:border-blue-400/40 px-3 py-1 text-[11px] font-mono-tech text-slate-300 hover:text-blue-200 transition-all cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Live Search Dropdown Results */}
          {hasQuery && (
            <div className="mt-3 text-left rounded-2xl bg-[#070D1E]/95 backdrop-blur-xl border border-blue-400/30 shadow-2xl overflow-hidden divide-y divide-white/5">
              {totalResults === 0 ? (
                <p className="p-4 text-xs text-slate-400 text-center">{t.noResults}</p>
              ) : (
                <>
                  {results.projects.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        onSelectProject(p);
                        setQuery('');
                      }}
                      className="w-full flex items-center gap-3.5 p-3 hover:bg-blue-600/15 transition-colors text-left cursor-pointer"
                    >
                      <img
                        src={p.cover}
                        alt={p.title}
                        className="w-11 h-11 rounded-lg object-cover border border-white/10 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-white truncate">
                          {p.title}
                        </p>
                        <p className="text-xs text-slate-400 truncate">
                          {p.client} · {p.headlineMetric}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-blue-400 shrink-0" />
                    </button>
                  ))}
                  {results.notes.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => {
                        onSelectNote(n);
                        setQuery('');
                      }}
                      className="w-full flex items-center justify-between gap-3 p-3 hover:bg-blue-600/15 transition-colors text-left cursor-pointer"
                    >
                      <div className="min-w-0">
                        <span className="text-[10px] font-mono-tech uppercase text-blue-400">
                          Note · {n.category[lang]}
                        </span>
                        <p className="text-sm font-medium text-white truncate">
                          {n.title[lang]}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-blue-400 shrink-0" />
                    </button>
                  ))}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
