import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  Sparkles,
  Target,
  Wrench,
  X,
} from 'lucide-react';
import { Lang, Project } from '../data/portfolioData';
import { getArchiveByProject } from '../data/visualArchive';

interface CaseStudyModalProps {
  project: Project | null;
  lang: Lang;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  lang,
  onClose,
}) => {
  const [imgIdx, setImgIdx] = useState(0);

  // Merge curated hero gallery + full project archive so EVERY real visual is inspectable inside the Case Study Modal
  const fullGallery = useMemo(() => {
    if (!project) return [];
    const archive = getArchiveByProject(project.id);
    if (archive.length === 0) return project.gallery;
    // Keep project's curated labeled slides first if it's mpl-s18-wrapped (exact same 5), otherwise use full archive
    if (project.id === 'mpl-s18-wrapped') return project.gallery;
    return archive.map((a) => ({
      src: a.src,
      caption: { id: a.title, en: a.title },
    }));
  }, [project]);

  useEffect(() => {
    setImgIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && fullGallery.length > 1) {
        setImgIdx((i) => (i + 1) % fullGallery.length);
      }
      if (e.key === 'ArrowLeft' && fullGallery.length > 1) {
        setImgIdx((i) => (i - 1 + fullGallery.length) % fullGallery.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, fullGallery.length, onClose]);

  const currentMedia = fullGallery[imgIdx] || fullGallery[0];

  return (
    <AnimatePresence>
      {project && currentMedia && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] bg-[#02040A]/88 backdrop-blur-xl p-3 sm:p-6 flex items-center justify-center overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl max-h-[92vh] rounded-3xl overflow-hidden bg-[#060B18] border border-blue-400/25 shadow-[0_32px_90px_-15px_rgba(0,0,0,0.95),0_0_50px_-10px_rgba(37,99,235,0.45)] flex flex-col lg:flex-row"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-3.5 right-3.5 z-30 w-10 h-10 rounded-full bg-black/70 hover:bg-blue-600 text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left / Top: Visual Lightbox Stage (matches frame 00:21 preview feel) */}
            <div className="lg:w-[54%] bg-[#03060F] p-4 sm:p-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
              <div className="relative flex-1 min-h-[260px] sm:min-h-[380px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#0A132C] via-[#040712] to-black border border-white/10 flex items-center justify-center p-3">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentMedia.src}
                    src={currentMedia.src}
                    alt={currentMedia.caption[lang]}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="max-h-[430px] w-auto max-w-full object-contain rounded-xl shadow-2xl"
                  />
                </AnimatePresence>

                {fullGallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setImgIdx(
                          (i) => (i - 1 + fullGallery.length) % fullGallery.length
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/70 hover:bg-blue-600 text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setImgIdx((i) => (i + 1) % fullGallery.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/70 hover:bg-blue-600 text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                      aria-label="Next image"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-xl bg-black/75 backdrop-blur-md px-3.5 py-2 border border-white/10">
                  <p className="text-xs text-slate-200 truncate">
                    {currentMedia.caption[lang]}
                  </p>
                  <span className="text-[11px] font-mono-tech text-blue-300 shrink-0">
                    {imgIdx + 1} / {fullGallery.length}
                  </span>
                </div>
              </div>

              {/* Thumbnail strip */}
              {fullGallery.length > 1 && (
                <div className="mt-3.5 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                  {fullGallery.map((item, idx) => (
                    <button
                      key={item.src + idx}
                      type="button"
                      onClick={() => setImgIdx(idx)}
                      className={`shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                        idx === imgIdx
                          ? 'border-blue-400 scale-105 shadow-[0_0_15px_rgba(59,130,246,0.5)]'
                          : 'border-white/10 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={item.src}
                        alt=""
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right / Bottom: Case Study Narrative */}
            <div className="lg:w-[46%] p-5 sm:p-7 overflow-y-auto space-y-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-tech text-blue-300 pr-10">
                  <span>{project.client}</span>
                  <span>•</span>
                  <span>{project.year}</span>
                </div>
                <h3 className="mt-1.5 font-serif-display text-3xl sm:text-4xl text-white leading-tight">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-blue-200/90">
                  {project.role[lang]}
                </p>
              </div>

              {/* Verified Metrics Row */}
              <div className="grid grid-cols-2 gap-2.5">
                {project.metrics.map((m) => (
                  <div
                    key={m.value + m.label.en}
                    className="rounded-xl bg-gradient-to-br from-blue-600/20 to-blue-950/30 border border-blue-400/25 p-3"
                  >
                    <div className="font-mono-tech text-lg sm:text-xl font-bold text-white">
                      {m.value}
                    </div>
                    <div className="text-[11px] text-blue-200/80 leading-snug mt-0.5">
                      {m.label[lang]}
                    </div>
                  </div>
                ))}
              </div>

              {/* Structured Case Study Narrative */}
              <div className="space-y-3.5 text-sm text-slate-300 leading-relaxed">
                <p>{project.summary[lang]}</p>

                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-300">
                    <Target className="w-3.5 h-3.5" />
                    <span>{lang === 'id' ? 'Tantangan' : 'Challenge'}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300/90">
                    {project.challenge[lang]}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-300">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{lang === 'id' ? 'Strategi' : 'Strategy'}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300/90">
                    {project.strategy[lang]}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-300">
                    <Layers className="w-3.5 h-3.5" />
                    <span>{lang === 'id' ? 'Eksekusi' : 'Execution'}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300/90">
                    {project.execution[lang]}
                  </p>
                </div>
              </div>

              {/* Tools Used */}
              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-mono-tech uppercase tracking-wider text-slate-400 mb-2">
                  <Wrench className="w-3 h-3 text-blue-400" />
                  <span>{lang === 'id' ? 'Tools & Keahlian' : 'Tools & Craft'}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full bg-blue-500/15 border border-blue-400/25 px-3 py-1 text-xs text-blue-100"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Real Verified External Links (Instagram Reels / Posts) */}
              {project.links && project.links.length > 0 && (
                <div className="pt-2 border-t border-white/10">
                  <p className="text-[11px] font-mono-tech uppercase tracking-wider text-slate-400 mb-2.5">
                    {lang === 'id' ? 'Live Content Links' : 'Live Published Links'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-blue-600/20 hover:bg-blue-600 border border-blue-400/35 px-3.5 py-1.5 text-xs font-medium text-blue-100 hover:text-white transition-colors"
                      >
                        <span>{link.label}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
