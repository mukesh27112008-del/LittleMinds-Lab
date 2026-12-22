import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#stories', label: 'Stories' },
  { href: '#quiz', label: 'Quiz' },
  { href: '#coloring', label: 'Coloring' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#DCE7EE]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-8">
        <a
          href="#home"
          className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0369A1] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:ring-offset-2 rounded-lg"
        >
          Bal Duniya
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-base font-bold text-[#334B5B]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#F5B700] hover:text-[#182935] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#quiz"
            className="hidden sm:inline-flex items-center justify-center min-h-[42px] px-5 py-2 rounded-2xl bg-[#0369A1] hover:bg-[#075985] text-white font-display font-semibold text-base whitespace-nowrap shrink-0 transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:ring-offset-2"
          >
            Start Quiz
          </a>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl text-[#182935] hover:bg-[#EDF7FD] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1]"
          >
            {menuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#DCE7EE] bg-white px-4 py-3 animate-gentle-pop"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center min-h-[48px] px-4 rounded-xl font-display text-lg font-semibold text-[#182935] hover:bg-[#EDF7FD] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
