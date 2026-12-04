import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Layers, LayoutGrid } from 'lucide-react';
import {
  CATEGORIES,
  Lang,
  Project,
  ProjectCategory,
  PROJECTS,
  UI_COPY,
} from '../data/portfolioData';

interface DiagonalStackSectionProps {
  lang: Lang;
  onSelectProject: (project: Project) => void;
}

export const DiagonalStackSection: React.FC<DiagonalStackSectionProps> = ({
  lang,
  onSelectProject,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [focusedId, setFocusedId] = useState<string>(PROJECTS[0].id);
  const [viewMode, setViewMode] = useState<'stack' | 'grid'>('stack');
  const t = UI_COPY[lang].stack;

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      all: PROJECTS.length,
      esports: 0,
      social: 0,
      video: 0,
      brand: 0,
      ads: 0,
      corporate: 0,
    };
    for (const p of PROJECTS) {
      for (const c of p.categories) {
        counts[c]++;
      }
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  const focusedProject =
    PROJECTS.find((p) => p.id === focusedId) || filteredProjects[0] || PROJECTS[0];

  const handleCategoryChange = (cat: ProjectCategory) => {
    setActiveCategory(cat);
    const matches =
      cat === 'all' ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(cat));
    if (matches.length > 0) {
      setFocusedId(matches[0].id);
    }
  };

  return (
    <section
      id="work"
      className="relative py-20 sm:py-28 bg-[#050812] border-t border-blue-500/10 overflow-x-clip scroll-mt-16"
    >
      {/* Ambient blue radial glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[520px] rounded-full bg-blue-600/12 blur-[140px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Editorial Column (matches video frames 00:06 - 00:13) */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3 text-[11px] font-mono-tech uppercase tracking-[0.18em] text-blue-400">
              <span>{t.eyebrow}</span>
              <span className="h-px flex-1 bg-blue-500/20 max-w-[48px]" />
              <span className="text-slate-400">{t.shipped}</span>
            </div>

            <h2 className="font-serif-display text-4xl sm:text-5xl leading-[1.03] tracking-tight text-white">
              {t.titlePrefix}{' '}
              <span className="italic bg-gradient-to-r from-blue-300 to-sky-300 bg-clip-text text-transparent">
                {t.titleItalic}
              </span>
            </h2>

            <p className="text-sm text-slate-400 leading-relaxed">{t.hint}</p>

            {/* Focused Project Quick Inspector Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={focusedProject.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="glass-card rounded-2xl p-4 sm:p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono-tech text-blue-300 uppercase tracking-wider">
                    {focusedProject.client}
                  </span>
                  <span className="rounded-full bg-blue-500/20 border border-blue-400/30 px-2.5 py-0.5 text-[11px] font-mono-tech text-blue-200">
                    {focusedProject.headlineMetric}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white leading-snug">
                  {focusedProject.title}
                </h3>
                <p className="text-xs text-slate-300/90 leading-relaxed line-clamp-2">
                  {focusedProject.subtitle[lang]}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectProject(focusedProject)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-300 hover:text-white transition-colors cursor-pointer group"
                >
                  <span>{t.openCase}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Center 3D Diagonal Card Stack Stage (Desktop) */}
          <div className="lg:col-span-5 relative">
            {/* Desktop 3D Isometric Stack View */}
            {viewMode === 'stack' ? (
              <div className="hidden md:flex items-center justify-center relative h-[440px] lg:h-[490px] perspective-1400">
                <div className="relative w-full h-full preserve-3d flex items-center justify-center">
                  {PROJECTS.map((project, idx) => {
                    const isMatched =
                      activeCategory === 'all' ||
                      project.categories.includes(activeCategory);
                    const isFocused = focusedProject.id === project.id;

                    // Diagonal shelf progression from bottom-left to top-right (frames 00:07-00:12)
                    const norm = idx - (PROJECTS.length - 1) / 2;
                    const baseX = norm * 25;
                    const baseY = norm * -20;
                    const baseZ = -Math.abs(norm) * 16;

                    return (
                      <motion.button
                        key={project.id}
                        type="button"
                        onMouseEnter={() => setFocusedId(project.id)}
                        onClick={() => {
                          if (isFocused) {
                            onSelectProject(project);
                          } else {
                            setFocusedId(project.id);
                          }
                        }}
                        animate={{
                          x: isFocused ? -10 : baseX,
                          y: isFocused ? -6 : baseY,
                          z: isFocused ? 140 : baseZ,
                          rotateY: isFocused ? 0 : -34,
                          rotateX: isFocused ? 0 : 8,
                          rotateZ: isFocused ? 0 : -3,
                          scale: isFocused ? 1.18 : isMatched ? 0.92 : 0.78,
                          opacity: isFocused ? 1 : isMatched ? 0.92 : 0.22,
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 230,
                          damping: 24,
                        }}
                        style={{
                          zIndex: isFocused ? 50 : isMatched ? 20 + idx : 5 + idx,
                          transformStyle: 'preserve-3d',
                        }}
                        className={`absolute w-[180px] h-[225px] lg:w-[205px] lg:h-[256px] rounded-2xl overflow-hidden border transition-shadow cursor-pointer focus:outline-none ${
                          isFocused
                            ? 'border-blue-400/80 shadow-[0_28px_70px_-12px_rgba(37,99,235,0.65),0_0_0_1px_rgba(147,197,253,0.4)]'
                            : 'border-white/15 shadow-[0_18px_38px_-12px_rgba(0,0,0,0.85)]'
                        } bg-[#0B1224]`}
                        aria-label={project.title}
                      >
                        <img
                          src={project.cover}
                          alt={project.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent" />
                        <div className="absolute top-2.5 right-2.5 rounded-full bg-black/70 backdrop-blur-md border border-blue-400/30 px-2 py-0.5 text-[10px] font-mono-tech text-blue-200">
                          {project.year}
                        </div>
                        <div className="absolute bottom-3 inset-x-3 text-left">
                          <p className="text-[10px] font-mono-tech uppercase text-blue-300 truncate">
                            {project.headlineMetric}
                          </p>
                          <p className="text-xs font-bold text-white leading-tight line-clamp-2">
                            {project.title}
                          </p>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            ) : (
              /* Desktop Grid Pop-Out Mode (like frame 00:13) */
              <div className="hidden md:grid grid-cols-3 gap-3 py-2">
                {filteredProjects.slice(0, 9).map((project) => (
                  <motion.button
                    key={project.id}
                    layout
                    type="button"
                    onMouseEnter={() => setFocusedId(project.id)}
                    onClick={() => onSelectProject(project)}
                    className={`group relative aspect-[4/5] rounded-xl overflow-hidden border text-left cursor-pointer transition-all ${
                      focusedProject.id === project.id
                        ? 'border-blue-400 shadow-[0_0_24px_rgba(59,130,246,0.45)]'
                        : 'border-white/10 hover:border-blue-400/50'
                    }`}
                  >
                    <img
                      src={project.cover}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                    <div className="absolute bottom-2 inset-x-2">
                      <span className="block text-[9px] font-mono-tech text-blue-300">
                        {project.headlineMetric}
                      </span>
                      <span className="block text-[11px] font-semibold text-white line-clamp-1">
                        {project.title}
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            )}

            {/* Mobile Horizontal Snap Deck */}
            <div className="md:hidden -mx-4 px-4 overflow-x-auto no-scrollbar snap-x snap-mandatory flex gap-3.5 py-2">
              {filteredProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="snap-center shrink-0 relative w-[220px] h-[275px] rounded-2xl overflow-hidden border border-blue-400/30 bg-[#0A1124] text-left shadow-xl"
                >
                  <img
                    src={project.cover}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/25 to-transparent" />
                  <div className="absolute top-3 right-3 rounded-full bg-blue-600/85 px-2.5 py-0.5 text-[10px] font-mono-tech text-white">
                    {project.headlineMetric}
                  </div>
                  <div className="absolute bottom-3.5 inset-x-3.5">
                    <span className="block text-[10px] font-mono-tech text-blue-300 truncate">
                      {project.client}
                    </span>
                    <span className="block text-sm font-bold text-white leading-snug line-clamp-2 mt-0.5">
                      {project.title}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Vertical Category Filter Index + View Switcher (frames 00:08 - 00:13) */}
          <div className="lg:col-span-3 flex flex-col justify-between lg:items-end gap-6">
            {/* Mobile scrollable pills / Desktop aligned vertical index */}
            <div className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible no-scrollbar pb-1 lg:pb-0 w-full">
              {CATEGORIES.map((cat) => {
                const isSelected = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`shrink-0 flex items-center lg:justify-end gap-2.5 px-3.5 py-2 rounded-full lg:rounded-xl text-xs transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-blue-600/20 lg:bg-transparent text-white font-semibold border border-blue-400/40 lg:border-0'
                        : 'bg-white/5 lg:bg-transparent text-slate-400 hover:text-slate-200 border border-white/5 lg:border-0'
                    }`}
                  >
                    <span
                      className={`hidden lg:inline-block w-1.5 h-1.5 rounded-full transition-all ${
                        isSelected
                          ? 'bg-blue-400 shadow-[0_0_10px_#60a5fa] scale-125'
                          : 'bg-transparent'
                      }`}
                    />
                    <span>{cat.label[lang]}</span>
                    <span
                      className={`font-mono-tech text-[10px] ${
                        isSelected ? 'text-blue-300' : 'text-slate-500'
                      }`}
                    >
                      {categoryCounts[cat.id]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Stack / Grid View Toggle (Desktop, bottom right like video) */}
            <div className="hidden md:flex items-center gap-1 rounded-full glass-pill p-1">
              <button
                type="button"
                onClick={() => setViewMode('stack')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                  viewMode === 'stack'
                    ? 'bg-blue-600 text-white shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{t.viewStack}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-blue-600 text-white shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>{t.viewGrid}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
