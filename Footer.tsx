import { footer, identity, navLinks, socials } from '@/data/profile';
import { Github, Linkedin, Instagram, Mail } from 'lucide-react';

const socialLinks = [
  { icon: Github, href: socials.github, label: 'GitHub' },
  { icon: Linkedin, href: socials.linkedin, label: 'LinkedIn' },
  { icon: Instagram, href: socials.instagram, label: 'Instagram' },
  { icon: Mail, href: socials.email, label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="border-t border-hairline px-6 py-12 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 text-center">
        <div>
          <p className="font-display text-lg font-semibold text-ink">{identity.name}</p>
          <p className="mt-1 text-sm text-accent">{footer.line}</p>
        </div>

        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-xs text-muted hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex gap-4">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-muted transition-colors hover:text-accent"
            >
              <Icon size={15} />
            </a>
          ))}
        </div>

        <p className="text-[11px] text-muted/70">{footer.copyright}</p>
      </div>
    </footer>
  );
}
