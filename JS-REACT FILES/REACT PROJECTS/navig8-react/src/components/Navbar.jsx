const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'tracks', label: 'Tracks' },
  { id: 'roadmap', label: 'Roadmap' },
  { id: 'blogs', label: 'Articles' },
  { id: 'profile', label: 'Profile' },
];

function Navbar({
  activeScreen,
  onSelectScreen,
  selectedTrack,
  isDark,
  onToggleDark,
  isMobileMenuOpen,
  onToggleMobileMenu,
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-white/10 dark:bg-[#161925]/95">
      <div className="mx-auto flex max-w-[1100px] items-center justify-between gap-4 px-5 py-3.5">
        <button
          type="button"
          onClick={() => onSelectScreen('home')}
          className="flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] rounded-md"
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-300 bg-slate-900 text-xs font-bold text-[#EFCD68] font-mono dark:border-[#EFCD68]/40 dark:bg-[#1f2b3e]"
            aria-hidden="true"
          >
            N8
          </span>
          <span className="text-base font-bold tracking-tight text-slate-900 dark:text-[#F3F4F6]">
            Navig8<span className="text-emerald-600 dark:text-[#03C988]">.tech</span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectScreen(item.id)}
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] ${
                  isActive
                    ? 'bg-slate-900 text-white dark:bg-[#233950] dark:text-[#EFCD68]'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-[#99A3B6] dark:hover:bg-[#1c2436] dark:hover:text-[#F3F4F6]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {selectedTrack && (
            <span className="hidden rounded-full border border-emerald-600/30 bg-emerald-50 px-2.5 py-1 font-mono text-xs font-medium text-emerald-700 lg:inline-block dark:border-[#03C988]/30 dark:bg-[#08312B] dark:text-[#03C988]">
              {selectedTrack}
            </span>
          )}

          <button
            type="button"
            onClick={onToggleDark}
            aria-pressed={isDark}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] dark:border-white/15 dark:bg-[#1f2b3e] dark:text-[#F3F4F6] dark:hover:bg-[#233950]"
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {isDark ? (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </>
              ) : (
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              )}
            </svg>
            <span>{isDark ? 'Light' : 'Dark'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex items-center justify-center rounded-md border border-slate-300 p-1.5 text-slate-700 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFCD68] md:hidden dark:border-white/15 dark:text-[#F3F4F6] dark:hover:bg-[#1c2436]"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {isMobileMenuOpen ? (
                <path d="M18 6 6 18M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <nav
          className="border-t border-slate-200 bg-white px-5 py-3 md:hidden dark:border-white/10 dark:bg-[#161925]"
          aria-label="Mobile Navigation"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeScreen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectScreen(item.id)}
                  className={`rounded-md px-3 py-2 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-slate-900 text-white dark:bg-[#233950] dark:text-[#EFCD68]'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-[#99A3B6] dark:hover:bg-[#1c2436]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
