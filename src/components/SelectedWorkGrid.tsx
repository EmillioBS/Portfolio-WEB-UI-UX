import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  CATEGORIES,
  Lang,
  Project,
  ProjectCategory,
  PROJECTS,
  UI_COPY,
} from '../data/portfolioData';
import { getArchiveByProject } from '../data/visualArchive';

interface SelectedWorkGridProps {
  lang: Lang;
  onSelectProject: (project: Project) => void;
}

export const SelectedWorkGrid: React.FC<SelectedWorkGridProps> = ({
  lang,
  onSelectProject,
}) => {
  const [selectedCat, setSelectedCat] = useState<ProjectCategory>('all');
  const t = UI_COPY[lang].workGrid;

  const filtered = useMemo(() => {
    if (selectedCat === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(selectedCat));
  }, [selectedCat]);

  return (
    <section
      id="work-grid"
      className="relative py-24 sm:py-32 bg-cobalt-showcase overflow-x-clip scroll-mt-16"
    >
      {/* Subtle luminous radial flare echoing video frame 00:18 */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[380px] rounded-full bg-sky-300/20 blur-[140px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Bar matching video frame 00:19 */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2.5 max-w-2xl">
            <span className="inline-block text-[11px] font-mono-tech uppercase tracking-[0.22em] text-blue-100/80">
              WORK · PROJECTS · CASE STUDIES
            </span>
            <h2 className="font-serif-display text-4xl sm:text-6xl text-white leading-[0.98] tracking-tight">
              {t.title}
            </h2>
            <p className="text-sm sm:text-base text-blue-100/85 leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setSelectedCat('all')}
            className="self-start md:self-auto inline-flex items-center gap-2 rounded-full bg-[#04060C] text-white px-5 py-2.5 text-xs font-semibold border border-white/15 hover:bg-white hover:text-[#04060C] transition-all shadow-xl cursor-pointer"
          >
            <span>{t.seeAll}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Filter Pills (Mobile Horizontal Scrollable) */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-6">
          {CATEGORIES.map((cat) => {
            const active = selectedCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-white text-[#071538] font-bold shadow-[0_8px_24px_rgba(0,0,0,0.28)]'
                    : 'bg-[#040919]/55 text-blue-100 border border-white/15 hover:bg-[#040919]/80'
                }`}
              >
                {cat.label[lang]}
              </button>
            );
          })}
        </div>

        {/* 4-Column Responsive Showcase Grid (matching frames 00:19 - 00:22) */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {filtered.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0.92, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.01 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.025, 0.15) }}
              onClick={() => onSelectProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Open case study ${project.title}`}
              className="group relative flex flex-col rounded-2xl overflow-hidden bg-[#060C1E]/80 backdrop-blur-md border border-white/15 hover:border-blue-200/70 shadow-[0_20px_48px_-16px_rgba(2,8,24,0.75)] hover:-translate-y-1.5 transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-white"
            >
              {/* Artwork Preview Stage */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#040814]">
                <img
                  src={project.cover}
                  alt={project.title}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-107"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060C1E] via-transparent to-black/25 opacity-70 group-hover:opacity-45 transition-opacity" />

                {/* Metric Pill */}
                <div className="absolute top-3 left-3 rounded-full bg-[#040814]/80 backdrop-blur-md border border-blue-300/35 px-2.5 py-1 text-[10px] font-mono-tech font-semibold text-blue-200">
                  {project.headlineMetric}
                </div>

                {/* Year Pill */}
                <div className="absolute top-3 right-3 rounded-full bg-black/55 backdrop-blur-md px-2.5 py-1 text-[10px] font-mono-tech text-slate-200">
                  {project.year}
                </div>

                {/* Gallery count indicator (true full archive count per project) */}
                {(() => {
                  const totalVisuals = Math.max(
                    project.gallery.length,
                    getArchiveByProject(project.id).length
                  );
                  return totalVisuals > 1 ? (
                    <div className="absolute bottom-3 right-3 rounded-full bg-black/65 backdrop-blur-md px-2 py-0.5 text-[10px] font-mono-tech text-blue-200 border border-white/10">
                      +{totalVisuals} visuals
                    </div>
                  ) : null;
                })()}
              </div>

              {/* Card Footer Metadata (clean editorial bar like video frames 00:19-00:22) */}
              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <p className="text-[11px] font-mono-tech text-blue-300/90 truncate">
                    {project.client}
                  </p>
                  <h3 className="mt-1 text-sm sm:text-[15px] font-bold text-white leading-snug line-clamp-2 group-hover:text-blue-200 transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-300/80 line-clamp-2 leading-relaxed">
                    {project.subtitle[lang]}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2.5 border-t border-white/10">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tools.slice(0, 2).map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md bg-blue-500/15 px-2 py-0.5 text-[10px] font-medium text-blue-200"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                  <span className="w-7 h-7 rounded-full bg-white/10 group-hover:bg-blue-500 text-white flex items-center justify-center transition-colors shrink-0">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
