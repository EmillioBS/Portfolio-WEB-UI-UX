import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BadgeCheck,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Flame,
  Heart,
  MessageCircle,
  Send,
  Sparkles,
  Tv,
  Truck,
} from 'lucide-react';
import { Lang, MOBILE_CHANNELS, UI_COPY } from '../data/portfolioData';
import { VisualArchiveGallery } from './VisualArchiveGallery';

interface PlaygroundMobileSectionProps {
  lang: Lang;
  onSelectProject: (projectId: string) => void;
}

const STRIP_TOP = [
  '/assets/work/mpl-s18-wrapped-1.webp',
  '/assets/work/mpl-derbi-internasional.webp',
  '/assets/work/msc-wildcard-day1.webp',
  '/assets/work/emtek-soundrenaline.webp',
  '/assets/work/sg8-reel-solusi.webp',
  '/assets/work/sera-trac-makassar-2.webp',
  '/assets/work/ewc-queens-mwi.webp',
];

const STRIP_BOTTOM = [
  '/assets/work/mpl-s18-wrapped-5.webp',
  '/assets/work/msc-malaysian-curse.webp',
  '/assets/work/sg8-ai-hq.webp',
  '/assets/work/pedjuang-pertamax.webp',
  '/assets/work/mpl-champions-milestone.webp',
  '/assets/work/sera-trac-bus-livery-1.webp',
  '/assets/work/emtek-ob-herbal-lframe.webp',
];

type LabTab = 'ai' | 'viral' | 'vidio' | 'fleet';

