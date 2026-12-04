import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Volume2, VolumeX, X } from 'lucide-react';
import { DLogo } from './BrandIcons';
import { NAV_PAGES, type PageId } from '../data/portfolioData';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const PRIMARY_PAGES: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Internship Experience' },
  { id: 'certifications', label: 'Certifications' },
];

const MORE_PAGES: { id: PageId; label: string; desc: string }[] = [
  { id: 'achievements', label: 'Achievements', desc: 'Drawing 1st Place, Essays & Awards' },
  { id: 'sports', label: 'Sports', desc: 'Box Cricket, Chess, Carrom & Throwball' },
  { id: 'creative', label: 'Creative Activities', desc: 'Art, Rangoli & Technical Posters' },
  { id: 'volunteering', label: 'NSS & Volunteering', desc: 'Social Service & Campus Volunteering' },
];

export function Navbar({
  activePage,
  onNavigate,
  soundEnabled,
  onToggleSound,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isMoreActive = MORE_PAGES.some((item) => item.id === activePage);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMoreOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMoreOpen(false);
    setMobileOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-blue-200/70 shadow-[0_4px_24px_-12px_rgba(15,37,87,0.12)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Zone 1: Custom Geometric D Logo + Name (returns to introductory Landing Page) */}
        <button
          type="button"
          onClick={() => handleSelect('landing')}
          className="flex items-center gap-2 text-left whitespace-nowrap shrink-0 rounded-xl p-1 -ml-1 hover:bg-blue-50/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <DLogo className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 shadow-xs rounded-xl" />
          <span className="text-sm sm:text-base font-bold tracking-tight text-[#0F2557]">
            Dikshitha Naik
          </span>
        </button>

        {/* Zone 2: Ordered Desktop Navigation (1..7 + More for 8..11) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-0.5 xl:gap-1 text-xs xl:text-[13px] font-semibold"
        >
          {PRIMARY_PAGES.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`px-2.5 py-1.5 rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  isActive
                    ? 'bg-blue-100/90 text-[#0F2557] shadow-2xs'
                    : 'text-[#334E7B] hover:text-[#0F2557] hover:bg-blue-50/70'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                isMoreActive || moreOpen
                  ? 'bg-blue-100/90 text-[#0F2557]'
                  : 'text-[#334E7B] hover:text-[#0F2557] hover:bg-blue-50/70'
              }`}
            >
              <span>More</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  moreOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {moreOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-white/95 backdrop-blur-lg border border-blue-200/80 shadow-xl p-2 z-50">
                {MORE_PAGES.map((sub) => {
                  const subActive = activePage === sub.id;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => handleSelect(sub.id)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl transition-colors block ${
                        subActive
                          ? 'bg-blue-100/80 text-[#0F2557]'
                          : 'text-[#0F2557] hover:bg-blue-50/80'
                      }`}
                    >
                      <div className="text-xs font-bold">{sub.label}</div>
                      <div className="text-[11px] text-[#4A6491] mt-0.5">{sub.desc}</div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Sound On/Off Control + Contact (#12 Last) + Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            data-sound-toggle="true"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Turn tap sound off' : 'Turn tap sound on'}
            title={soundEnabled ? 'Tap sound: On' : 'Tap sound: Off'}
            className={`inline-flex items-center gap-1.5 px-2.5 h-9 rounded-xl border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
              soundEnabled
                ? 'bg-sky-50 border-blue-200 text-[#0F2557] hover:bg-sky-100/80'
                : 'bg-white/90 border-slate-200 text-slate-500 hover:bg-slate-50'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-[#1D4ED8]" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-slate-400" />
            )}
            <span className="hidden xl:inline">{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelect('contact')}
            className={`hidden sm:inline-flex items-center justify-center px-3.5 py-2 text-xs font-semibold rounded-xl shadow-xs transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
              activePage === 'contact'
                ? 'bg-[#0F2557] text-white'
                : 'text-white bg-gradient-to-r from-[#0F2557] via-[#1D4ED8] to-[#0891B2] hover:opacity-95'
            }`}
          >
            Contact
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-blue-200 bg-white/90 text-[#0F2557] hover:bg-blue-50 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Drawer covering all 12 pages in exact order */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-blue-200/70 bg-white/95 backdrop-blur-lg px-5 py-4 max-h-[80vh] overflow-y-auto">
          <nav className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm font-semibold">
            {NAV_PAGES.map((page) => {
              const isActive = activePage === page.id;
              return (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => handleSelect(page.id)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left transition-colors ${
                    isActive
                      ? 'bg-gradient-to-r from-[#0F2557] to-[#1D4ED8] text-white'
                      : 'text-[#0F2557] hover:bg-blue-50'
                  }`}
                >
                  <span>{page.label}</span>
                  <span
                    className={`text-[11px] font-mono ${
                      isActive ? 'text-sky-200' : 'text-[#4A6491]'
                    }`}
                  >
                    {page.sectionCode}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
