import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Send,
  MessageCircle,
} from 'lucide-react';
import { PROFILE, type Language } from '../data/portfolio';

interface ContactProps {
  language: Language;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function Contact({ language }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sentNotice, setSentNotice] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleMailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Halo ${PROFILE.firstName},\n\n${message}\n\n— ${name} (${email})`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSentNotice(
      language === 'id'
        ? 'Membuka aplikasi email Anda...'
        : 'Opening your email client...'
    );
    window.setTimeout(() => setSentNotice(null), 3500);
  };

  const handleWhatsappClick = () => {
    const text = encodeURIComponent(
      `Halo ${PROFILE.firstName}, saya ${name || 'pengunjung portofolio'}${
        email ? ` (${email})` : ''
      }. ${
        message ||
        'Saya tertarik untuk berdiskusi mengenai proyek / kesempatan kerja sama.'
      }`
    );
    window.open(`https://wa.me/${PROFILE.whatsapp}?text=${text}`, '_blank', 'noreferrer');
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28 border-t border-neutral-100">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="lg:col-span-5"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-neutral-100 border border-neutral-200/70 px-3 py-1 text-[11.5px] font-semibold uppercase tracking-wider text-neutral-600">
              {language === 'id' ? 'Kontak' : 'Get in Touch'}
            </span>
            <h2 className="mt-4 text-3xl sm:text-[42px] font-bold tracking-[-0.03em] leading-[1.12] text-neutral-950">
              {language === 'id' ? (
                <>
                  Mari bangun sesuatu yang{' '}
                  <span className="font-serif font-normal italic">berarti.</span>
                </>
              ) : (
                <>
                  Let&apos;s build something{' '}
                  <span className="font-serif font-normal italic">thoughtful.</span>
                </>
              )}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-neutral-600">
              {language === 'id'
                ? 'Terbuka untuk kesempatan magang, proyek web development, integrasi AI/ML, maupun kolaborasi sistem IoT berbasis ESP32.'
                : 'Open to internships, freelance web development, AI/ML integration, and ESP32 IoT collaboration opportunities.'}
            </p>

            {/* Contact Details List */}
            <div className="mt-8 space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-neutral-200/80 bg-neutral-50/70 px-4 py-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white border border-neutral-200 text-neutral-900">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                      Email
                    </p>
                    <p className="truncate text-[13.5px] font-medium text-neutral-950">
                      {PROFILE.email}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-700 transition-colors hover:bg-neutral-950 hover:text-white cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>

              <a
                href={`https://wa.me/${PROFILE.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-neutral-200/80 bg-neutral-50/70 px-4 py-3.5 transition-colors hover:border-neutral-400"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white border border-neutral-200 text-neutral-900">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                    WhatsApp
                  </p>
                  <p className="text-[13.5px] font-medium text-neutral-950">
                    {PROFILE.phone}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3 rounded-2xl border border-neutral-200/80 bg-neutral-50/70 px-4 py-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white border border-neutral-200 text-neutral-900">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                    {language === 'id' ? 'Domisili' : 'Location'}
                  </p>
                  <p className="text-[13.5px] font-medium text-neutral-950">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column — Clean Interactive Form */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleMailSubmit}
              className="rounded-[26px] border border-neutral-200/90 bg-white p-6 sm:p-8 shadow-[0_18px_50px_rgba(0,0,0,0.04)] space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-[12.5px] font-semibold text-neutral-800"
                  >
                    {language === 'id' ? 'Nama Lengkap' : 'Your Name'}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={language === 'id' ? 'Mis. Budi Santoso' : 'e.g. Alex Morgan'}
                    className="w-full rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-[14px] text-neutral-950 placeholder:text-neutral-400 outline-none transition-all focus:border-neutral-950 focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-[12.5px] font-semibold text-neutral-800"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-[14px] text-neutral-950 placeholder:text-neutral-400 outline-none transition-all focus:border-neutral-950 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-[12.5px] font-semibold text-neutral-800"
                >
                  {language === 'id' ? 'Pesan' : 'Message'}
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    language === 'id'
                      ? 'Ceritakan kebutuhan proyek web, AI/ML, atau IoT Anda...'
                      : 'Tell me about your web, AI/ML, or IoT project idea...'
                  }
                  className="w-full resize-none rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-[14px] text-neutral-950 placeholder:text-neutral-400 outline-none transition-all focus:border-neutral-950 focus:bg-white"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <motion.button
                  type="submit"
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 rounded-xl bg-neutral-950 px-5 py-3 text-[13.5px] font-semibold text-white shadow-sm transition-colors hover:bg-neutral-800 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  {language === 'id' ? 'Kirim via Email' : 'Send via Email'}
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleWhatsappClick}
                  className="inline-flex items-center gap-2 rounded-xl border border-neutral-900 bg-white px-5 py-3 text-[13.5px] font-semibold text-neutral-950 transition-colors hover:bg-neutral-50 cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" />
                  {language === 'id' ? 'Chat WhatsApp' : 'Chat on WhatsApp'}
                </motion.button>
              </div>

              {sentNotice && (
                <p className="text-[13px] font-medium text-emerald-700">{sentNotice}</p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
