import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Briefcase,
  ArrowRight,
  Download,
  GraduationCap,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Sparkles,
  User,
} from 'lucide-react';
import { PROFILE, type Language } from '../data/portfolio';
import { TypingText } from './TypingText';

interface HeroProps {
  language: Language;
  onHireClick: () => void;
  onDownloadCvClick: () => void;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function Hero({ language, onHireClick, onDownloadCvClick }: HeroProps) {
  const [portraitMode, setPortraitMode] = useState<'sketch' | 'photo'>('sketch');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 6, y: px * 6 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden"
    >
      {/* Ultra-subtle editorial dot background fading cleanly to white */}
      <div
        className="pointer-events-none absolute inset-0 editorial-paper opacity-70"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 45%, #000 40%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 70% at 50% 45%, #000 40%, transparent 100%)',
        }}
      />

      <div className="relative mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Faithful to reference hierarchy */}
          <div className="lg:col-span-7">
            {/* Availability Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="mb-7 inline-flex items-center gap-2 rounded-full bg-neutral-100 border border-neutral-200/70 px-3.5 py-1.5 text-[12.5px] font-medium text-neutral-800"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              <span>{PROFILE.availability[language]}</span>
            </motion.div>

            {/* Bold Sans Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT }}
              className="text-[42px] sm:text-[56px] lg:text-[64px] font-bold tracking-[-0.035em] leading-[1.06] text-neutral-950"
            >
              Hi, I&apos;m {PROFILE.name.split(' ').slice(0, 2).join(' ')}
              <br />
              <span className="text-neutral-950">
                {PROFILE.name.split(' ').slice(2).join(' ')}
              </span>
            </motion.h1>

            {/* Editorial Serif Typing Line with blinking cursor */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: EASE_OUT }}
              className="mt-4 min-h-[46px] sm:min-h-[58px] font-serif text-[32px] sm:text-[42px] lg:text-[46px] leading-[1.15] text-neutral-900 tracking-[-0.01em]"
            >
              <TypingText words={PROFILE.heroRoles[language]} />
            </motion.div>

            {/* Concise Intro combining both CVs */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.26, ease: EASE_OUT }}
              className="mt-5 max-w-[540px] text-[15px] sm:text-[15.5px] leading-[1.7] text-neutral-600"
            >
              {PROFILE.heroIntro[language]}
            </motion.p>

            {/* Metadata Row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34, ease: EASE_OUT }}
              className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[13.5px] font-medium text-neutral-800"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-neutral-900 stroke-[2]" />
                {PROFILE.locationShort}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="h-4 w-4 text-neutral-900 stroke-[2]" />
                IPK {PROFILE.gpa}/{PROFILE.gpaMax}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="h-4 w-4 text-neutral-900 stroke-[2]" />
                {language === 'id' ? 'Siap Berkolaborasi' : 'Available Now'}
              </span>
            </motion.div>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42, ease: EASE_OUT }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                onClick={onHireClick}
                className="group inline-flex items-center gap-2 rounded-xl bg-neutral-950 px-5 py-3 text-[13.5px] font-semibold text-white shadow-[0_8px_20px_rgba(10,10,10,0.16)] transition-colors hover:bg-neutral-800 cursor-pointer"
              >
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                {language === 'id' ? 'Hubungi Saya' : 'Hire Me'}
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                onClick={onDownloadCvClick}
                className="inline-flex items-center gap-2 rounded-xl border border-neutral-900 bg-white px-5 py-3 text-[13.5px] font-semibold text-neutral-950 transition-colors hover:bg-neutral-50 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                {language === 'id' ? 'Lihat & Unduh CV' : 'Download CV'}
              </motion.button>
            </motion.div>

            {/* Hairline Divider */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.5, ease: EASE_OUT }}
              style={{ originX: 0 }}
              className="mt-9 mb-6 h-px w-full max-w-[460px] bg-neutral-200"
            />

            {/* Social Follow Row */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.56, ease: EASE_OUT }}
              className="flex flex-wrap items-center gap-4 text-[13.5px] text-neutral-700"
            >
              <span className="font-medium text-neutral-800">
                {language === 'id' ? 'Terhubung:' : 'Follow me:'}
              </span>
              <div className="flex items-center gap-2">
                {[
                  {
                    href: `https://wa.me/${PROFILE.whatsapp}`,
                    label: 'WhatsApp',
                    icon: MessageCircle,
                  },
                  {
                    href: `mailto:${PROFILE.email}`,
                    label: 'Email',
                    icon: Mail,
                  },
                  {
                    href: 'https://github.com/',
                    label: 'GitHub',
                    icon: Github,
                  },
                  {
                    href: 'https://www.linkedin.com/in/muhammad-hanif-b83a3640a?utm_source=share_via&utm_content=profile&utm_medium=member_android',
                    label: 'LinkedIn',
                    icon: Linkedin,
                  },
                ].map((social) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target={social.href.startsWith('http') ? '_blank' : undefined}
                      rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                      aria-label={social.label}
                      title={social.label}
                      whileHover={{ y: -2, scale: 1.08 }}
                      whileTap={{ scale: 0.94 }}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-transparent text-neutral-800 transition-colors hover:border-neutral-200 hover:bg-neutral-100 hover:text-neutral-950"
                    >
                      <Icon className="h-[18px] w-[18px] stroke-[1.9]" />
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Right Column — Minimalist Sketch Portrait + Optional Real Photo Toggle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: EASE_OUT }}
            className="lg:col-span-5 flex flex-col items-center lg:items-end"
          >
            <div
              onMouseMove={handlePointerMove}
              onMouseLeave={resetTilt}
              className="relative w-full max-w-[390px]"
              style={{ perspective: 1000 }}
            >
              <motion.div
                animate={{
                  rotateX: tilt.x,
                  rotateY: tilt.y,
                  y: [0, -7, 0],
                }}
                transition={{
                  rotateX: { type: 'spring', stiffness: 220, damping: 20 },
                  rotateY: { type: 'spring', stiffness: 220, damping: 20 },
                  y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="relative aspect-[4/4.25] w-full overflow-hidden rounded-[28px] border border-neutral-200/80 bg-white shadow-[0_24px_60px_rgba(0,0,0,0.06)]"
              >
                <AnimatePresence mode="wait">
                  {portraitMode === 'sketch' ? (
                    <motion.img
                      key="sketch"
                      src="/images/hero-sketch.jpg"
                      alt="Minimalist ink illustration of Muhammad Hanif Hilmi coding at laptop"
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.35, ease: EASE_OUT }}
                      className="h-full w-full object-cover object-center sketch-blend"
                    />
                  ) : (
                    <motion.div
                      key="photo"
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.35, ease: EASE_OUT }}
                      className="flex h-full w-full items-end justify-center bg-gradient-to-b from-neutral-50 to-neutral-100/80"
                    >
                      <img
                        src="/images/hanif-formal.png"
                        alt="Muhammad Hanif Hilmi formal portrait"
                        className="h-[96%] w-full object-contain object-bottom drop-shadow-[0_12px_24px_rgba(0,0,0,0.10)]"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Minimal Art / Photo switcher pill inside frame */}
                <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 flex items-center gap-0.5 rounded-full border border-neutral-200/90 bg-white/90 p-1 shadow-sm backdrop-blur-md">
                  <button
                    type="button"
                    onClick={() => setPortraitMode('sketch')}
                    className={`flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                      portraitMode === 'sketch'
                        ? 'bg-neutral-950 text-white'
                        : 'text-neutral-600 hover:text-neutral-950'
                    }`}
                  >
                    <Sparkles className="h-3 w-3" />
                    Art
                  </button>
                  <button
                    type="button"
                    onClick={() => setPortraitMode('photo')}
                    className={`flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                      portraitMode === 'photo'
                        ? 'bg-neutral-950 text-white'
                        : 'text-neutral-600 hover:text-neutral-950'
                    }`}
                  >
                    <User className="h-3 w-3" />
                    {language === 'id' ? 'Foto' : 'Photo'}
                  </button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
