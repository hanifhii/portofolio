import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Code2, Cpu } from 'lucide-react';
import {
  CV_DATA,
  PROFILE,
  PROJECTS,
  type CvTrack,
  type Language,
} from '../data/portfolio';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
  language: Language;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function CvModal({ open, onClose, language }: CvModalProps) {
  const [track, setTrack] = useState<CvTrack>('web');
  const activeCv = CV_DATA[track];
  const trackProjects = PROJECTS.filter((p) =>
    activeCv.projectIds.includes(p.id)
  );

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/50 p-3 sm:p-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="CV Preview and Download"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-[26px] border border-neutral-200 bg-white shadow-2xl"
          >
            {/* Modal Top Controls */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 bg-neutral-50/70 px-5 py-4">
              <div className="flex items-center gap-1 rounded-full border border-neutral-200 bg-white p-1">
                {(
                  [
                    { id: 'web', icon: Code2, label: CV_DATA.web.label[language] },
                    { id: 'iot', icon: Cpu, label: CV_DATA.iot.label[language] },
                  ] as const
                ).map((item) => {
                  const Icon = item.icon;
                  const isActive = track === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTrack(item.id)}
                      className={`relative flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer ${
                        isActive ? 'text-white' : 'text-neutral-600 hover:text-neutral-950'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="cvTrackPill"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          className="absolute inset-0 rounded-full bg-neutral-950"
                        />
                      )}
                      <Icon className="relative z-10 h-3.5 w-3.5" />
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 rounded-full bg-neutral-950 px-4 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-neutral-800 cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  {language === 'id' ? 'Cetak / Simpan PDF' : 'Print / Save PDF'}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close CV modal"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-950 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Printable Resume Body */}
            <div className="overflow-y-auto p-6 sm:p-10 bg-white">
              <div id="cv-printable" className="mx-auto max-w-2xl text-neutral-900">
                <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-5 border-b-2 border-neutral-950">
                  <div className="h-24 w-20 shrink-0 overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100">
                    <img
                      src="/images/hanif-formal.png"
                      alt={PROFILE.name}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 uppercase">
                      {PROFILE.name}
                    </h2>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-neutral-700">
                      {PROFILE.location} | {PROFILE.phone} | {PROFILE.email}
                    </p>
                  </div>
                </div>

                {/* Profile */}
                <div className="mt-5">
                  <h3 className="text-[14px] font-bold border-b border-neutral-300 pb-1 text-neutral-950">
                    {language === 'id' ? 'Profil Singkat' : 'Profile Summary'}
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.68] text-neutral-700">
                    {activeCv.summary[language]}
                  </p>
                </div>

                {/* Education */}
                <div className="mt-5">
                  <h3 className="text-[14px] font-bold border-b border-neutral-300 pb-1 text-neutral-950">
                    {language === 'id' ? 'Pendidikan' : 'Education'}
                  </h3>
                  <div className="mt-2">
                    <p className="text-[13.5px] font-bold text-neutral-950">
                      {PROFILE.university}
                    </p>
                    <p className="text-[13px] font-semibold text-neutral-800">
                      {PROFILE.degree} (Semester {PROFILE.semester}) | IPK: {PROFILE.gpa}/{PROFILE.gpaMax}
                    </p>
                    <p className="mt-1 text-[12.5px] text-neutral-700">
                      • Relevant Coursework: {activeCv.coursework.join(', ')}.
                    </p>
                  </div>
                </div>

                {/* Projects */}
                <div className="mt-5">
                  <h3 className="text-[14px] font-bold border-b border-neutral-300 pb-1 text-neutral-950">
                    {language === 'id' ? 'Proyek Akademik' : 'Academic Projects'}
                  </h3>
                  <div className="mt-3 space-y-4">
                    {trackProjects.map((project) => (
                      <div key={project.id}>
                        <p className="text-[13.5px] font-bold text-neutral-950">
                          {project.title}
                        </p>
                        <p className="text-[12px] font-medium text-neutral-600">
                          Tech Stack: {project.techStack.join(', ')}
                        </p>
                        <ul className="mt-1.5 list-disc pl-5 space-y-1 text-[12.5px] leading-[1.55] text-neutral-700">
                          {project.highlights[language].map((pt, idx) => (
                            <li key={idx}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills */}
                <div className="mt-5">
                  <h3 className="text-[14px] font-bold border-b border-neutral-300 pb-1 text-neutral-950">
                    {language === 'id' ? 'Kemampuan Utama' : 'Core Skills'}
                  </h3>
                  <ul className="mt-2 list-disc pl-5 space-y-1 text-[12.5px] leading-[1.6] text-neutral-700">
                    {activeCv.skills.map((s) => (
                      <li key={s.label}>
                        <strong className="text-neutral-950">{s.label}:</strong> {s.value}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
