import { motion } from 'framer-motion';
import { Home, UserSquare2, FolderOpen, Code2, Mail } from 'lucide-react';
import type { Language } from '../data/portfolio';

export type SectionId = 'home' | 'about' | 'projects' | 'services' | 'contact';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
  language: Language;
  onToggleLanguage: (lang: Language) => void;
}

const NAV_ITEMS: {
  id: SectionId;
  label: { id: string; en: string };
  icon: typeof Home;
}[] = [
  { id: 'home', label: { id: 'Home', en: 'Home' }, icon: Home },
  { id: 'about', label: { id: 'About', en: 'About' }, icon: UserSquare2 },
  { id: 'projects', label: { id: 'Projects', en: 'Projects' }, icon: FolderOpen },
  { id: 'services', label: { id: 'Services', en: 'Services' }, icon: Code2 },
  { id: 'contact', label: { id: 'Contact', en: 'Contact' }, icon: Mail },
];

export function Navbar({
  activeSection,
  onNavigate,
  language,
  onToggleLanguage,
}: NavbarProps) {
  return (
    <header className="no-print fixed top-4 left-0 right-0 z-50 px-4 pointer-events-none">
      <div className="mx-auto flex max-w-5xl items-center justify-center gap-2 sm:gap-3">
        <motion.nav
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Primary navigation"
          className="pointer-events-auto flex items-center gap-0.5 sm:gap-1 rounded-full border border-neutral-200/90 bg-white/90 p-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-md"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative flex items-center gap-1.5 sm:gap-2 rounded-full px-3 sm:px-4 py-2 text-xs sm:text-[13.5px] font-medium transition-colors duration-200 cursor-pointer ${
                  isActive ? 'text-white' : 'text-neutral-700 hover:text-neutral-950'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-neutral-950 shadow-sm"
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5 sm:h-4 sm:w-4 stroke-[1.8]" />
                <span className="relative z-10 hidden sm:inline">
                  {item.label[language]}
                </span>
                {isActive && (
                  <span className="relative z-10 sm:hidden">
                    {item.label[language]}
                  </span>
                )}
              </button>
            );
          })}
        </motion.nav>

        {/* Subtle minimalist language switcher */}
        <motion.div
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto flex items-center rounded-full border border-neutral-200/90 bg-white/90 p-1 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-md"
          role="group"
          aria-label="Language switcher"
        >
          {(['id', 'en'] as Language[]).map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => onToggleLanguage(lang)}
              className={`relative rounded-full px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wide transition-colors cursor-pointer ${
                language === lang ? 'text-white' : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              {language === lang && (
                <motion.span
                  layoutId="activeLangPill"
                  transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                  className="absolute inset-0 rounded-full bg-neutral-950"
                />
              )}
              <span className="relative z-10">{lang}</span>
            </button>
          ))}
        </motion.div>
      </div>
    </header>
  );
}
