import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, CheckCircle2, Github, ExternalLink } from 'lucide-react';
import {
  PROJECTS,
  type Language,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';

interface ProjectsProps {
  language: Language;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const FILTER_TABS: { id: ProjectCategory; label: { id: string; en: string } }[] = [
  { id: 'all', label: { id: 'Semua (11)', en: 'All (11)' } },
  { id: 'web', label: { id: 'Web Dev', en: 'Web Dev' } },
  { id: 'ml', label: { id: 'AI / ML', en: 'AI / ML' } },
  { id: 'iot', label: { id: 'IoT & Embedded', en: 'IoT & Embedded' } },
];

export function Projects({ language }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="relative py-24 sm:py-28 border-t border-neutral-100">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        {/* Header + Filter Pills */}
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="max-w-xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-neutral-100 border border-neutral-200/70 px-3 py-1 text-[11.5px] font-semibold uppercase tracking-wider text-neutral-600">
              {language === 'id' ? 'Proyek Pilihan' : 'Selected Work'}
            </span>
            <h2 className="mt-4 text-3xl sm:text-[42px] font-bold tracking-[-0.03em] leading-[1.12] text-neutral-950">
              {language === 'id' ? (
                <>
                  Karya dari{' '}
                  <span className="font-serif font-normal italic">web, AI</span>{' '}
                  hingga IoT.
                </>
              ) : (
                <>
                  Projects across{' '}
                  <span className="font-serif font-normal italic">web, AI</span>{' '}
                  &amp; IoT.
                </>
              )}
            </h2>
          </motion.div>

          {/* Animated Pill Filter Bar matching Navbar aesthetic */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT }}
            className="flex flex-wrap items-center gap-1 rounded-full border border-neutral-200 bg-white p-1 shadow-[0_4px_20px_rgba(0,0,0,0.03)] self-start"
            role="tablist"
            aria-label="Filter projects"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer ${
                    isActive ? 'text-white' : 'text-neutral-600 hover:text-neutral-950'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-neutral-950"
                    />
                  )}
                  <span className="relative z-10">{tab.label[language]}</span>
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.42,
                  delay: index * 0.04,
                  ease: EASE_OUT,
                }}
                onClick={() => setSelectedProject(project)}
                className="group flex flex-col cursor-pointer overflow-hidden rounded-[22px] border border-neutral-200/85 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-neutral-400 hover:shadow-[0_20px_48px_rgba(0,0,0,0.06)]"
              >
                {/* Sketch Artwork Frame */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-neutral-100 bg-neutral-50/70 p-3">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-contain sketch-blend transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    loading="lazy"
                  />
                  {project.metrics && (
                    <span className="absolute top-3 left-3 rounded-full border border-neutral-200/90 bg-white/95 px-2.5 py-1 font-mono text-[10.5px] font-medium text-neutral-900 shadow-sm">
                      {project.metrics.value}
                    </span>
                  )}
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(event) => event.stopPropagation()}
                      aria-label={`Buka GitHub ${project.title}`}
                      className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-800 opacity-80 transition-all duration-300 hover:opacity-100 hover:bg-neutral-950 hover:border-neutral-950 hover:text-white"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  ) : (
                    <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-800 opacity-80 transition-all duration-300 group-hover:opacity-100 group-hover:bg-neutral-950 group-hover:border-neutral-950 group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  )}
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-[11.5px] font-medium text-neutral-500">
                    <span>{project.categoryLabel[language]}</span>
                    <span className="font-mono">{project.year}</span>
                  </div>
                  <h3 className="mt-2 text-[17px] font-bold tracking-[-0.015em] text-neutral-950 group-hover:underline decoration-neutral-300 underline-offset-4">
                    {project.shortTitle}
                  </h3>
                  <p className="mt-2 flex-1 text-[13.5px] leading-[1.62] text-neutral-600">
                    {project.summary[language]}
                  </p>

                  {/* Tech Pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5 pt-4 border-t border-neutral-100">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-[11px] font-medium text-neutral-700"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="rounded-full bg-neutral-50 border border-neutral-200 px-2 py-0.5 text-[11px] font-medium text-neutral-500">
                        +{project.techStack.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/45 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.28, ease: EASE_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-neutral-200 bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white/95 text-neutral-700 transition-colors hover:bg-neutral-950 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[16/9] w-full border-b border-neutral-100 bg-neutral-50/70 p-6">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="h-full w-full object-contain sketch-blend"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-[12px] font-medium text-neutral-500">
                  <span className="rounded-full bg-neutral-950 px-2.5 py-0.5 text-white">
                    {selectedProject.categoryLabel[language]}
                  </span>
                  <span className="font-mono">{selectedProject.year}</span>
                  {selectedProject.metrics && (
                    <span className="rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-0.5 font-mono text-neutral-900">
                      {selectedProject.metrics.label[language]}: {selectedProject.metrics.value}
                    </span>
                  )}
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-4 text-2xl sm:text-[28px] font-bold tracking-[-0.02em] text-neutral-950"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-3 text-[15px] leading-[1.7] text-neutral-600">
                  {selectedProject.description[language]}
                </p>

                <div className="mt-6">
                  <h4 className="text-[12px] font-semibold uppercase tracking-wider text-neutral-500 mb-3">
                    {language === 'id' ? 'Kontribusi & Fitur Utama' : 'Key Highlights'}
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedProject.highlights[language].map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-neutral-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-neutral-900" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-neutral-100">
                  <h4 className="text-[12px] font-semibold uppercase tracking-wider text-neutral-500 mb-2.5">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-[12px] font-medium text-neutral-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {(selectedProject.githubUrl || selectedProject.journalUrl) && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-4 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-neutral-700"
                      >
                        <Github className="h-4 w-4" />
                        GitHub
                      </a>
                    )}
                    {selectedProject.journalUrl && (
                      <a
                        href={selectedProject.journalUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-4 py-2 text-[12.5px] font-semibold text-neutral-900 transition-colors hover:bg-neutral-100"
                      >
                        {language === 'id' ? 'Read Journal' : 'Read Journal'}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
