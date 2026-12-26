import { ArrowUp } from 'lucide-react';
import { PROFILE, type Language } from '../data/portfolio';

interface FooterProps {
  language: Language;
  onBackToTop: () => void;
}

export function Footer({ language, onBackToTop }: FooterProps) {
  return (
    <footer className="no-print border-t border-neutral-200/80 bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-6 sm:px-8 lg:px-10">
        <div className="text-center sm:text-left">
          <p className="text-[13.5px] font-semibold text-neutral-950">
            {PROFILE.name}
          </p>
          <p className="mt-0.5 text-[12px] text-neutral-500">
            © {new Date().getFullYear()} · {PROFILE.location} ·{' '}
            {language === 'id' ? 'Dibuat dengan presisi & siap di-deploy ke Vercel.' : 'Built with care & ready for Vercel.'}
          </p>
        </div>

        <button
          type="button"
          onClick={onBackToTop}
          className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2 text-[12px] font-semibold text-neutral-800 transition-colors hover:border-neutral-950 hover:bg-neutral-950 hover:text-white cursor-pointer"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          {language === 'id' ? 'Kembali ke Atas' : 'Back to Top'}
        </button>
      </div>
    </footer>
  );
}
