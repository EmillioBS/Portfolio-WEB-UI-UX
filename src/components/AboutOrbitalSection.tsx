import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  BarChart3,
  GraduationCap,
  MapPin,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import {
  Lang,
  MPL_COMPARISON,
  MplPlatformMetric,
  PROFILE,
  UI_COPY,
} from '../data/portfolioData';

interface AboutOrbitalSectionProps {
  lang: Lang;
  onSelectProject: (projectId: string) => void;
}

const ORBIT_ITEMS = [
  { id: 'mpl-indonesia-s17', img: '/assets/work/mpl-no-more-undefeated.webp', angle: 0 },
  { id: 'mpl-s18-wrapped', img: '/assets/work/mpl-s18-wrapped-1.webp', angle: 60 },
  { id: 'msc-2024-global', img: '/assets/work/msc-intl-trophies.webp', angle: 120 },
  { id: 'podcast-pedjuang', img: '/assets/work/pedjuang-viral-cover.webp', angle: 180 },
  { id: 'emtek-soundrenaline', img: '/assets/work/emtek-soundrenaline.webp', angle: 240 },
  { id: 'sera-trac-makassar', img: '/assets/work/sera-trac-makassar-1.webp', angle: 300 },
];

export const AboutOrbitalSection: React.FC<AboutOrbitalSectionProps> = ({
  lang,
  onSelectProject,
}) => {
  const t = UI_COPY[lang].about;
  const [platformId, setPlatformId] = useState<MplPlatformMetric['id']>('total');

  const activeData =
    MPL_COMPARISON.find((item) => item.id === platformId) || MPL_COMPARISON[0];

  const metricsRows = [
    {
      label: lang === 'id' ? 'Total Reach' : 'Total Reach',
      s17Label: activeData.s17.reach,
      s18Label: activeData.s18.reach,
      s17Val: activeData.s17.reachNum,
      s18Val: activeData.s18.reachNum,
    },
    {
      label: lang === 'id' ? 'Views / Impressions' : 'Views / Impressions',
      s17Label: activeData.s17.views,
      s18Label: activeData.s18.views,
      s17Val: activeData.s17.viewsNum,
      s18Val: activeData.s18.viewsNum,
    },
    {
      label: 'Engagement',
      s17Label: activeData.s17.engagement,
      s18Label: activeData.s18.engagement,
      s17Val: activeData.s17.engNum,
      s18Val: activeData.s18.engNum,
    },
    {
      label: 'Engagement Rate (ER)',
      s17Label: activeData.s17.er,
      s18Label: activeData.s18.er,
      s17Val: activeData.s17.erNum,
      s18Val: activeData.s18.erNum,
    },
  ];

  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 bg-[#03050A] overflow-x-clip border-t border-white/5 scroll-mt-16"
    >
      {/* Signature Central Glowing Blue Core + Rotating Orbital Ring (Video Frames 00:16 - 00:17) */}
      <div className="pointer-events-none absolute top-[34%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] sm:w-[680px] sm:h-[680px] rounded-full bg-orbital-core opacity-55 lg:opacity-75 blur-[2px]" />

      {/* Rotating Orbital Artwork Ring (Desktop) */}
      <div className="hidden lg:flex pointer-events-none absolute top-[34%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] items-center justify-center">
        <div className="relative w-full h-full rounded-full border border-blue-400/15 animate-slow-orbit">
          {ORBIT_ITEMS.map((item) => {
            const rad = (item.angle * Math.PI) / 180;
            const radius = 250;
            const x = Math.cos(rad) * radius;
            const y = Math.sin(rad) * radius;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectProject(item.id)}
                style={{
                  left: `calc(50% + ${x}px - 44px)`,
                  top: `calc(50% + ${y}px - 56px)`,
                }}
                className="pointer-events-auto absolute w-[88px] h-[112px] rounded-xl overflow-hidden border border-blue-300/30 opacity-35 brightness-75 hover:opacity-100 hover:brightness-100 shadow-[0_14px_35px_rgba(0,0,0,0.85)] animate-slow-orbit-reverse hover:scale-115 hover:border-blue-300 transition-all duration-300 cursor-pointer"
                aria-label="Inspect orbiting project"
              >
                <img
                  src={item.img}
                  alt=""
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Foreground */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Editorial Statement + About Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 border border-blue-400/30 px-3.5 py-1 text-[11px] font-mono-tech uppercase tracking-[0.2em] text-blue-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.badge}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.15] tracking-tight text-slate-200">
              {t.headlineStart}{' '}
              <span className="bg-gradient-to-r from-blue-400 to-sky-300 bg-clip-text text-transparent font-bold">
                {t.headlineHighlight1}
              </span>{' '}
              {t.headlineMid}{' '}
              <span className="bg-gradient-to-r from-blue-400 to-sky-300 bg-clip-text text-transparent font-bold">
                {t.headlineHighlight2}
              </span>{' '}
              {t.headlineEnd}
            </h2>

            {/* Emillio Personal Identity & Bio Card */}
            <div className="glass-card rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-start gap-5 max-w-2xl">
              <div className="relative shrink-0">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden ring-2 ring-blue-400/50 shadow-[0_12px_32px_-8px_rgba(37,99,235,0.65)]">
                  <img
                    src={PROFILE.avatar}
                    alt={PROFILE.fullName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="absolute -bottom-2 -right-2 rounded-full bg-blue-600 px-2.5 py-0.5 text-[10px] font-mono-tech font-semibold text-white shadow-lg">
                  ID / EN
                </span>
              </div>

              <div className="space-y-2.5 min-w-0">
                <div>
                  <h3 className="text-lg font-bold text-white">{PROFILE.fullName}</h3>
                  <p className="text-xs font-mono-tech text-blue-300">
                    {PROFILE.role[lang]}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed">
                  {PROFILE.bio[lang]}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-slate-300">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-2.5 py-1">
                    <GraduationCap className="w-3.5 h-3.5 text-blue-400" />
                    PoliMedia Jakarta · {PROFILE.education.gpa}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-2.5 py-1">
                    <MapPin className="w-3.5 h-3.5 text-blue-400" />
                    Jakarta Timur
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-2.5 py-1">
                    <Award className="w-3.5 h-3.5 text-blue-400" />
                    Google Skillshop 2025
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Combined KPI Column (MPL ID S17 + S18 + Viral + SG8) */}
          <div className="lg:col-span-5 lg:pl-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {t.kpis.map((kpi, idx) => (
              <motion.div
                key={kpi.value}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-card rounded-2xl p-4 sm:p-5 lg:text-right border-blue-400/20 hover:border-blue-400/50 transition-colors"
              >
                <div className="font-mono-tech text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r from-white via-blue-100 to-blue-300 bg-clip-text text-transparent">
                  {kpi.value}
                </div>
                <p className="mt-1 text-xs sm:text-sm text-slate-300/85 leading-snug">
                  {kpi.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Interactive MPL ID S17 vs S18 Cross-Platform Insights Comparison Panel */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55 }}
          className="mt-14 glass-card rounded-3xl p-5 sm:p-7 lg:p-8 border-blue-400/25 shadow-[0_24px_70px_-20px_rgba(37,99,235,0.35)]"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-white/10">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono-tech uppercase tracking-[0.2em] text-blue-400">
                <BarChart3 className="w-3.5 h-3.5" />
                <span>VERIFIED PERFORMANCE COMPARISON · S17 VS S18</span>
              </div>
              <h3 className="font-serif-display text-3xl sm:text-4xl text-white">
                {t.compareTitle}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300/85 max-w-2xl">
                {t.compareSub}
              </p>
            </div>

            {/* Platform Filter Pills */}
            <div className="flex flex-wrap lg:justify-end gap-2 shrink-0">
              {MPL_COMPARISON.map((item) => {
                const active = item.id === platformId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPlatformId(item.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-[0_8px_22px_-6px_rgba(37,99,235,0.8)]'
                        : 'bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeData.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              {/* Left: Side-by-side Season Snapshot Cards */}
              <div className="lg:col-span-5 space-y-3.5">
                <div className="grid grid-cols-2 gap-3">
                  {/* MPL ID S17 Card */}
                  <div className="rounded-2xl bg-gradient-to-br from-blue-600/20 to-[#060C1D] border border-blue-400/35 p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-tech font-bold text-blue-300">
                        <span className="w-2 h-2 rounded-full bg-blue-400" />
                        MPL ID S17
                      </span>
                      <span className="text-[10px] font-mono-tech text-slate-400">
                        {activeData.s17.posts} posts
                      </span>
                    </div>
                    <div className="font-mono-tech text-2xl sm:text-3xl font-bold text-white">
                      {activeData.s17.views}
                    </div>
                    <p className="text-[11px] text-slate-300">
                      Impressions · Reach{' '}
                      <strong className="text-blue-200">{activeData.s17.reach}</strong>
                    </p>
                    <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono-tech">
                      <span className="text-slate-400">Eng: {activeData.s17.engagement}</span>
                      <span className="text-blue-300 font-semibold">ER {activeData.s17.er}</span>
                    </div>
                  </div>

                  {/* MPL ID S18 Card */}
                  <div className="rounded-2xl bg-gradient-to-br from-cyan-500/20 to-[#060C1D] border border-cyan-400/35 p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-tech font-bold text-cyan-300">
                        <span className="w-2 h-2 rounded-full bg-cyan-400" />
                        MPL ID S18
                      </span>
                      <span className="text-[10px] font-mono-tech text-slate-400">
                        {activeData.s18.posts} posts
                      </span>
                    </div>
                    <div className="font-mono-tech text-2xl sm:text-3xl font-bold text-white">
                      {activeData.s18.views}
                    </div>
                    <p className="text-[11px] text-slate-300">
                      Views · Reach{' '}
                      <strong className="text-cyan-200">{activeData.s18.reach}</strong>
                    </p>
                    <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono-tech">
                      <span className="text-slate-400">Eng: {activeData.s18.engagement}</span>
                      <span className="text-cyan-300 font-semibold">ER {activeData.s18.er}</span>
                    </div>
                  </div>
                </div>

                {/* Key Insight Takeaway Callout */}
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center shrink-0 mt-0.5">
                    <TrendingUp className="w-4 h-4 text-blue-300" />
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {activeData.highlight[lang]}
                  </p>
                </div>
              </div>

              {/* Right: Dual Visual Comparison Bars */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-end gap-5 text-[11px] font-mono-tech text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-gradient-to-r from-blue-600 to-blue-400" />
                    MPL ID S17
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-gradient-to-r from-cyan-500 to-sky-300" />
                    MPL ID S18
                  </span>
                </div>

                <div className="space-y-4">
                  {metricsRows.map((row) => {
                    const maxVal = Math.max(row.s17Val, row.s18Val, 1);
                    const s17Pct = Math.max(12, Math.round((row.s17Val / maxVal) * 100));
                    const s18Pct = Math.max(12, Math.round((row.s18Val / maxVal) * 100));
                    const s18Higher = row.s18Val >= row.s17Val;

                    return (
                      <div key={row.label} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-slate-200">{row.label}</span>
                          <div className="flex items-center gap-3 font-mono-tech text-[11px]">
                            <span className="text-blue-300">S17: {row.s17Label}</span>
                            <span className="text-slate-600">|</span>
                            <span
                              className={
                                s18Higher ? 'text-emerald-300 font-semibold' : 'text-cyan-300'
                              }
                            >
                              S18: {row.s18Label}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <div className="h-2.5 rounded-full bg-white/[0.06] overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${s17Pct}%` }}
                              transition={{ duration: 0.55 }}
                              className="h-full rounded-full bg-gradient-to-r from-blue-700 via-blue-500 to-blue-400"
                            />
                          </div>
                          <div className="h-2.5 rounded-full bg-white/[0.06] overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${s18Pct}%` }}
                              transition={{ duration: 0.6, delay: 0.05 }}
                              className="h-full rounded-full bg-gradient-to-r from-cyan-600 via-cyan-400 to-sky-300"
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
