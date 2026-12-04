import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  CheckCircle2,
  Download,
  ExternalLink,
  Globe,
  GraduationCap,
  Layers,
  Sparkles,
} from 'lucide-react';
import {
  EXPERIENCE,
  Lang,
  PROFILE,
  SKILLS,
  UI_COPY,
} from '../data/portfolioData';

interface CvSectionProps {
  lang: Lang;
}

type CvTab = 'all' | 'social' | 'design' | 'organization';

export const CvSection: React.FC<CvSectionProps> = ({ lang }) => {
  const [tab, setTab] = useState<CvTab>('all');
  const t = UI_COPY[lang].cv;

  const filteredExp = useMemo(() => {
    if (tab === 'all') return EXPERIENCE;
    return EXPERIENCE.filter((item) => item.group === tab);
  }, [tab]);

  return (
    <section
      id="cv"
      className="relative py-24 sm:py-32 bg-[#04060C] overflow-x-clip border-t border-blue-500/10 scroll-mt-16"
    >
      <div className="pointer-events-none absolute top-24 right-[-120px] w-[460px] h-[460px] rounded-full bg-blue-600/12 blur-[140px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Download Real CV PDF Button */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-2.5 max-w-2xl">
            <span className="inline-block text-[11px] font-mono-tech uppercase tracking-[0.22em] text-blue-400">
              {t.eyebrow}
            </span>
            <h2 className="font-serif-display text-4xl sm:text-6xl text-white leading-[0.98]">
              {t.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-300/85 leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.cvPdf}
              download="CV_Emillio_Social_Media_Content_Strategist.pdf"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-sky-500 px-5 py-3 text-xs sm:text-sm font-semibold text-white shadow-[0_12px_30px_-8px_rgba(37,99,235,0.75)] hover:brightness-110 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>{t.download}</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full glass-pill px-4 py-3 text-xs sm:text-sm font-medium text-blue-100 hover:border-blue-400/50 transition-all"
            >
              <span>LinkedIn</span>
              <ExternalLink className="w-3.5 h-3.5 text-blue-400" />
            </a>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-8">
          {(
            [
              { id: 'all', label: t.tabs.all },
              { id: 'social', label: t.tabs.social },
              { id: 'design', label: t.tabs.design },
              { id: 'organization', label: t.tabs.organization },
            ] as { id: CvTab; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                tab === item.id
                  ? 'bg-blue-600 text-white shadow-[0_8px_24px_-6px_rgba(37,99,235,0.8)]'
                  : 'bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left / Main: Experience Timeline */}
          <div className="lg:col-span-8 space-y-4">
            {filteredExp.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="glass-card rounded-2xl p-5 sm:p-6 hover:border-blue-400/40 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono-tech uppercase tracking-wider text-blue-300 bg-blue-500/15 border border-blue-400/25 rounded-full px-2.5 py-0.5">
                        <Briefcase className="w-3 h-3" />
                        {exp.group === 'social'
                          ? 'Content & Social'
                          : exp.group === 'design'
                            ? 'Design & Production'
                            : 'Organization'}
                      </span>
                      {exp.badge && (
                        <span className="text-[10px] font-mono-tech text-sky-200 bg-sky-500/15 border border-sky-400/25 rounded-full px-2.5 py-0.5">
                          {exp.badge[lang]}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 text-lg sm:text-xl font-bold text-white">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-medium text-blue-300">
                      {exp.company}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-mono-tech text-slate-400 bg-white/5 border border-white/10 rounded-full px-3 py-1 self-start">
                    {exp.period[lang]}
                  </span>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {exp.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300/90 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <span>{h[lang]}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>

          {/* Right Sidebar: Education, Skills Matrix, Languages & Certification */}
          <aside className="lg:col-span-4 space-y-5">
            {/* Education & Certification Card */}
            <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-5">
              <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-blue-300">
                <GraduationCap className="w-4 h-4" />
                <span>{t.eduTitle}</span>
              </div>

              <div className="space-y-1 pb-4 border-b border-white/10">
                <h3 className="text-base font-bold text-white">
                  {PROFILE.education.degree[lang]}
                </h3>
                <p className="text-sm text-blue-200">{PROFILE.education.school}</p>
                <div className="flex items-center justify-between pt-1 text-xs font-mono-tech text-slate-400">
                  <span>{PROFILE.education.period}</span>
                  <span className="text-blue-300 font-semibold">
                    {PROFILE.education.gpa}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4 text-blue-300" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {PROFILE.certification.title}
                  </p>
                  <p className="text-xs text-slate-400">
                    {PROFILE.certification.issuer} · {PROFILE.certification.year}
                  </p>
                </div>
              </div>
            </div>

            {/* Skills & Toolset */}
            <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-5">
              <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-blue-300">
                <Sparkles className="w-4 h-4" />
                <span>{t.skillsTitle}</span>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-white flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-blue-400" />
                  Content & Social Media
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SKILLS.strategy.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-blue-500/15 border border-blue-400/25 px-3 py-1 text-xs text-blue-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-white/10">
                <p className="text-xs font-semibold text-white">Video & Design</p>
                <div className="flex flex-wrap gap-1.5">
                  {SKILLS.production.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-white/10">
                <p className="text-xs font-semibold text-white flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-blue-400" />
                  {lang === 'id' ? 'Bahasa' : 'Languages'}
                </p>
                <div className="space-y-1.5">
                  {SKILLS.languages.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between text-xs"
                    >
                      <span className="text-slate-200 font-medium">{item.name}</span>
                      <span className="text-blue-300/90 font-mono-tech text-[11px]">
                        {item.level[lang]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
