import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE } from '@/lib/constants';
import Button from '@/components/ui/Button';

function isActiveLink(href: string, pathname: string) {
  if (href === '/') return pathname === '/';
  return pathname === href;
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const currentPage = useMemo(
    () => NAV_LINKS.find((link) => isActiveLink(link.href, location.pathname))?.label ?? 'Home',
    [location.pathname],
  );

  useEffect(() => {
    if (!open) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [location.hash, location.pathname]);

  const linkClass = (active: boolean) =>
    `relative rounded-full px-3 py-2 font-body text-sm font-semibold transition-[background-color,color,box-shadow] duration-150 focus-visible:outline-none ${
      active
        ? 'bg-spark text-ink shadow-sm'
        : 'text-white hover:bg-white/15'
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink shadow-[0_1px_0_rgba(255,255,255,0.06)]">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-none"
          aria-label={`${SITE.name} home`}
        >
          <img src="/logo.png" alt="" className="h-9 w-9" />
          <span className="font-display text-lg font-semibold tracking-tight text-white sm:text-xl">
            {SITE.name.split(' ')[0]}
            <span className="text-neural"> {SITE.name.split(' ')[1]}</span>
          </span>
        </Link>

        <div className="ml-auto flex shrink-0 items-center gap-3">
          <nav aria-label="Primary navigation" className="hidden items-center rounded-full border border-white/20 bg-white/[0.06] p-1 md:flex">
            {NAV_LINKS.map((link) => {
              const active = isActiveLink(link.href, location.pathname);

              return (
                <Link key={link.href} to={link.href} aria-current={active ? 'page' : undefined} className={linkClass(active)}>
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <Button href="/kits" variant="secondary" className="hidden px-5 py-2.5 lg:inline-flex">
            Explore kits
          </Button>
          <span className="max-w-[7rem] truncate text-sm font-semibold text-spark md:hidden" aria-live="polite">
            {currentPage}
          </span>
          <button
            type="button"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition-colors duration-150 hover:bg-white/10 focus-visible:outline-none md:hidden"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-navigation" className="menu-reveal border-t border-white/10 bg-ink px-4 py-4 shadow-2xl md:hidden">
          <nav aria-label="Mobile navigation" className="mx-auto flex max-w-7xl flex-col gap-1">
            <p className="eyebrow px-3 pb-2 pt-1 text-white/45">Navigate Bot Avishkaar</p>
            {NAV_LINKS.map((link) => {
              const active = isActiveLink(link.href, location.pathname);

              return (
                <Link
                  key={link.href}
                  to={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center justify-between rounded-xl px-3 py-3.5 text-base font-semibold transition-colors duration-150 ${
                    active ? 'bg-spark text-ink' : 'text-white hover:bg-white/15'
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                  {active && <span className="text-xs font-bold uppercase tracking-[0.16em] text-ink/70">Current page</span>}
                </Link>
              );
            })}
            <Button href="/kits" variant="secondary" className="mt-3 justify-center" onClick={() => setOpen(false)}>
              Explore kits
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
