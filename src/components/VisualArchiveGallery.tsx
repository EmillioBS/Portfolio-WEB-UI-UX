import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Grid3X3,
  Images,
  X,
} from 'lucide-react';
import { Lang } from '../data/portfolioData';
import {
  ARCHIVE_BRANDS,
  ArchiveBrand,
  ArchiveVisual,
  VISUAL_ARCHIVE,
} from '../data/visualArchive';

interface VisualArchiveGalleryProps {
  lang: Lang;
  onOpenProject: (projectId: string) => void;
}

const INITIAL_ALL_COUNT = 24;

export const VisualArchiveGallery: React.FC<VisualArchiveGalleryProps> = ({
  lang,
  onOpenProject,
}) => {
  const [brand, setBrand] = useState<ArchiveBrand>('all');
  const [showAll, setShowAll] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const brandCounts = useMemo(() => {
    const map: Record<ArchiveBrand, number> = {
      all: VISUAL_ARCHIVE.length,
      'mpl-s18': 0,
      'mpl-s17': 0,
      'ewc-2026': 0,
      'msc-2024': 0,
      pedjuang: 0,
      sg8: 0,
      emtek: 0,
      sera: 0,
    };
    for (const item of VISUAL_ARCHIVE) {
      map[item.brand]++;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    if (brand === 'all') return VISUAL_ARCHIVE;
    return VISUAL_ARCHIVE.filter((item) => item.brand === brand);
  }, [brand]);

  const visibleItems =
    brand === 'all' && !showAll ? filtered.slice(0, INITIAL_ALL_COUNT) : filtered;

  const activeLightboxItem: ArchiveVisual | null =
    lightboxIdx !== null ? filtered[lightboxIdx] || null : null;

  useEffect(() => {
    if (lightboxIdx === null) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIdx, filtered.length]);

  const handleSelectBrand = (nextBrand: ArchiveBrand) => {
    setBrand(nextBrand);
    setLightboxIdx(null);
    if (nextBrand !== 'all') {
      setShowAll(true);
    }
  };

  return (
    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
      <div className="glass-card rounded-3xl p-5 sm:p-8 border-blue-400/25">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-white/10">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono-tech uppercase tracking-[0.2em] text-blue-400">
              <Images className="w-3.5 h-3.5" />
              <span>COMPLETE VISUAL ARCHIVE · 2024—2026</span>
            </div>
            <h3 className="font-serif-display text-3xl sm:text-4xl text-white">
              {lang === 'id'
                ? 'Semua Visual Portofolio'
                : 'Complete Portfolio Visual Vault'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300/85 max-w-2xl">
              {lang === 'id'
                ? `Seluruh ${VISUAL_ARCHIVE.length} aset visual asli dari PDF portofolio 2024–2026 & MPL ID S18 Surabaya — filter per brand dan klik gambar mana saja untuk zoom fullscreen.`
                : `Every single one of ${VISUAL_ARCHIVE.length} real visual artworks from the 2024–2026 portfolio & MPL ID S18 Surabaya — filter by brand and click any artwork for fullscreen inspection.`}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start lg:self-auto rounded-full bg-blue-600/20 border border-blue-400/35 px-4 py-2 text-xs font-mono-tech text-blue-200 shrink-0">
            <Grid3X3 className="w-3.5 h-3.5 text-blue-300" />
            <span>
              {filtered.length} / {VISUAL_ARCHIVE.length} visuals
            </span>
          </div>
        </div>

        {/* Brand Filter Pills */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {ARCHIVE_BRANDS.map((b) => {
            const active = brand === b.id;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => handleSelectBrand(b.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-[0_8px_22px_-6px_rgba(37,99,235,0.85)]'
                    : 'bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span>{b.label}</span>
                <span
                  className={`font-mono-tech text-[10px] ${
                    active ? 'text-blue-100' : 'text-slate-400'
                  }`}
                >
                  {brandCounts[b.id]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Responsive High-Density Visual Grid */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group relative aspect-[4/5] rounded-xl overflow-hidden border border-white/10 hover:border-blue-400/75 bg-[#050A18] text-left shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-400"
              aria-label={`View ${item.title}`}
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-107"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent opacity-65 group-hover:opacity-90 transition-opacity" />
              <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/65 border border-white/15 text-blue-200 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Expand className="w-3 h-3" />
              </span>
              <div className="absolute bottom-2 inset-x-2">
                <span className="block text-[9px] font-mono-tech text-blue-300 truncate">
                  {item.brandLabel}
                </span>
                <span className="block text-[10px] font-medium text-white truncate">
                  {item.title}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Expand / Collapse All Button for All Visuals view */}
        {brand === 'all' && filtered.length > INITIAL_ALL_COUNT && (
          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-sky-500 px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-[0_12px_30px_-8px_rgba(37,99,235,0.8)] hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer"
            >
              <Images className="w-4 h-4" />
              <span>
                {showAll
                  ? lang === 'id'
                    ? 'Tampilkan Ringkas (24 Visual)'
                    : 'Show Compact (24 Visuals)'
                  : lang === 'id'
                    ? `Tampilkan Semua ${filtered.length} Visual`
                    : `Show All ${filtered.length} Visuals`}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox for Archive Visuals */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[70] bg-[#02040A]/92 backdrop-blur-xl p-3 sm:p-6 flex items-center justify-center"
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-3xl overflow-hidden bg-[#060C1C] border border-blue-400/35 shadow-[0_32px_90px_rgba(0,0,0,0.95)] p-4 sm:p-6 space-y-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-[11px] font-mono-tech text-blue-300">
                    <span>{activeLightboxItem.brandLabel}</span>
                    <span>•</span>
                    <span>{activeLightboxItem.year}</span>
                    <span>•</span>
                    <span>
                      {lightboxIdx + 1} / {filtered.length}
                    </span>
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-white truncate mt-0.5">
                    {activeLightboxItem.title}
                  </h4>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      const pid = activeLightboxItem.projectId;
                      setLightboxIdx(null);
                      onOpenProject(pid);
                    }}
                    className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-blue-600 hover:bg-blue-500 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors cursor-pointer"
                  >
                    <span>{lang === 'id' ? 'Case Study' : 'Case Study'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(null)}
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-blue-600 text-white flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Close visual preview"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="relative rounded-2xl bg-[#03060F] border border-white/10 min-h-[300px] sm:min-h-[460px] flex items-center justify-center p-3">
                <img
                  src={activeLightboxItem.src}
                  alt={activeLightboxItem.title}
                  className="max-h-[68vh] w-auto max-w-full object-contain rounded-xl shadow-2xl"
                />

                {filtered.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx(
                          (lightboxIdx - 1 + filtered.length) % filtered.length
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/75 hover:bg-blue-600 text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                      aria-label="Previous visual"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx((lightboxIdx + 1) % filtered.length)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/75 hover:bg-blue-600 text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                      aria-label="Next visual"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
