import { useEffect, useState } from 'react';
import { Dumbbell, Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Programs', href: '#programs' },
  { label: 'Plans', href: '#plans' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Location', href: '#location' },
];

export default function Navbar({ onOpenTrial }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <header className="fixed top-0 right-0 left-0 z-50 flex justify-center px-4 pt-4 sm:px-6">
      <nav
        className={`liquid-glass flex w-full items-center justify-between rounded-2xl transition-all duration-300 ${
          scrolled
            ? 'max-w-4xl px-4 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.7)]'
            : 'max-w-6xl px-5 py-3.5'
        }`}
        aria-label="Primary Navigation"
      >
        {/* Brand Wordmark */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400/25 to-cyan-400/20 border border-emerald-400/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition-transform duration-300 group-hover:scale-105">
            <Dumbbell className="h-4.5 w-4.5 text-emerald-400" />
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight text-white">
            La Fit <span className="text-emerald-400">GYM</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition-colors duration-200 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenTrial('1-Day Free Pass')}
            className="btn-glow-emerald hidden cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold text-slate-950 sm:inline-flex"
          >
            Book Free Trial
            <ArrowUpRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="liquid-glass-pill flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-slate-200 transition hover:text-white md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Glass Drawer */}
      {mobileOpen && (
        <div className="liquid-glass fixed inset-x-4 top-20 z-40 flex flex-col gap-2 rounded-2xl p-5 md:hidden animate-in fade-in slide-in-from-top-3 duration-200">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="rounded-xl px-3.5 py-2.5 text-base font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <div className="my-1 h-px bg-white/10" />
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenTrial('1-Day Free Pass');
            }}
            className="btn-glow-emerald flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-950"
          >
            Book Free Trial
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </header>
  );
}
