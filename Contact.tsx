'use client';

import { useState } from 'react';
import { Github, Linkedin, Instagram, Mail } from 'lucide-react';
import { contact, socials } from '@/data/profile';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

const socialLinks = [
  { icon: Github, href: socials.github, label: 'GitHub' },
  { icon: Linkedin, href: socials.linkedin, label: 'LinkedIn' },
  { icon: Instagram, href: socials.instagram, label: 'Instagram' },
  { icon: Mail, href: socials.email, label: 'Email' },
];

const fieldClass =
  'w-full rounded-xl border border-hairline bg-surface/60 px-4 py-3 text-sm text-ink placeholder:text-muted/60 outline-none transition-colors focus:border-accent/50';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sent'>('idle');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: wire this up to an API route / email service (e.g. Resend, Formspree).
    // Left unimplemented intentionally — no backend was specified in the brief.
    setStatus('sent');
  }

  return (
    <section id="contact" className="mx-auto max-w-4xl px-6 py-28 sm:px-10 lg:px-16">
      <SectionHeading eyebrow="CONTACT" heading={contact.heading} className="text-center" />
      <Reveal className="mx-auto -mt-8 mb-12 max-w-lg text-center text-muted">
        {contact.subheading}
      </Reveal>

      <Reveal delay={0.1}>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input required name="name" placeholder="Name" className={fieldClass} />
          <input required type="email" name="email" placeholder="Email" className={fieldClass} />
          <input
            required
            name="subject"
            placeholder="Subject"
            className={`${fieldClass} sm:col-span-2`}
          />
          <textarea
            required
            name="message"
            placeholder="Message"
            rows={5}
            className={`${fieldClass} sm:col-span-2`}
          />
          <button
            type="submit"
            data-cursor-hover
            className="justify-self-start rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-ink shadow-glow transition-transform hover:scale-105 sm:col-span-2"
          >
            {status === 'sent' ? 'Message Noted ✓' : contact.cta}
          </button>
        </form>
      </Reveal>

      <Reveal delay={0.2} className="mt-16 flex justify-center gap-4">
        {socialLinks.map(({ icon: Icon, href, label }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
            aria-label={label}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-hairline text-muted transition-colors hover:border-accent/50 hover:text-accent"
          >
            <Icon size={16} />
          </a>
        ))}
      </Reveal>
    </section>
  );
}