export const PlaygroundMobileSection: React.FC<PlaygroundMobileSectionProps> = ({
  lang,
  onSelectProject,
}) => {
  const t = UI_COPY[lang].projectShowcase;
  const [channelIdx, setChannelIdx] = useState(0);
  const [postIdx, setPostIdx] = useState(0);
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});
  const [savedPosts, setSavedPosts] = useState<Record<string, boolean>>({});
  const [labTab, setLabTab] = useState<LabTab>('ai');
  const [vidioFormat, setVidioFormat] = useState<'lframe' | 'banner'>('lframe');
  const [fleetView, setFleetView] = useState<'livery' | 'logo'>('livery');

  const channel = MOBILE_CHANNELS[channelIdx];
  const post = channel.posts[postIdx] || channel.posts[0];
  const postKey = `${channel.id}-${postIdx}`;
  const isLiked = Boolean(likedPosts[postKey]);
  const isSaved = Boolean(savedPosts[postKey]);

  const switchChannel = (idx: number) => {
    setChannelIdx(idx);
    setPostIdx(0);
  };

  return (
    <section
      id="project"
      className="relative py-24 sm:py-32 bg-gradient-to-b from-[#050914] via-[#0B1E4E] to-[#04060C] overflow-x-clip border-t border-blue-400/15 scroll-mt-16"
    >
      {/* Ambient radial glow */}
      <div className="pointer-events-none absolute top-28 left-1/2 -translate-x-1/2 w-[720px] h-[520px] rounded-full bg-blue-500/25 blur-[140px]" />

      {/* Part A: "Every story, in your pocket." (Video Frames 00:23 - 00:24) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-blue-200/25 px-3.5 py-1 text-[11px] font-mono-tech uppercase tracking-[0.2em] text-blue-100">
          <Sparkles className="w-3.5 h-3.5 text-blue-300" />
          {t.eyebrow}
        </span>

        <h2 className="mt-4 font-serif-display text-4xl sm:text-6xl lg:text-7xl text-white leading-[0.98]">
          {t.titlePrefix}{' '}
          <span className="italic bg-gradient-to-r from-blue-200 via-white to-sky-300 bg-clip-text text-transparent">
            {t.titleItalic}
          </span>
        </h2>

        <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-blue-100/85 leading-relaxed">
          {t.subtitle}
        </p>

        {/* Interactive Channel Switcher Pills */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
          {MOBILE_CHANNELS.map((ch, idx) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => switchChannel(idx)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                idx === channelIdx
                  ? 'bg-white text-[#071538] font-bold shadow-[0_10px_28px_rgba(0,0,0,0.35)]'
                  : 'bg-[#040814]/65 text-blue-100 border border-white/15 hover:bg-[#040814]/90'
              }`}
            >
              {ch.handle}
            </button>
          ))}
        </div>
      </div>

      {/* Center iPhone Frame flanked by Dual Moving Background Strips (exact video frame 00:24) */}
      <div className="relative mt-10 sm:mt-14 py-6 flex items-center justify-center overflow-x-clip">
        {/* Background Marquee Strips (tightly clipped so viewport never horizontally scrolls) */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 space-y-4 opacity-55 overflow-hidden">
          <div className="flex w-max gap-4 animate-marquee-left">
            {[...STRIP_TOP, ...STRIP_TOP].map((src, i) => (
              <div
                key={`t-${i}`}
                className="w-44 sm:w-56 h-28 sm:h-36 rounded-2xl overflow-hidden border border-white/15 bg-[#060C1E] shadow-xl shrink-0"
              >
                <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" />
              </div>
            ))}
          </div>
          <div className="flex w-max gap-4 animate-marquee-right">
            {[...STRIP_BOTTOM, ...STRIP_BOTTOM].map((src, i) => (
              <div
                key={`b-${i}`}
                className="w-44 sm:w-56 h-28 sm:h-36 rounded-2xl overflow-hidden border border-white/15 bg-[#060C1E] shadow-xl shrink-0"
              >
                <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" />
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Phone Mockup */}
        <div className="relative z-20 w-[306px] sm:w-[332px] rounded-[46px] p-2.5 bg-gradient-to-b from-slate-700 via-slate-900 to-black shadow-[0_32px_90px_rgba(0,0,0,0.88),0_0_55px_-10px_rgba(59,130,246,0.6)] border border-white/20">
          {/* Dynamic Island */}
          <div className="absolute top-5 left-1/2 -translate-x-1/2 z-30 w-24 h-6 rounded-full bg-black border border-white/10 flex items-center justify-end pr-2.5">
            <span className="w-2 h-2 rounded-full bg-blue-950 ring-1 ring-blue-500/40" />
          </div>

          <div className="relative rounded-[36px] overflow-hidden bg-[#050811] text-left">
            {/* Phone Header Bar */}
            <div className="pt-11 pb-3 px-4 flex items-center justify-between border-b border-white/10 bg-[#070C1A]">
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={`w-8 h-8 rounded-full bg-gradient-to-tr ${channel.accent} p-[2px] shrink-0`}
                >
                  <div className="w-full h-full rounded-full bg-[#060B18] flex items-center justify-center text-[10px] font-bold text-white">
                    {channel.name.slice(0, 2).toUpperCase()}
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-bold text-white truncate">
                      {channel.handle}
                    </span>
                    {channel.verified && (
                      <BadgeCheck className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    )}
                  </div>
                  <span className="block text-[10px] font-mono-tech text-blue-300">
                    {channel.followers}
                  </span>
                </div>
              </div>
              <span className="rounded-full bg-blue-600/25 border border-blue-400/35 px-2.5 py-0.5 text-[10px] font-mono-tech text-blue-200">
                {post.format}
              </span>
            </div>

            {/* Interactive Vertical Artwork Screen */}
            <div className="relative aspect-[4/5] w-full bg-black overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={post.image}
                  src={post.image}
                  alt={post.title}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  onDoubleClick={() =>
                    setLikedPosts((prev) => ({ ...prev, [postKey]: true }))
                  }
                  className="w-full h-full object-cover cursor-pointer select-none"
                />
              </AnimatePresence>

              {/* Progress bars at top */}
              <div className="absolute top-2.5 inset-x-3 flex gap-1.5 z-20">
                {channel.posts.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setPostIdx(i)}
                    aria-label={`Post ${i + 1}`}
                    className={`h-1 flex-1 rounded-full transition-all cursor-pointer ${
                      i === postIdx ? 'bg-blue-400' : 'bg-white/35 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>

              {/* Tap Prev / Next buttons inside screen */}
              <button
                type="button"
                onClick={() =>
                  setPostIdx(
                    (p) => (p - 1 + channel.posts.length) % channel.posts.length
                  )
                }
                className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-blue-600 text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setPostIdx((p) => (p + 1) % channel.posts.length)}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-blue-600 text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Next slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Reach Overlay Pill */}
              <div className="absolute bottom-2.5 right-2.5 rounded-full bg-black/75 backdrop-blur-md border border-blue-400/35 px-2.5 py-1 text-[10px] font-mono-tech text-blue-200">
                Reach: {post.reach}
              </div>
            </div>

            {/* Phone Interactive Action Bar & Caption */}
            <div className="p-4 bg-[#070C1A] space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() =>
                      setLikedPosts((prev) => ({ ...prev, [postKey]: !prev[postKey] }))
                    }
                    className={`inline-flex items-center gap-1 text-xs font-semibold transition-transform active:scale-125 cursor-pointer ${
                      isLiked ? 'text-rose-400' : 'text-slate-200 hover:text-white'
                    }`}
                    aria-label="Like post"
                  >
                    <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-400' : ''}`} />
                    <span className="font-mono-tech text-[11px]">{post.likes}</span>
                  </button>
                  <MessageCircle className="w-4 h-4 text-slate-300" />
                  <Send className="w-4 h-4 text-slate-300" />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setSavedPosts((prev) => ({ ...prev, [postKey]: !prev[postKey] }))
                  }
                  className="text-slate-200 hover:text-blue-300 cursor-pointer"
                  aria-label="Save post"
                >
                  <Bookmark
                    className={`w-4 h-4 ${isSaved ? 'fill-blue-400 text-blue-400' : ''}`}
                  />
                </button>
              </div>

              <div className="text-xs leading-relaxed text-slate-300 min-h-[54px]">
                <span className="font-bold text-white mr-1.5">{channel.handle}</span>
                {post.caption[lang]}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Part B: Interactive Creative Exploration Lab */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="glass-card rounded-3xl p-5 sm:p-8 border-blue-400/25">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-white/10">
            <div>
              <span className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-blue-400">
                PROJECT BREAKDOWN & LAB
              </span>
              <h3 className="mt-1 font-serif-display text-3xl sm:text-4xl text-white">
                {t.labTitle}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-300 max-w-2xl">
                {t.labSub}
              </p>
            </div>

            {/* Lab Experiment Tabs */}
            <div className="flex flex-wrap lg:justify-end items-center gap-2 shrink-0">
              {[
                { id: 'ai' as LabTab, icon: Cpu, label: 'AI × Photoshop' },
                { id: 'viral' as LabTab, icon: Flame, label: 'Viral Hook Lab' },
                { id: 'vidio' as LabTab, icon: Tv, label: 'Vidio OTT Ad' },
                { id: 'fleet' as LabTab, icon: Truck, label: 'Logo & Fleet' },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = labTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setLabTab(tab.id)}
                    className={`shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-blue-600 text-white shadow-[0_8px_24px_-4px_rgba(37,99,235,0.75)]'
                        : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6">
            <AnimatePresence mode="wait">
              {labTab === 'ai' && (
                <motion.div
                  key="ai"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
                >
                  <div className="lg:col-span-5 space-y-3">
                    <span className="inline-block rounded-full bg-blue-500/20 border border-blue-400/30 px-3 py-1 text-[11px] font-mono-tech text-blue-200">
                      SG8 GROUP · HYBRID PIPELINE
                    </span>
                    <h4 className="text-xl sm:text-2xl font-bold text-white">
                      {lang === 'id'
                        ? 'Generasi AI + Finishing Presisi Adobe Photoshop'
                        : 'AI Generation + Precision Adobe Photoshop Finishing'}
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {lang === 'id'
                        ? 'Menggabungkan kecepatan eksplorasi visual AI dengan compositing, koreksi warna korporat, dan tipografi manual di Photoshop — membantu melahirkan 75 dari 117 desain tayang SG8 Group.'
                        : 'Combining rapid AI art exploration with manual compositing, corporate blue grading, and crisp logo integration in Photoshop — powering 75 of 117 published SG8 Group visuals.'}
                    </p>
                    <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                      <div className="rounded-xl bg-white/5 p-3 border border-white/10">
                        <div className="font-mono-tech text-sm font-bold text-blue-300">01</div>
                        <div className="text-[11px] text-slate-300 mt-0.5">Style Prompt</div>
                      </div>
                      <div className="rounded-xl bg-white/5 p-3 border border-white/10">
                        <div className="font-mono-tech text-sm font-bold text-blue-300">02</div>
                        <div className="text-[11px] text-slate-300 mt-0.5">PS Composite</div>
                      </div>
                      <div className="rounded-xl bg-white/5 p-3 border border-white/10">
                        <div className="font-mono-tech text-sm font-bold text-blue-300">03</div>
                        <div className="text-[11px] text-slate-300 mt-0.5">Brand Polish</div>
                      </div>
                    </div>
                  </div>
                  <div className="lg:col-span-7 grid grid-cols-2 gap-3">
                    {[
                      '/assets/work/sg8-ai-hq.webp',
                      '/assets/work/sg8-ai-team.webp',
                      '/assets/work/sg8-ai-office.webp',
                      '/assets/work/sg8-ai-delivery.webp',
                    ].map((src) => (
                      <div
                        key={src}
                        className="rounded-2xl overflow-hidden border border-blue-400/20 bg-black aspect-[16/9]"
                      >
                        <img
                          src={src}
                          alt="SG8 AI Photoshop exploration"
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {labTab === 'viral' && (
                <motion.div
                  key="viral"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
                >
                  <div className="lg:col-span-7 space-y-4">
                    <span className="inline-block rounded-full bg-rose-500/20 border border-rose-400/30 px-3 py-1 text-[11px] font-mono-tech text-rose-200">
                      @PODCAST_PEDJUANG · VERIFIED 90-DAY INSIGHTS
                    </span>
                    <h4 className="text-xl sm:text-2xl font-bold text-white">
                      {lang === 'id'
                        ? 'Bedah Format "Breaking News Political Meme" (8,085,525 Views)'
                        : 'Dissecting "Breaking News Political Meme" (8,085,525 Views)'}
                    </h4>
                    <div className="space-y-3">
                      {[
                        {
                          label: lang === 'id' ? 'Non-Follower Reach Ratio' : 'Non-Follower Reach Ratio',
                          pct: 87.6,
                          val: '87.6%',
                        },
                        {
                          label: lang === 'id' ? 'Distribusi Format Reels' : 'Reels Format Distribution',
                          pct: 99.4,
                          val: '99.4%',
                        },
                        {
                          label: lang === 'id' ? 'Pertumbuhan Followers (+9K / 1 Kuartal)' : 'Quarterly Follower Growth (+9K)',
                          pct: 78,
                          val: '+25%',
                        },
                      ].map((bar) => (
                        <div key={bar.label} className="space-y-1.5">
                          <div className="flex justify-between text-xs">
                            <span className="text-slate-300">{bar.label}</span>
                            <span className="font-mono-tech font-bold text-blue-300">
                              {bar.val}
                            </span>
                          </div>
                          <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${bar.pct}%` }}
                              transition={{ duration: 0.7 }}
                              className="h-full rounded-full bg-gradient-to-r from-blue-600 to-sky-400"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="lg:col-span-5 flex items-center justify-center gap-3">
                    <img
                      src="/assets/work/pedjuang-viral-cover.webp"
                      alt="Breaking News Political Meme"
                      className="w-1/2 max-w-[175px] rounded-2xl border border-white/15 shadow-2xl"
                      loading="lazy"
                    />
                    <img
                      src="/assets/work/pedjuang-insights-8m.webp"
                      alt="Instagram Insights 8.08M views"
                      className="w-1/2 max-w-[175px] rounded-2xl border border-blue-400/40 shadow-2xl"
                      loading="lazy"
                    />
                  </div>
                </motion.div>
              )}

              {labTab === 'vidio' && (
                <motion.div
                  key="vidio"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
                >
                  <div className="lg:col-span-5 space-y-4">
                    <span className="inline-block rounded-full bg-blue-500/20 border border-blue-400/30 px-3 py-1 text-[11px] font-mono-tech text-blue-200">
                      EMTEK DIGITAL · VIDIO & KLY AD SPEC
                    </span>
                    <h4 className="text-xl sm:text-2xl font-bold text-white">
                      {lang === 'id'
                        ? 'Simulator Format Iklan OTT & Portal Berita'
                        : 'OTT L-Frame & Digital Portal Ad Preview'}
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {lang === 'id'
                        ? 'Bandingkan penempatan iklan OTT Vidio (L-Frame + Ticker Tape untuk OB Herbal) dengan display banner portal KLY (Soundrenaline).'
                        : 'Toggle between Vidio OTT L-Frame + ticker tape placements (OB Herbal) and high-contrast KLY portal display banners (Soundrenaline).'}
                    </p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setVidioFormat('lframe')}
                        className={`rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer transition-all ${
                          vidioFormat === 'lframe'
                            ? 'bg-blue-600 text-white'
                            : 'bg-white/5 text-slate-300 border border-white/10'
                        }`}
                      >
                        Vidio L-Frame (OB Herbal)
                      </button>
                      <button
                        type="button"
                        onClick={() => setVidioFormat('banner')}
                        className={`rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer transition-all ${
                          vidioFormat === 'banner'
                            ? 'bg-blue-600 text-white'
                            : 'bg-white/5 text-slate-300 border border-white/10'
                        }`}
                      >
                        KLY Key Visual (Soundrenaline)
                      </button>
                    </div>
                  </div>
                  <div className="lg:col-span-7">
                    <div className="rounded-2xl overflow-hidden border border-blue-400/30 bg-black shadow-2xl aspect-[16/9]">
                      <img
                        src={
                          vidioFormat === 'lframe'
                            ? '/assets/work/emtek-ob-herbal-lframe.webp'
                            : '/assets/work/emtek-soundrenaline.webp'
                        }
                        alt="Emtek Digital Ad Preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {labTab === 'fleet' && (
                <motion.div
                  key="fleet"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
                >
                  <div className="lg:col-span-5 space-y-4">
                    <span className="inline-block rounded-full bg-sky-500/20 border border-sky-400/30 px-3 py-1 text-[11px] font-mono-tech text-sky-200">
                      PT SERASI AUTORAYA (SERA) · MEMBER OF ASTRA
                    </span>
                    <h4 className="text-xl sm:text-2xl font-bold text-white">
                      {lang === 'id'
                        ? 'Spesifikasi Livery Armada TRAC Bus & Logo HUT ke-16 SELOG'
                        : 'TRAC Bus Technical Livery & SELOG 16th Anniversary Mark'}
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {lang === 'id'
                        ? 'Eksplorasi presisi identitas fisik: mulai dari manual proporsi livery kendaraan TRAC Bus hingga perancangan logo resmi ulang tahun ke-16 SELOG "Build The Future".'
                        : 'Physical identity craft: technical fleet livery specification books for TRAC Bus alongside SELOG’s official 16th Anniversary "Build The Future" logo.'}
                    </p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setFleetView('livery')}
                        className={`rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer transition-all ${
                          fleetView === 'livery'
                            ? 'bg-blue-600 text-white'
                            : 'bg-white/5 text-slate-300 border border-white/10'
                        }`}
                      >
                        TRAC Bus Livery Spec
                      </button>
                      <button
                        type="button"
                        onClick={() => setFleetView('logo')}
                        className={`rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer transition-all ${
                          fleetView === 'logo'
                            ? 'bg-blue-600 text-white'
                            : 'bg-white/5 text-slate-300 border border-white/10'
                        }`}
                      >
                        SELOG 16th Logo
                      </button>
                    </div>
                  </div>
                  <div className="lg:col-span-7 flex justify-center">
                    <div className="rounded-2xl overflow-hidden border border-blue-400/30 bg-white/5 shadow-2xl max-h-[320px] w-full flex items-center justify-center">
                      <img
                        src={
                          fleetView === 'livery'
                            ? '/assets/work/sera-trac-bus-livery-1.webp'
                            : '/assets/work/sera-selog-16th.webp'
                        }
                        alt="SERA Astra Brand Exploration"
                        className="max-h-[320px] w-full object-contain bg-[#091229]"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Part C: Complete Visual Archive — ALL 155 Real Portfolio Artworks */}
      <VisualArchiveGallery lang={lang} onOpenProject={onSelectProject} />
    </section>
  );
};
