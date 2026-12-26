import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Cpu, Code2 } from 'lucide-react';
import { PROFILE, SKILL_GROUPS, type Language } from '../data/portfolio';

interface AboutProps {
  language: Language;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function About({ language }: AboutProps) {
  const stats = [
    {
      value: `${PROFILE.gpa}`,
      sub: `/ ${PROFILE.gpaMax}`,
      label: { id: 'IPK Kumulatif', en: 'Cumulative GPA' },
    },
    {
      value: '11',
      sub: '+',
      label: { id: 'Proyek Akademik', en: 'Featured Projects' },
    },
    {
      value: '2',
      sub: '',
      label: { id: 'Fokus Keahlian', en: 'Core Tracks' },
    },
    {
      value: 'S7',
      sub: '',
      label: { id: 'Teknik Informatika', en: 'Informatics Eng.' },
    },
  ];

  return (
    <section
      id="about"
      className="relative py-24 sm:py-28 border-t border-neutral-100 bg-neutral-50/45"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="mb-14 max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white border border-neutral-200 px-3 py-1 text-[11.5px] font-semibold uppercase tracking-wider text-neutral-600">
            {language === 'id' ? 'Tentang Saya' : 'About Me'}
          </span>
          <h2 className="mt-4 text-3xl sm:text-[42px] font-bold tracking-[-0.03em] leading-[1.12] text-neutral-950">
            {language === 'id' ? (
              <>
                Menghubungkan{' '}
                <span className="font-serif font-normal italic">software</span>{' '}
                dengan dunia nyata.
              </>
            ) : (
              <>
                Bridging clean{' '}
                <span className="font-serif font-normal italic">software</span>{' '}
                with real-world hardware.
              </>
            )}
          </h2>
        </motion.div>

        {/* Main About Grid */}
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          {/* Campus Photo Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="lg:col-span-5"
          >
            <div className="group relative overflow-hidden rounded-[24px] border border-neutral-200/80 bg-white p-2.5 shadow-[0_14px_40px_rgba(0,0,0,0.04)]">
              <div className="overflow-hidden rounded-[18px] bg-neutral-100 aspect-[4/4.6]">
                <img
                  src="/images/hanif-campus.jpg"
                  alt="Muhammad Hanif Hilmi at Universitas Duta Bangsa Surakarta"
                  className="h-full w-full object-cover object-top grayscale-[35%] contrast-[1.03] transition-all duration-500 group-hover:grayscale-0 group-hover:scale-[1.02]"
                />
              </div>
              <div className="mt-3.5 px-2 pb-1.5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[13.5px] font-semibold text-neutral-950">
                    {PROFILE.name}
                  </p>
                  <p className="text-[12px] text-neutral-500">
                    {PROFILE.universityFull}
                  </p>
                </div>
                <span className="rounded-full bg-neutral-100 px-2.5 py-1 font-mono text-[11px] font-medium text-neutral-700">
                  {PROFILE.location.split(',')[0]}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Narrative, Stats & Education */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EASE_OUT }}
              className="space-y-4 text-[15px] sm:text-[15.5px] leading-[1.78] text-neutral-600"
            >
              {PROFILE.aboutSummary[language].map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </motion.div>

            {/* Minimal Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.12, ease: EASE_OUT }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3"
            >
              {stats.map((item) => (
                <div
                  key={item.label.en}
                  className="rounded-2xl border border-neutral-200/80 bg-white px-4 py-4 transition-colors hover:border-neutral-300"
                >
                  <div className="font-serif text-[34px] leading-none text-neutral-950">
                    {item.value}
                    {item.sub && (
                      <span className="font-sans text-xs font-medium text-neutral-400 ml-0.5">
                        {item.sub}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-[12px] font-medium text-neutral-500">
                    {item.label[language]}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Education Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.18, ease: EASE_OUT }}
              className="rounded-2xl border border-neutral-200/80 bg-white p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-950 text-white">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-[16px] font-bold text-neutral-950">
                      {PROFILE.university}
                    </h3>
                    <p className="text-[13.5px] text-neutral-600 mt-0.5">
                      {PROFILE.degree} — Semester {PROFILE.semester}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 font-mono text-[12px] font-medium text-neutral-900">
                  IPK {PROFILE.gpa}/{PROFILE.gpaMax}
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2 pt-5 border-t border-neutral-100">
                <div>
                  <p className="mb-2 flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wider text-neutral-500">
                    <Code2 className="h-3.5 w-3.5" />
                    {language === 'id' ? 'Mata Kuliah Software & AI' : 'Software & AI Coursework'}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {PROFILE.coursework.software.map((course) => (
                      <span
                        key={course}
                        className="rounded-full bg-neutral-100 px-2.5 py-1 text-[11.5px] font-medium text-neutral-700"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-2 flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wider text-neutral-500">
                    <Cpu className="h-3.5 w-3.5" />
                    {language === 'id' ? 'Mata Kuliah IoT & Hardware' : 'IoT & Hardware Coursework'}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {PROFILE.coursework.iot.map((course) => (
                      <span
                        key={course}
                        className="rounded-full bg-neutral-100 px-2.5 py-1 text-[11.5px] font-medium text-neutral-700"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Tech Stack & Skills Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.1, ease: EASE_OUT }}
          className="mt-14"
        >
          <div className="mb-5 flex items-center gap-2 text-[13px] font-semibold text-neutral-900">
            <BookOpen className="h-4 w-4" />
            <span>
              {language === 'id'
                ? 'Kemampuan Teknis & Soft Skills'
                : 'Technical Stack & Soft Skills'}
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl border border-neutral-200/80 bg-white p-4.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300"
              >
                <h4 className="text-[12px] font-semibold uppercase tracking-wider text-neutral-500 mb-3">
                  {group.title[language]}
                </h4>
                <ul className="space-y-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-[13px] font-medium text-neutral-800"
                    >
                      <span className="h-1 w-1 rounded-full bg-neutral-900 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
