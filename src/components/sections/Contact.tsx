'use client';

import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { SITE } from '@/lib/constants';
import { FiArrowUpRight, FiMail, FiLinkedin, FiGithub, FiMapPin } from 'react-icons/fi';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export function Contact() {
  const [status, setStatus] = useState<Status>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    const data = new FormData(e.currentTarget);
    const name = data.get('name')?.toString() ?? '';
    const email = data.get('email')?.toString() ?? '';
    const message = data.get('message')?.toString() ?? '';

    // Wire to your backend (Resend / SendGrid / API route) when ready.
    // For now, gracefully fall back to opening the user's mail client.
    try {
      await new Promise((r) => setTimeout(r, 700));
      const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(
        `Portfolio inquiry from ${name}`,
      )}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`;
      window.location.href = mailto;
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="relative mx-auto w-full max-w-6xl px-6 py-32 md:py-40">
      <SectionHeading
        eyebrow="Contact"
        title="Have a problem worth solving?"
        subtitle="I'm currently open to remote roles and select consulting. Send a note — I read every message."
      />

      <div className="mt-16 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <GlassCard glow className="p-6 md:p-8">
          <form onSubmit={onSubmit} className="flex flex-col gap-5">
            <Field label="Your name" name="name" required placeholder="Jane Doe" />
            <Field label="Email" name="email" type="email" required placeholder="jane@company.com" />
            <Field
              label="Message"
              name="message"
              required
              placeholder="Tell me about the project, timeline, and what success looks like."
              multiline
            />

            <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
              <MagneticButton type="submit" icon={<FiArrowUpRight />}>
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </MagneticButton>

              <AnimatePresence>
                {status === 'sent' && (
                  <motion.span
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="font-mono text-[11px] uppercase tracking-[0.18em] text-emerald-400"
                  >
                    ● Opening your mail client
                  </motion.span>
                )}
                {status === 'error' && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="font-mono text-[11px] uppercase tracking-[0.18em] text-rose-400"
                  >
                    ● Something went wrong — email directly
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </form>
        </GlassCard>

        <div className="flex flex-col gap-4">
          <GlassCard glow className="p-6">
            <h3 className="font-display text-sm uppercase tracking-[0.18em] text-ink-muted">Direct</h3>
            <div className="mt-4 flex flex-col gap-3">
              <ContactLink href={`mailto:${SITE.email}`} icon={<FiMail />} label={SITE.email} />
              <ContactLink href={SITE.linkedin} icon={<FiLinkedin />} label="LinkedIn" external />
              <ContactLink href={SITE.github} icon={<FiGithub />} label="GitHub" external />
              <div className="mt-1 flex items-center gap-3 text-sm text-ink-muted">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-white/[0.04]">
                  <FiMapPin />
                </span>
                {SITE.location}
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="font-display text-sm uppercase tracking-[0.18em] text-ink-muted">Availability</h3>
            <div className="mt-3 flex items-center gap-2 text-sm text-ink">
              <span className="h-2 w-2 animate-pulse-glow rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
              Open to remote work and relocation
            </div>
            <p className="mt-3 text-pretty text-sm text-ink-muted">
              Typical response under 24h. For urgent matters, ping LinkedIn.
            </p>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = 'text',
  required,
  placeholder,
  multiline,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  multiline?: boolean;
}) {
  const cls =
    'peer w-full rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-ink placeholder:text-ink-faint outline-none transition-colors focus:border-accent/60 focus:bg-white/[0.04]';
  return (
    <label className="flex flex-col gap-2">
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">{label}</span>
      {multiline ? (
        <textarea name={name} required={required} placeholder={placeholder} rows={5} className={cls} />
      ) : (
        <input name={name} type={type} required={required} placeholder={placeholder} className={cls} />
      )}
    </label>
  );
}

function ContactLink({
  href,
  icon,
  label,
  external,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className="group flex items-center gap-3 rounded-xl border border-transparent px-2 py-2 text-sm text-ink transition-colors hover:border-white/10 hover:bg-white/[0.03]"
    >
      <span className="grid h-9 w-9 place-items-center rounded-full bg-white/[0.04] text-ink transition-colors group-hover:bg-accent/20 group-hover:text-accent-glow">
        {icon}
      </span>
      <span className="flex-1">{label}</span>
      <FiArrowUpRight className="text-ink-muted transition-transform group-hover:translate-x-0.5" />
    </a>
  );
}
