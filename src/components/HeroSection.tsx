import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Pause, Play, Sparkles } from 'lucide-react';
import { HERO_RIBBON_CARDS, Lang, PROFILE, UI_COPY } from '../data/portfolioData';

interface HeroSectionProps {
  lang: Lang;
  onSelectProject: (projectId: string) => void;
}

const ROTATING_WORDS = ['content', 'campaigns', 'stories', 'visuals', 'moments'];

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, onSelectProject }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [ribbonMode, setRibbonMode] = useState<'arc' | 'diagonal'>('arc');
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [wordIdx, setWordIdx] = useState(0);

  // Refs for lock-free 60fps rAF orbital physics (zero per-frame React re-renders)
  const modeRef = useRef<'arc' | 'diagonal'>('arc');
  const pausedRef = useRef(false);
  const hoveredRef = useRef<number | null>(null);
  const pointerXRef = useRef(0);
  const pointerYRef = useRef(0);

  const t = UI_COPY[lang].hero;

  useEffect(() => {
    modeRef.current = ribbonMode;
  }, [ribbonMode]);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    hoveredRef.current = hoveredIdx;
  }, [hoveredIdx]);

  // Kinetic editorial headline word cycling
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) return;
    const id = window.setInterval(() => {
      setWordIdx((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  // 60fps Planetary 3D Orbit & Seamless Diagonal Stream Engine
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const total = HERO_RIBBON_CARDS.length;
    let rafId = 0;
    let lastTime = performance.now();

    let orbitAngle = 0; // radians for planetary revolution
    let diagFlow = 0; // continuous offset for diagonal flow
    let modeBlend = modeRef.current === 'arc' ? 0 : 1; // 0 = 3D Orbit, 1 = Diagonal
    let currentSpeed = 1;
    let smoothPtrX = 0;
    let smoothPtrY = 0;
    const hoverBlends = new Array<number>(total).fill(0);

    const renderFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const stageW = stageRef.current?.clientWidth || 1200;
      const isHoveringAny = hoveredRef.current !== null;
      const targetSpeed = prefersReduced || pausedRef.current ? 0 : isHoveringAny ? 0.14 : 1;
      currentSpeed += (targetSpeed - currentSpeed) * Math.min(1, dt * 6);

      // Gentle planetary speed (~1 full revolution every ~34s)
      orbitAngle += dt * 0.185 * currentSpeed;
      diagFlow = (diagFlow + dt * 0.42 * currentSpeed) % total;

      const targetMode = modeRef.current === 'arc' ? 0 : 1;
      modeBlend += (targetMode - modeBlend) * Math.min(1, dt * 6.5);

      smoothPtrX += (pointerXRef.current - smoothPtrX) * Math.min(1, dt * 5);
      smoothPtrY += (pointerYRef.current - smoothPtrY) * Math.min(1, dt * 5);

      // Responsive orbital radii sized cleanly inside viewport
      const radiusX = Math.min(540, Math.max(320, stageW * 0.41));
      const diagSpan = Math.min(1180, Math.max(780, stageW * 0.92));

      for (let i = 0; i < total; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const targetHover = hoveredRef.current === i ? 1 : 0;
        hoverBlends[i] += (targetHover - hoverBlends[i]) * Math.min(1, dt * 11);
        const hb = hoverBlends[i];

        // --- 1. Planetary 3D Orbit Coordinates (Saturn-like tilted ring) ---
        const theta = orbitAngle + (i / total) * Math.PI * 2;
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta); // -1 (far back) to +1 (front center)
        const depth01 = (cosT + 1) * 0.5; // 0..1

        const orbitX = sinT * radiusX + smoothPtrX * (16 + depth01 * 18);
        const orbitY =
          -sinT * 52 + // gentle diagonal Saturn-ring tilt
          cosT * 38 + // front curves slightly lower, back arches behind
          smoothPtrY * 12;
        const orbitZ = cosT * 190;
        const orbitScale = 0.64 + depth01 * 0.52;
        const orbitRotY = sinT * -32;
        const orbitRotZ = -7 + sinT * 5;
        const orbitOpacity = 0.34 + depth01 * 0.66;
        const orbitZIdx = Math.round(depth01 * 50) + 5;

        // --- 2. Flowing Diagonal Stream Coordinates ---
        let dPos = ((i - diagFlow) % total + total) % total; // 0..total
        if (dPos > total / 2) dPos -= total; // -total/2 .. +total/2
        const dNorm = dPos / (total / 2); // -1..+1
        const edgeFade = Math.max(0, 1 - Math.pow(Math.abs(dNorm), 4.5));

        const diagX = dNorm * (diagSpan * 0.5) + smoothPtrX * 14;
        const diagY = dNorm * -66 + smoothPtrY * 10;
        const diagZ = (1 - Math.abs(dNorm)) * 75;
        const diagScale = 1.05 - Math.abs(dNorm) * 0.16;
        const diagRotY = dNorm * -16;
        const diagRotZ = -6.5;
        const diagOpacity = 0.22 + edgeFade * 0.78;
        const diagZIdx = Math.round((1 - Math.abs(dNorm)) * 40) + 10;

        // --- 3. Smooth Morph between 3D Orbit & Diagonal ---
        const mix = (a: number, b: number) => a + (b - a) * modeBlend;

        const baseX = mix(orbitX, diagX);
        const baseY = mix(orbitY, diagY);
        const baseZ = mix(orbitZ, diagZ);
        const baseScale = mix(orbitScale, diagScale);
        const baseRotY = mix(orbitRotY, diagRotY);
        const baseRotZ = mix(orbitRotZ, diagRotZ);
        const baseOpacity = mix(orbitOpacity, diagOpacity);
        const baseZIdx = Math.round(mix(orbitZIdx, diagZIdx));

        // --- 4. Hover Lift & Focus Override ---
        const finalY = baseY - hb * 28;
        const finalZ = baseZ + hb * 120;
        const finalScale = baseScale + hb * (1.24 - baseScale);
        const finalRotY = baseRotY * (1 - hb);
        const finalRotZ = baseRotZ * (1 - hb);
        const finalOpacity = baseOpacity + hb * (1 - baseOpacity);
        const finalZIdx = hb > 0.15 ? 90 : baseZIdx;

        el.style.transform = `translate3d(${baseX.toFixed(1)}px, ${finalY.toFixed(1)}px, ${finalZ.toFixed(1)}px) rotateY(${finalRotY.toFixed(1)}deg) rotateZ(${finalRotZ.toFixed(1)}deg) scale(${finalScale.toFixed(3)})`;
        el.style.opacity = finalOpacity.toFixed(3);
        el.style.zIndex = String(finalZIdx);
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const stageScrollY = useTransform(scrollYProgress, [0, 1], ['0px', '-48px']);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.25]);
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerXRef.current = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerYRef.current = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };

  const handleStageMouseLeave = () => {
    pointerXRef.current = 0;
    pointerYRef.current = 0;
    setHoveredIdx(null);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen bg-hero-obsidian pt-24 sm:pt-28 pb-12 flex flex-col justify-between overflow-x-clip"
    >
      {/* Subtle architectural grid & ambient cobalt light orbs */}
      <div className="pointer-events-none absolute inset-0 bg-subtle-grid opacity-50" />
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-blue-600/20 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-16 right-[-120px] w-[420px] h-[420px] rounded-full bg-sky-500/10 blur-[120px]" />

      {/* Top availability badge & 3D orbit controls */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2.5 rounded-full glass-pill px-3.5 py-1.5 text-xs text-blue-200"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-400" />
          </span>
          <span className="font-medium">{t.badge}</span>
        </motion.div>

        <div className="hidden md:flex items-center gap-1.5">
          <div className="flex items-center gap-1 rounded-full glass-pill p-1 text-[11px] font-mono-tech">
            <button
              type="button"
              onClick={() => setRibbonMode('arc')}
              className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                ribbonMode === 'arc'
                  ? 'bg-blue-600/90 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {t.modeArc}
            </button>
            <button
              type="button"
              onClick={() => setRibbonMode('diagonal')}
              className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                ribbonMode === 'diagonal'
                  ? 'bg-blue-600/90 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {t.modeDiag}
            </button>
          </div>
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            className="w-8 h-8 rounded-full glass-pill flex items-center justify-center text-blue-200 hover:text-white hover:border-blue-400/50 transition-colors cursor-pointer"
            aria-label={isPaused ? 'Resume orbit motion' : 'Pause orbit motion'}
            title={isPaused ? 'Resume orbit' : 'Pause orbit'}
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Center Editorial Stage with 3D Planetary Orbiting Cards & Kinetic Headline */}
      <div className="relative z-10 w-full flex-1 flex flex-col items-center justify-center my-4 sm:my-6">
        <motion.div
          style={{ opacity: headlineOpacity, y: headlineY }}
          className="w-full text-center px-4 max-w-6xl mx-auto select-none"
        >
          {/* Line 1: Animated Kinetic Editorial Serif Headline */}
          <div className="overflow-hidden py-1">
            <motion.h1
              initial={{ opacity: 0, y: 42 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif-display text-[3.05rem] sm:text-[5.1rem] md:text-[6.6rem] lg:text-[8.0rem] leading-[0.98] tracking-[-0.02em] text-white inline-flex flex-wrap items-baseline justify-center gap-x-3 sm:gap-x-4"
            >
              <span>{t.line1Prefix}</span>
              <span className="relative inline-flex items-baseline justify-center min-w-[4.6ch] sm:min-w-[5.2ch] text-left">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={ROTATING_WORDS[wordIdx]}
                    initial={{ opacity: 0, y: 26, rotateX: -35, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -24, rotateX: 35, filter: 'blur(6px)' }}
                    transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                    className="italic inline-block bg-gradient-to-r from-blue-300 via-white via-45% to-sky-400 bg-clip-text text-transparent animate-text-shimmer pr-2 drop-shadow-[0_0_28px_rgba(96,165,250,0.35)]"
                  >
                    {ROTATING_WORDS[wordIdx]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.h1>
          </div>

          {/* Desktop 60fps 3D Planetary Orbit Stage */}
          <motion.div
            ref={stageRef}
            style={{ y: stageScrollY }}
            onMouseMove={handleStageMouseMove}
            onMouseLeave={handleStageMouseLeave}
            className="hidden md:flex items-center justify-center relative w-full h-[255px] lg:h-[285px] my-[-10px] lg:my-[-16px] perspective-1400 z-20"
          >
            {/* Subtle Cosmic Tilted Planetary Orbit Ring Guide */}
            <div
              className={`pointer-events-none absolute top-1/2 left-1/2 w-[78%] max-w-[960px] h-[112px] rounded-full border border-blue-400/25 shadow-[0_0_45px_rgba(37,99,235,0.22),inset_0_0_32px_rgba(56,189,248,0.12)] transition-opacity duration-500 animate-planet-ring ${
                ribbonMode === 'arc' ? 'opacity-70' : 'opacity-0'
              }`}
            />
            <div
              className={`pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[95px] rounded-full bg-blue-500/20 blur-[55px] transition-opacity duration-500 ${
                ribbonMode === 'arc' ? 'opacity-80' : 'opacity-30'
              }`}
            />

            {/* Orbiting Portfolio Cards (transformed directly in rAF for 60fps) */}
            <div className="relative w-full h-full flex items-center justify-center preserve-3d">
              {HERO_RIBBON_CARDS.map((card, idx) => {
                const isHovered = hoveredIdx === idx;
                return (
                  <button
                    key={card.projectId + idx}
                    ref={(node) => {
                      cardRefs.current[idx] = node;
                    }}
                    type="button"
                    onClick={() => onSelectProject(card.projectId)}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    className={`group absolute w-[124px] h-[156px] lg:w-[140px] lg:h-[176px] rounded-2xl overflow-hidden border bg-[#090F1E] cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-400 will-change-transform transition-[border-color,box-shadow] duration-300 ${
                      isHovered
                        ? 'border-blue-300/90 shadow-[0_28px_65px_-12px_rgba(37,99,235,0.75),0_0_24px_rgba(147,197,253,0.45)]'
                        : 'border-blue-300/25 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.92),0_0_24px_-8px_rgba(37,99,235,0.4)]'
                    }`}
                    style={{ transformStyle: 'preserve-3d' }}
                    aria-label={`Inspect ${card.tag}`}
                  >
                    <img
                      src={card.image}
                      alt={card.tag}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading={idx < 6 ? 'eager' : 'lazy'}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
                    <div className="absolute bottom-2 inset-x-2 text-left">
                      <span className="block text-[9px] font-mono-tech uppercase tracking-wider text-blue-300 truncate">
                        {card.metric}
                      </span>
                      <span className="block text-[11px] font-semibold text-white truncate">
                        {card.tag}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Mobile Auto-Gliding Orbital Strip (smooth infinite loop, pause on touch/hover) */}
          <div className="md:hidden w-full my-5 overflow-hidden py-2">
            <div className="flex w-max items-center gap-3 animate-marquee-left">
              {[...HERO_RIBBON_CARDS.slice(0, 8), ...HERO_RIBBON_CARDS.slice(0, 8)].map(
                (card, idx) => (
                  <button
                    key={`${card.projectId}-mob-${idx}`}
                    type="button"
                    onClick={() => onSelectProject(card.projectId)}
                    className="shrink-0 relative w-[132px] h-[168px] rounded-2xl overflow-hidden border border-blue-400/30 bg-[#090F1E] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.85)] active:scale-95 transition-transform"
                  >
                    <img
                      src={card.image}
                      alt={card.tag}
                      className="w-full h-full object-cover"
                      loading={idx < 4 ? 'eager' : 'lazy'}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-transparent" />
                    <div className="absolute bottom-2 inset-x-2 text-left">
                      <span className="block text-[9px] font-mono-tech text-blue-300">
                        {card.metric}
                      </span>
                      <span className="block text-xs font-semibold text-white truncate">
                        {card.tag}
                      </span>
                    </div>
                  </button>
                )
              )}
            </div>
          </div>

          {/* Line 2: Masked Reveal + Subtle Floating Editorial Presence */}
          <div className="overflow-hidden py-1">
            <motion.div
              initial={{ opacity: 0, y: 42 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif-display text-[2.95rem] sm:text-[5.0rem] md:text-[6.5rem] lg:text-[7.9rem] leading-[0.95] tracking-[-0.02em] bg-gradient-to-b from-white via-white to-blue-100/90 bg-clip-text text-transparent"
            >
              {t.line2}
            </motion.div>
          </div>
        </motion.div>

        {/* Subheading & Primary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.25 }}
          className="mt-6 sm:mt-7 max-w-2xl mx-auto px-5 text-center"
        >
          <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed">
            {t.sub}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#work-grid"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_-8px_rgba(37,99,235,0.8)] hover:brightness-110 active:scale-[0.98] transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>{t.ctaPrimary}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.cvPdf}
              download
              className="inline-flex items-center gap-2 rounded-full glass-pill px-5 py-3 text-sm font-medium text-slate-100 hover:border-blue-400/50 hover:bg-blue-950/50 transition-all"
            >
              <Download className="w-4 h-4 text-blue-400" />
              <span>{t.ctaSecondary}</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom Metric Ticker & Scroll Cue */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/5">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-1.5 text-xs font-mono-tech text-slate-400">
          <span>
            <strong className="text-blue-300">4.7B+</strong> MPL S17 & S18 Reach
          </span>
          <span className="text-slate-700">•</span>
          <span>
            <strong className="text-blue-300">6.41B+</strong> Views & Impressions
          </span>
          <span className="text-slate-700 hidden sm:inline">•</span>
          <span className="hidden sm:inline">
            <strong className="text-blue-300">223.5M+</strong> Engagement
          </span>
        </div>

        <a
          href="#work"
          className="inline-flex items-center gap-2 text-[11px] font-mono-tech tracking-[0.18em] text-blue-300/80 hover:text-white transition-colors"
        >
          <span>{t.scroll}</span>
          <span className="w-5 h-7 rounded-full border border-blue-400/40 flex items-center justify-center">
            <ArrowDown className="w-3 h-3 animate-bounce" />
          </span>
        </a>
      </div>
    </section>
  );
};
