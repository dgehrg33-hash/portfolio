'use client';

import React, { useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  Mail,
  Send,
} from 'lucide-react';
import { motion } from 'motion/react';
import { CONTACT_CONFIG, type ContactChannel } from '@/config/contact';
import { useI18n } from './I18nProvider';

export default function ContactFooterSection() {
  const { t } = useI18n();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copyError, setCopyError] = useState(false);

  const visibleChannels = CONTACT_CONFIG.channels.filter((c) => c.visible);
  const currentYear = new Date().getFullYear();

  const handleCopyEmail = async (e: React.MouseEvent, channel: ContactChannel) => {
    e.preventDefault();
    e.stopPropagation();
    setCopyError(false);

    let copied = false;
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(channel.handle);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = channel.handle;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setCopiedId(channel.id);
      window.setTimeout(() => {
        setCopiedId((curr) => (curr === channel.id ? null : curr));
      }, 2600);
    } else {
      setCopyError(true);
      window.setTimeout(() => setCopyError(false), 2600);
    }
  };

  const renderChannelIcon = (platform: ContactChannel['platform']) => {
    switch (platform) {
      case 'instagram':
        return <Instagram className="h-5 w-5 text-[#60a5fa]" />;
      case 'telegram':
        return <Send className="h-5 w-5 text-[#60a5fa]" />;
      case 'email':
        return <Mail className="h-5 w-5 text-[#60a5fa]" />;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="contact"
      data-chapter="7"
      className="relative z-10 border-t border-white/[0.08] bg-[#07080b] pt-24 pb-12 sm:pt-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <span className="font-mono-tabular text-xs tracking-[0.2em] text-[#60a5fa] uppercase">
          {t('chapter.07')}
        </span>

        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              className="font-semibold tracking-tight text-[#e8ecf2] text-balance"
              style={{ fontSize: 'clamp(2.4rem, 5.2vw, 4.75rem)', lineHeight: 1.0 }}
            >
              {t('contact.heading')}
            </h2>
            <p className="mt-4 font-editorial text-2xl text-[#cbd5e1] sm:text-3xl">
              {t('contact.secondaryHeading')}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-[#939bab] sm:text-base lg:col-span-5">
            {t('contact.description')}
          </p>
        </div>

        {/* Four Unified Luxury Contact Channels */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {visibleChannels.map((channel, idx) => {
            const isCopied = copiedId === channel.id;
            return (
              <motion.div
                key={channel.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#0d0f14] p-6 transition-all duration-200 hover:border-[#60a5fa]/55 hover:bg-[#111520]"
              >
                <a
                  href={channel.url}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noopener noreferrer' : undefined}
                  data-testid={`contact-link-${channel.id}`}
                  className="flex flex-col justify-start focus:outline-none"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#07080b] transition-colors duration-200 group-hover:border-[#60a5fa]/45">
                      {renderChannelIcon(channel.platform)}
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#939bab] transition-colors group-hover:text-[#e8ecf2]">
                      <span>{t('contact.openChannel')}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#60a5fa] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  <div className="mt-7">
                    <p className="text-xs font-medium tracking-wider text-[#939bab] uppercase">
                      {t(channel.labelKey)}
                    </p>
                    <p className="mt-1.5 break-all text-lg font-medium tracking-tight text-[#e8ecf2] transition-colors group-hover:text-white sm:text-xl">
                      {channel.handle}
                    </p>
                    <p className="mt-1 text-xs text-[#939bab]/80">
                      {t(channel.subtitleKey)}
                    </p>
                  </div>
                </a>

                <div className="mt-5 flex min-h-[36px] items-center justify-between border-t border-white/[0.07] pt-4">
                  {channel.supportsCopy ? (
                    <>
                      <button
                        type="button"
                        onClick={(e) => void handleCopyEmail(e, channel)}
                        data-testid="copy-email-button"
                        className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-[#07080b] px-3.5 py-2 text-xs font-medium text-[#e8ecf2] transition-colors duration-200 hover:border-[#60a5fa]/60 hover:text-white whitespace-nowrap shrink-0"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#60a5fa]" />
                            <span>{t('contact.copiedEmail')}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-[#939bab]" />
                            <span>{t('contact.copyEmail')}</span>
                          </>
                        )}
                      </button>

                      {copyError && (
                        <span role="status" className="text-xs text-red-300">
                          {t('contact.copyError')}
                        </span>
                      )}
                    </>
                  ) : (
                    <span className="font-mono-tabular text-[11px] text-[#939bab]/70 truncate">
                      {channel.url.replace(/^https?:\/\//, '')}
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Footer */}
        <footer className="mt-24 border-t border-white/[0.08] pt-12">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-lg font-semibold tracking-[0.2em] text-[#e8ecf2]">
                ABDULOBRIY®
              </p>
              <p className="mt-1 text-xs tracking-[0.16em] text-[#939bab] uppercase">
                {t('footer.role')}
              </p>
              <p className="mt-4 font-editorial text-xl text-[#cbd5e1]">
                {t('footer.tagline')}
              </p>
            </div>

            <div className="lg:col-span-3">
              <p className="text-xs font-medium tracking-wider text-[#939bab] uppercase">
                {t('footer.navigation')}
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  { id: 'hero', key: 'nav.home' },
                  { id: 'about', key: 'nav.about' },
                  { id: 'work', key: 'nav.work' },
                  { id: 'skills', key: 'nav.skills' },
                  { id: 'contact', key: 'nav.contact' },
                ].map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.id);
                      }}
                      className="text-[#cbd5e1] transition-colors hover:text-[#60a5fa]"
                    >
                      {t(item.key)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4">
              <p className="text-xs font-medium tracking-wider text-[#939bab] uppercase">
                {t('footer.channels')}
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {visibleChannels.map((ch) => (
                  <li key={ch.id}>
                    <a
                      href={ch.url}
                      target={ch.external ? '_blank' : undefined}
                      rel={ch.external ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-2 text-[#cbd5e1] transition-colors hover:text-[#60a5fa]"
                    >
                      <span>{t(ch.labelKey)}:</span>
                      <span className="font-mono-tabular text-xs text-[#939bab]">
                        {ch.handle}
                      </span>
                    </a>
                  </li>
                ))}
                {CONTACT_CONFIG.githubUrl && (
                  <li>
                    <a
                      href={CONTACT_CONFIG.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#cbd5e1] transition-colors hover:text-[#60a5fa]"
                    >
                      GitHub
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-[#939bab]">
            <p className="font-mono-tabular">
              © {currentYear} Abdulobriy Gofurov. {t('footer.rights')}
            </p>

            <button
              type="button"
              onClick={scrollToTop}
              data-testid="back-to-top-button"
              className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-[#0d0f14] px-4 py-2 text-xs font-medium text-[#e8ecf2] transition-colors hover:border-[#60a5fa]/60 hover:text-white whitespace-nowrap shrink-0"
            >
              <span>{t('footer.backToTop')}</span>
              <ArrowUp className="h-3.5 w-3.5 text-[#60a5fa]" />
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
