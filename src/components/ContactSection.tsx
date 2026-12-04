import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { Lang, PROFILE, UI_COPY } from '../data/portfolioData';

interface ContactSectionProps {
  lang: Lang;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ lang }) => {
  const t = UI_COPY[lang].contact;
  const [selectedIntent, setSelectedIntent] = useState<string>(t.intents[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const composedMessage = `Halo Emillio! Saya ${name || 'calon klien'} (${email || '-'}).\nTopik: ${selectedIntent}\n\n${brief || 'Ingin berdiskusi tentang peluang kolaborasi / pekerjaan.'}`;
  const waHref = `https://wa.me/${PROFILE.phoneRaw}?text=${encodeURIComponent(composedMessage)}`;
  const mailHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `[${selectedIntent}] Portfolio Inquiry from ${name || 'Visitor'}`
  )}&body=${encodeURIComponent(composedMessage)}`;

  return (
    <section
      id="contact"
      className="relative pt-28 sm:pt-32 pb-12 bg-contact-radiant overflow-x-clip scroll-mt-16"
    >
      {/* Radiant Blue-to-Black Atmos matching Video Frame 00:25 */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[840px] h-[420px] rounded-full bg-sky-300/20 blur-[140px]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block text-[11px] font-mono-tech uppercase tracking-[0.22em] text-blue-100/85">
          {t.eyebrow}
        </span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mt-4 font-serif-display text-5xl sm:text-7xl lg:text-[5.5rem] leading-[0.95] text-white tracking-tight"
        >
          {t.titlePrefix}{' '}
          <span className="italic text-blue-100 drop-shadow-[0_0_25px_rgba(147,197,253,0.45)]">
            {t.titleItalic}
          </span>
        </motion.h2>

        <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-blue-100/85 leading-relaxed">
          {t.subtitle}
        </p>

        {/* Quick Inquiry Intent Chips */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
          {t.intents.map((intent) => {
            const active = selectedIntent === intent;
            return (
              <button
                key={intent}
                type="button"
                onClick={() => setSelectedIntent(intent)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-white text-[#071538] font-bold shadow-lg'
                    : 'bg-[#040919]/45 text-blue-100 border border-white/20 hover:bg-[#040919]/70'
                }`}
              >
                {intent}
              </button>
            );
          })}
        </div>

        {/* Frosted Glass Form (exact structure of video frame 00:25) */}
        <div className="mt-8 max-w-xl mx-auto text-left">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="block text-[11px] font-mono-tech uppercase tracking-wider text-blue-100/80 mb-1.5 ml-1">
                  {lang === 'id' ? 'Nama' : 'Name'}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.namePlaceholder}
                  className="w-full rounded-2xl glass-input px-4 py-3.5 text-sm text-white placeholder:text-blue-100/55 transition-all"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono-tech uppercase tracking-wider text-blue-100/80 mb-1.5 ml-1">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.emailPlaceholder}
                  className="w-full rounded-2xl glass-input px-4 py-3.5 text-sm text-white placeholder:text-blue-100/55 transition-all"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono-tech uppercase tracking-wider text-blue-100/80 mb-1.5 ml-1">
                  {lang === 'id' ? 'Brief / Pesan' : 'What are we building?'}
                </label>
                <textarea
                  rows={4}
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  placeholder={t.briefPlaceholder}
                  className="w-full rounded-2xl glass-input px-4 py-3.5 text-sm text-white placeholder:text-blue-100/55 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#040712] hover:bg-white text-white hover:text-[#040712] font-semibold text-sm py-4 px-6 border border-white/20 shadow-[0_18px_40px_-10px_rgba(0,0,0,0.65)] active:scale-[0.99] transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{t.sendBtn}</span>
              </button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-3xl bg-[#050A18]/85 backdrop-blur-xl border border-blue-300/35 p-6 sm:p-8 text-center space-y-4 shadow-2xl"
            >
              <div className="w-12 h-12 rounded-full bg-blue-500/20 border border-blue-300/40 text-blue-200 mx-auto flex items-center justify-center">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="font-serif-display text-3xl text-white">
                {t.sentTitle}
              </h3>
              <p className="text-xs sm:text-sm text-blue-100/85 leading-relaxed">
                {t.sentDesc}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#03120B] font-bold text-xs sm:text-sm py-3 px-4 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{t.openWa}</span>
                </a>
                <a
                  href={mailHref}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm py-3 px-4 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>{t.openMail}</span>
                </a>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setBrief('');
                }}
                className="text-xs text-blue-300 hover:text-white underline underline-offset-4 cursor-pointer"
              >
                {t.reset}
              </button>
            </motion.div>
          )}
        </div>

        {/* Direct Contact Chips */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5 text-xs">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-full bg-[#040919]/65 hover:bg-[#040919] border border-white/20 px-4 py-2.5 text-white transition-all cursor-pointer"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-blue-300" />
            )}
            <span className="font-mono-tech">
              {copied ? t.copied : PROFILE.email}
            </span>
          </button>

          <a
            href={`https://wa.me/${PROFILE.phoneRaw}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#040919]/65 hover:bg-[#040919] border border-white/20 px-4 py-2.5 text-white transition-all"
          >
            <Phone className="w-3.5 h-3.5 text-blue-300" />
            <span className="font-mono-tech">{PROFILE.phoneDisplay}</span>
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#040919]/65 hover:bg-[#040919] border border-white/20 px-4 py-2.5 text-white transition-all"
          >
            <Linkedin className="w-3.5 h-3.5 text-blue-300" />
            <span>linkedin.com/in/emilliobs</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-blue-300" />
          </a>
        </div>
      </div>

      {/* Footer Bar */}
      <footer className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-100/75">
        <div className="flex items-center gap-3">
          <img
            src={PROFILE.avatar}
            alt={PROFILE.fullName}
            className="w-8 h-8 rounded-full object-cover ring-1 ring-blue-300/60"
          />
          <div>
            <p className="font-semibold text-white">{PROFILE.fullName}</p>
            <p className="inline-flex items-center gap-1 text-[11px] text-blue-200/75">
              <MapPin className="w-3 h-3" />
              {PROFILE.location}
            </p>
          </div>
        </div>

        <p className="font-mono-tech text-[11px] text-blue-100/70">
          © 2024—2026 Emillio Bintang · Creative Portfolio
        </p>

        <a
          href="#home"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#040919]/70 hover:bg-white text-blue-100 hover:text-[#040919] border border-white/20 px-3.5 py-1.5 text-xs font-medium transition-all"
        >
          <span>Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </a>
      </footer>
    </section>
  );
};
