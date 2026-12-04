import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X, Download, Mail, Linkedin } from 'lucide-react';
import { Lang, PROFILE, UI_COPY } from '../data/portfolioData';

interface NavbarProps {
  lang: Lang;
  onToggleLang: (lang: Lang) => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onToggleLang, activeSection }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = UI_COPY[lang].nav;

  // Strict 1-to-1 top-to-bottom page order so scrolling moves left-to-right smoothly
  const navItems = [
    { id: 'home', label: t.home },
    { id: 'work', label: t.work },
    { id: 'project', label: t.project },
    { id: 'about', label: t.about },
    { id: 'cv', label: t.cv },
    { id: 'notes', label: t.notes },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-2.5 sm:py-3' : 'py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          {/* 1. Logo / Home with Profile Icon */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="group flex items-center gap-2.5 rounded-full glass-pill pl-1.5 pr-3.5 py-1.5 transition-all hover:border-blue-400/40"
            aria-label="Emillio Home"
          >
            <div className="relative w-8 h-8 rounded-full overflow-hidden ring-2 ring-blue-500/60 group-hover:ring-blue-400 transition-all shrink-0">
              <img
                src={PROFILE.avatar}
                alt={PROFILE.fullName}
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#070B17]" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-sm font-bold tracking-tight text-white">
                {PROFILE.shortName}
              </span>
              <span className="text-[10px] font-mono-tech text-blue-300/80 hidden sm:block">
                Strategist
              </span>
            </div>
          </a>

          {/* Center Floating Pill Nav (Desktop — matches video layout) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 rounded-full glass-pill p-1.5"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative px-4 py-1.5 text-xs font-medium rounded-full transition-colors ${
                    isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.55)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Action Cluster: Lang Toggle + Contact / Hire Me CTA + Mobile Menu */}
          <div className="flex items-center gap-2">
            <div
              className="flex items-center rounded-full glass-pill p-1 text-[11px] font-mono-tech"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => onToggleLang('id')}
                className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                  lang === 'id'
                    ? 'bg-blue-600 text-white font-semibold shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                  lang === 'en'
                    ? 'bg-blue-600 text-white font-semibold shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-sky-500 px-4 py-2 text-xs font-semibold text-white shadow-[0_8px_24px_-6px_rgba(37,99,235,0.75)] hover:brightness-110 active:scale-[0.98] transition-all"
            >
              <span>{t.hireMe}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full glass-pill text-white hover:border-blue-400/50 transition-colors cursor-pointer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 lg:hidden bg-[#04060C]/95 backdrop-blur-2xl pt-24 pb-8 px-6 flex flex-col justify-between overflow-y-auto"
          >
            <div className="space-y-2">
              <p className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-blue-400/90 mb-4">
                Navigation
              </p>
              {[...navItems, { id: 'contact', label: t.hireMe }].map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex items-center justify-between py-3.5 px-4 rounded-2xl border transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-600/25 to-blue-500/10 border-blue-500/40 text-white'
                        : 'border-white/5 text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono-tech text-blue-400">
                        0{idx + 1}
                      </span>
                      <span className="font-serif-display text-2xl tracking-wide">
                        {item.label}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-blue-400" />
                  </motion.a>
                );
              })}
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
              <a
                href={PROFILE.cvPdf}
                download
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-blue-600 text-white text-sm font-semibold shadow-lg shadow-blue-600/30"
              >
                <Download className="w-4 h-4" />
                {lang === 'id' ? 'Download CV (PDF)' : 'Download Official CV (PDF)'}
              </a>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-200"
                >
                  <Mail className="w-3.5 h-3.5 text-blue-400" />
                  Email
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-200"
                >
                  <Linkedin className="w-3.5 h-3.5 text-blue-400" />
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
