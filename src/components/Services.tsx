import { motion } from 'framer-motion';
import { Code2, Cpu, Sparkles, Layers } from 'lucide-react';
import { SERVICES, type Language, type ServiceItem } from '../data/portfolio';

interface ServicesProps {
  language: Language;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const ICON_MAP: Record<ServiceItem['icon'], typeof Code2> = {
  code: Code2,
  cpu: Cpu,
  sparkles: Sparkles,
  layers: Layers,
};

export function Services({ language }: ServicesProps) {
  return (
    <section
      id="services"
      className="relative py-24 sm:py-28 border-t border-neutral-100 bg-neutral-50/45"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="mb-14 max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white border border-neutral-200 px-3 py-1 text-[11.5px] font-semibold uppercase tracking-wider text-neutral-600">
            {language === 'id' ? 'Layanan & Keahlian' : 'Services & Expertise'}
          </span>
          <h2 className="mt-4 text-3xl sm:text-[42px] font-bold tracking-[-0.03em] leading-[1.12] text-neutral-950">
            {language === 'id' ? (
              <>
                Apa yang bisa saya{' '}
                <span className="font-serif font-normal italic">bangun</span>{' '}
                untuk Anda.
              </>
            ) : (
              <>
                What I can{' '}
                <span className="font-serif font-normal italic">build</span>{' '}
                for your team.
              </>
            )}
          </h2>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                  ease: EASE_OUT,
                }}
                whileHover={{ y: -4 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-neutral-200/85 bg-white p-7 transition-all duration-300 hover:border-neutral-400 hover:shadow-[0_18px_42px_rgba(0,0,0,0.05)]"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-neutral-200 bg-neutral-50 text-neutral-950 transition-colors duration-300 group-hover:border-neutral-950 group-hover:bg-neutral-950 group-hover:text-white">
                      <Icon className="h-5 w-5 stroke-[1.9]" />
                    </div>
                    <span className="font-mono text-[12px] text-neutral-400">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 text-[20px] font-bold tracking-[-0.02em] text-neutral-950">
                    {service.title[language]}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.7] text-neutral-600">
                    {service.description[language]}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 pt-5 border-t border-neutral-100">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-neutral-100 px-3 py-1 text-[11.5px] font-medium text-neutral-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
