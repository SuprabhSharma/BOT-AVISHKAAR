import { Link } from 'react-router-dom';
import { SITE, NAV_LINKS } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="bg-ink px-4 py-12 text-white/60 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt={SITE.name} className="h-8 w-8" />
            <span className="font-display text-base font-semibold text-white">{SITE.name}</span>
          </div>
          <p className="eyebrow mt-3 text-white/40">{SITE.tagline}</p>
        </div>

        <nav className="flex flex-wrap gap-6">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} to={link.href} className="text-sm hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>

        <a href={`mailto:${SITE.email}`} className="text-sm hover:text-white">
          {SITE.email}
        </a>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-xs">
        © {new Date().getFullYear()} {SITE.name}. All rights reserved.
      </div>
    </footer>
  );
}
