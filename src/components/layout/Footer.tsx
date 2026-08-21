import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail } from 'lucide-react';
import { SITE, NAV_LINKS } from '@/lib/constants';

const FOOTER_GROUPS = [
  {
    title: 'Explore',
    links: NAV_LINKS,
  },
  {
    title: 'For learners',
    links: [
      { label: 'Find your kit', href: '/kits' },
      { label: 'Contact a mentor', href: '/contact' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#f8fafc] text-slate-950">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 border-b border-slate-200 py-10 sm:grid-cols-[1fr_auto] sm:items-center sm:py-12">
          <div>
            <p className="eyebrow text-circuit-dark">Start building today</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              A better way to learn technology.
            </h2>
          </div>
          <Link
            to="/kits"
            className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-circuit-dark active:scale-[0.98] focus-visible:outline-none sm:self-auto"
          >
            Explore robotics kits <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="mx-auto grid max-w-7xl gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.55fr)_1fr_1fr_minmax(0,1.15fr)] lg:gap-8">
          <div className="max-w-sm">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none"
              aria-label={`${SITE.name} home`}
            >
              <img src="/logo.png" alt="" className="h-10 w-10" />
              <span className="font-display text-xl font-semibold tracking-tight text-slate-950">{SITE.name}</span>
            </Link>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Hands-on robotics and AI learning experiences for the next generation of makers.
            </p>
          </div>

          {FOOTER_GROUPS.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h3 className="text-sm font-bold text-slate-950">{group.title}</h3>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-sm font-medium text-slate-600 transition-colors duration-150 hover:text-circuit-dark focus-visible:outline-none"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h3 className="text-sm font-bold text-slate-950">Get in touch</h3>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Questions about a kit, workshop, or school program? We&apos;re here to help.
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-circuit-dark transition-colors duration-150 hover:text-ink focus-visible:outline-none"
            >
              <Mail size={16} aria-hidden="true" />
              {SITE.email}
            </a>
          </div>
        </div>

        <div className="mx-auto flex max-w-7xl flex-col gap-3 border-t border-slate-200 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>{SITE.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
