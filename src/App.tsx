import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Code2,
  Compass,
  Cpu,
  Download,
  Expand,
  FolderGit2,
  GraduationCap,
  HeartHandshake,
  Home,
  Layers,
  Mail,
  Palette,
  Sparkles,
  Trophy,
  User,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { DLogo, GitHubIcon, LinkedInIcon } from './components/BrandIcons';
import { ImageWithFallback } from './components/ImageWithFallback';
import { LightboxModal, type LightboxAsset } from './components/LightboxModal';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import {
  HERO_HIGHLIGHTS,
  NAV_PAGES,
  PROFILE_INFO,
  type PageId,
  type ProjectItem,
} from './data/portfolioData';
import {
  AboutPage,
  CertificationsPage,
  EducationPage,
  ExperiencePage,
  ProjectsPage,
  SkillsPage,
} from './pages/AcademicAndCareerPages';
import {
  AchievementsPage,
  ContactPage,
  CreativeActivitiesPage,
  SportsPage,
  VolunteeringPage,
} from './pages/ActivitiesAndContactPages';
import { downloadDikshithaResumePdf } from './utils/generateResumePdf';
import { playTapSound } from './utils/tapSound';

const VALID_PAGE_IDS = new Set<PageId>(['landing', ...NAV_PAGES.map((p) => p.id)]);
const SOUND_STORAGE_KEY = 'dikshitha_portfolio_tap_sound';

function resolvePageFromLocation(): PageId {
  if (typeof window === 'undefined') return 'landing';
  const pathSegments = window.location.pathname
    .replace(/^\/+|\/+$/g, '')
    .split('/')
    .filter(Boolean);
  const lastSegment = pathSegments[pathSegments.length - 1]?.toLowerCase() as PageId | undefined;
  if (
    lastSegment &&
    lastSegment !== ('index.html' as PageId) &&
    VALID_PAGE_IDS.has(lastSegment)
  ) {
    return lastSegment;
  }
  return 'landing';
}

function getInitialSoundEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const saved = window.localStorage.getItem(SOUND_STORAGE_KEY);
    return saved === null ? true : saved === 'true';
  } catch {
    return true;
  }
}

function getDirectoryIcon(id: PageId) {
  switch (id) {
    case 'home':
      return <Home className="w-4 h-4" />;
    case 'about':
      return <User className="w-4 h-4" />;
    case 'education':
      return <GraduationCap className="w-4 h-4" />;
    case 'skills':
      return <Code2 className="w-4 h-4" />;
    case 'projects':
      return <FolderGit2 className="w-4 h-4" />;
    case 'experience':
      return <Briefcase className="w-4 h-4" />;
    case 'certifications':
      return <BookOpen className="w-4 h-4" />;
    case 'achievements':
      return <Award className="w-4 h-4" />;
    case 'sports':
      return <Trophy className="w-4 h-4" />;
    case 'creative':
      return <Palette className="w-4 h-4" />;
    case 'volunteering':
      return <HeartHandshake className="w-4 h-4" />;
    case 'contact':
      return <Mail className="w-4 h-4" />;
    default:
      return <Compass className="w-4 h-4" />;
  }
}

export function App() {
  const [activePage, setActivePage] = useState<PageId>(resolvePageFromLocation);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(getInitialSoundEnabled);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const [lightboxItems, setLightboxItems] = useState<LightboxAsset[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (window.location.hash && (window.location.pathname === '/' || window.location.pathname === '/index.html')) {
      window.history.replaceState({ page: 'landing' }, '', '/');
    }

    const syncRoute = () => {
      const next = resolvePageFromLocation();
      setActivePage(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  // Global soft tap sound on user-initiated clicks/taps (never auto-plays on load)
  useEffect(() => {
    const handlePointerTap = (event: PointerEvent) => {
      if (!soundEnabled) return;
      const target = event.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest('button, a, [role="button"], [role="tab"]');
      if (!interactive) return;
      if (interactive.hasAttribute('data-sound-toggle')) return;
      if (interactive instanceof HTMLButtonElement && interactive.disabled) return;
      playTapSound(true);
    };

    const handleKeyboardTap = (event: KeyboardEvent) => {
      if (!soundEnabled) return;
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const target = event.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest('button, a, [role="button"], [role="tab"]');
      if (!interactive) return;
      if (interactive.hasAttribute('data-sound-toggle')) return;
      if (interactive instanceof HTMLButtonElement && interactive.disabled) return;
      playTapSound(true);
    };

    document.addEventListener('pointerdown', handlePointerTap, { passive: true });
    document.addEventListener('keydown', handleKeyboardTap, { passive: true });
    return () => {
      document.removeEventListener('pointerdown', handlePointerTap);
      document.removeEventListener('keydown', handleKeyboardTap);
    };
  }, [soundEnabled]);

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SOUND_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage write restriction
      }
      if (next) {
        playTapSound(true);
      }
      return next;
    });
  };

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    const targetPath = page === 'landing' ? '/' : `/${page}`;
    if (window.location.pathname !== targetPath || window.location.hash !== '') {
      window.history.pushState({ page }, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openSingleLightbox = (asset: LightboxAsset) => {
    setLightboxItems([asset]);
    setLightboxIndex(0);
  };

  const openGalleryLightbox = (items: LightboxAsset[], startIndex: number) => {
    setLightboxItems(items);
    setLightboxIndex(startIndex);
  };

  const exploreDirectory = () => {
    const el = document.getElementById('portfolio-directory');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      handleNavigate('about');
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-gradient-to-br from-[#EEF4FF] via-[#E4EEFF] to-[#E8F7FC] text-[#0F2557] overflow-x-hidden">
      {/* Floating Sky Blue, Soft Lavender & Cyan Atmospheric Shapes */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="animate-float-slow absolute -top-28 -left-24 w-[480px] h-[480px] rounded-full bg-sky-200/55 blur-3xl" />
        <div className="animate-float-slow absolute top-32 -right-24 w-[430px] h-[430px] rounded-full bg-indigo-200/45 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 w-[520px] h-[360px] rounded-full bg-cyan-200/45 blur-3xl" />
      </div>

      {/* Introductory Landing Screen BEFORE Home */}
      {activePage === 'landing' ? (
        <main
          key="landing"
          className="animate-page-enter relative flex-1 min-h-screen flex flex-col justify-between px-5 sm:px-8 py-6 sm:py-8 overflow-hidden"
        >
          {/* Futuristic Curved Arc & Floating 3D Geometric Shapes + Light Particles */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-0 overflow-hidden"
          >
            <svg
              viewBox="0 0 1440 420"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute inset-x-0 top-0 w-full h-[360px] opacity-65"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="landingWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#DBEAFE" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="#EDE9FE" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#CFFAFE" stopOpacity="0.85" />
                </linearGradient>
              </defs>
              <path
                d="M0 240C320 340 580 120 940 210C1190 272 1330 230 1440 165V0H0V240Z"
                fill="url(#landingWaveGrad)"
              />
            </svg>

            {/* Floating 3D Translucent Geometric Rings & Shapes */}
            <div className="animate-float-slow hidden md:block absolute top-24 left-[7%] w-24 h-24 rounded-3xl rotate-12 border border-blue-300/70 bg-gradient-to-br from-white/75 via-sky-100/50 to-indigo-100/40 backdrop-blur-md shadow-[0_20px_45px_-18px_rgba(37,99,235,0.45)]" />
            <div className="animate-float-reverse hidden md:block absolute top-36 right-[8%] w-28 h-28 rounded-full border-2 border-cyan-300/60 bg-gradient-to-tr from-white/65 via-cyan-100/45 to-blue-200/40 backdrop-blur-md shadow-[0_20px_50px_-15px_rgba(8,145,178,0.35)]" />
            <div className="animate-float hidden lg:block absolute bottom-28 left-[11%] w-16 h-16 rounded-2xl -rotate-12 border border-violet-300/60 bg-gradient-to-br from-[#EDE9FE]/80 to-[#DBEAFE]/70 backdrop-blur-sm shadow-lg" />
            <div className="animate-float-slow hidden lg:block absolute bottom-24 right-[12%] w-20 h-20 rounded-full border border-blue-300/60 bg-gradient-to-br from-[#67E8F9]/30 to-[#2563EB]/20 backdrop-blur-sm shadow-lg" />

            {/* Subtle Animated Glowing Particles */}
            <span className="animate-pulse-soft absolute top-[22%] left-[22%] w-2.5 h-2.5 rounded-full bg-[#2563EB]/45 shadow-[0_0_12px_rgba(37,99,235,0.6)]" />
            <span
              className="animate-pulse-soft absolute top-[30%] right-[24%] w-3 h-3 rounded-full bg-[#0891B2]/45 shadow-[0_0_14px_rgba(103,232,249,0.85)]"
              style={{ animationDelay: '1.1s' }}
            />
            <span
              className="animate-pulse-soft absolute bottom-[26%] left-[26%] w-2 h-2 rounded-full bg-[#6366F1]/45 shadow-[0_0_10px_rgba(99,102,241,0.55)]"
              style={{ animationDelay: '2.2s' }}
            />
            <span
              className="animate-pulse-soft absolute bottom-[32%] right-[22%] w-2.5 h-2.5 rounded-full bg-[#2563EB]/40 shadow-[0_0_12px_rgba(37,99,235,0.55)]"
              style={{ animationDelay: '1.7s' }}
            />
          </div>

          {/* Landing Top Bar: Custom D Logo, Name, Minimal Welcome Indicator & Sound Toggle */}
          <header className="relative z-10 max-w-6xl w-full mx-auto flex items-center justify-between gap-4 px-4 py-3 rounded-2xl bg-white/65 backdrop-blur-lg border border-blue-200/75 shadow-[0_8px_30px_-14px_rgba(16,42,86,0.16)]">
            <div className="flex items-center gap-3">
              <DLogo className="w-9 h-9 rounded-xl shadow-xs" />
              <div>
                <span className="block text-sm sm:text-base font-bold tracking-tight text-[#102A56]">
                  {PROFILE_INFO.shortName}
                </span>
                <span className="hidden sm:block text-[11px] font-medium text-[#4A6491]">
                  Computer Engineering Portfolio
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3">
              <span className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#DBEAFE]/80 to-[#EDE9FE]/80 border border-blue-200/80 text-[11px] font-semibold text-[#102A56]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse-soft" />
                Welcome · Digital Portfolio
              </span>

              <button
                type="button"
                data-sound-toggle="true"
                onClick={handleToggleSound}
                aria-pressed={soundEnabled}
                aria-label={soundEnabled ? 'Turn tap sound off' : 'Turn tap sound on'}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold backdrop-blur-sm transition-colors ${
                  soundEnabled
                    ? 'bg-white/90 border-blue-200 text-[#102A56] hover:bg-white'
                    : 'bg-white/70 border-slate-200 text-slate-500 hover:bg-white'
                }`}
              >
                {soundEnabled ? (
                  <Volume2 className="w-3.5 h-3.5 text-[#2563EB]" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5 text-slate-400" />
                )}
                <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
              </button>
            </div>
          </header>

          {/* Centerpiece Welcome Hero + Floating Glass Cards (Zero Contact Content) */}
          <div className="relative z-10 max-w-5xl w-full mx-auto my-auto py-8 sm:py-10 space-y-6">
            <div className="relative p-8 sm:p-12 lg:p-14 rounded-[2.25rem] bg-white/75 backdrop-blur-xl border border-blue-200/85 shadow-[0_32px_80px_-24px_rgba(16,42,86,0.22)] text-center overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-20 w-72 h-72 rounded-full bg-gradient-to-br from-[#67E8F9]/35 via-[#DBEAFE]/60 to-[#EDE9FE]/55 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-20 w-72 h-72 rounded-full bg-gradient-to-tr from-[#DBEAFE]/70 via-[#67E8F9]/35 to-blue-100/50 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#2563EB]/45 to-transparent"
              />

              <div className="relative flex flex-col items-center space-y-6">
                <div className="animate-float p-3.5 rounded-3xl bg-gradient-to-br from-white via-[#DBEAFE]/65 to-[#EDE9FE]/65 border border-blue-200/90 shadow-[0_14px_34px_-10px_rgba(37,99,235,0.3)]">
                  <DLogo className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl" />
                </div>

                <div className="space-y-3.5 max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#DBEAFE] via-[#E0F2FE] to-[#EDE9FE] border border-blue-200/90 text-xs sm:text-sm font-semibold text-[#102A56] shadow-2xs">
                    <Sparkles className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>Welcome to My Digital Space.</span>
                  </div>

                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight bg-gradient-to-r from-[#102A56] via-[#1E40AF] to-[#0891B2] bg-clip-text text-transparent leading-[1.08] py-0.5">
                    {PROFILE_INFO.shortName}
                  </h1>

                  <p className="text-sm sm:text-base font-bold text-[#2563EB] tracking-wide">
                    Computer Engineering Student | Aspiring Software Developer
                  </p>

                  <p className="text-base sm:text-lg leading-relaxed text-[#334E7B] max-w-xl mx-auto">
                    Combining engineering precision, visual creativity, and modern frontend
                    architecture to build thoughtful, practical digital products.
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleNavigate('home')}
                    className="group relative inline-flex items-center gap-2.5 px-8 py-4 text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#102A56] via-[#2563EB] to-[#0891B2] rounded-2xl hover:shadow-[0_18px_42px_-10px_rgba(37,99,235,0.68)] hover:-translate-y-0.5 shadow-[0_14px_34px_-10px_rgba(37,99,235,0.55)] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                  >
                    <span>Explore My Portfolio</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>

            {/* 3 Floating Glassmorphism Highlight Cards (Zero Contact Content) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 sm:p-5 rounded-2xl bg-white/70 backdrop-blur-lg border border-blue-200/80 shadow-[0_14px_32px_-16px_rgba(16,42,86,0.18)] flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#102A56] to-[#2563EB] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Layers className="w-4 h-4" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-[#102A56]">Frontend & UI Craft</h2>
                  <p className="text-xs text-[#4A6491] mt-0.5 leading-relaxed">
                    Responsive interfaces with clean visual structure and interactive polish.
                  </p>
                </div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-white/70 backdrop-blur-lg border border-blue-200/80 shadow-[0_14px_32px_-16px_rgba(16,42,86,0.18)] flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#0891B2] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Cpu className="w-4 h-4" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-[#102A56]">AI-Assisted Systems</h2>
                  <p className="text-xs text-[#4A6491] mt-0.5 leading-relaxed">
                    Practical builds spanning voice commerce, campus portals, and Docker workflows.
                  </p>
                </div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-white/70 backdrop-blur-lg border border-blue-200/80 shadow-[0_14px_32px_-16px_rgba(16,42,86,0.18)] flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1E40AF] to-[#6366F1] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <GraduationCap className="w-4 h-4" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-[#102A56]">Academic & Growth</h2>
                  <p className="text-xs text-[#4A6491] mt-0.5 leading-relaxed">
                    Diploma 91.71% (A+), B.Tech at VCET Vasai, and Elite Forums internship.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 max-w-6xl w-full mx-auto text-center text-xs text-[#4A6491]">
            Click “Explore My Portfolio” to enter Home and navigate across all 12 portfolio sections.
          </div>
        </main>
      ) : (
        <>
          <Navbar
            activePage={activePage}
            onNavigate={handleNavigate}
            soundEnabled={soundEnabled}
            onToggleSound={handleToggleSound}
          />

          <main className="no-print flex-1">
            {activePage === 'home' && (
              <div key="home" className="animate-page-enter">
                {/* HOME PAGE — Two-Column Hero with Photo BESIDE Introduction */}
                <section className="max-w-6xl mx-auto px-5 sm:px-6 pt-10 pb-14 lg:pt-14 lg:pb-16">
                  <div className="p-6 sm:p-10 lg:p-12 rounded-[2rem] bg-white/75 backdrop-blur-lg border border-blue-200/85 shadow-[0_24px_60px_-20px_rgba(16,42,86,0.18)] relative overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-16 right-16 w-48 h-48 rounded-full bg-gradient-to-br from-[#67E8F9]/45 via-sky-200/50 to-[#EDE9FE]/50 blur-2xl"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-16 -left-12 w-56 h-56 rounded-full bg-gradient-to-tr from-cyan-200/50 to-blue-100/45 blur-2xl"
                    />

                    <div className="relative grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
                      {/* Left: Introduction & Primary CTAs */}
                      <div className="md:col-span-7 flex flex-col justify-between space-y-6">
                        <div className="space-y-4">
                          <p className="text-xs sm:text-sm font-semibold text-[#2563EB] tracking-wide">
                            {PROFILE_INFO.role}
                          </p>

                          <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-[#102A56] leading-[1.08] [text-wrap:balance]">
                            Hi, I’m {PROFILE_INFO.shortName}.
                          </h1>

                          <p className="text-lg sm:text-xl font-semibold text-[#1E3A8A] leading-snug max-w-xl">
                            Computer Engineering student & aspiring software developer crafting clean,
                            practical web applications.
                          </p>

                          <p className="text-sm sm:text-base leading-relaxed text-[#334E7B] max-w-xl">
                            Passionate about frontend development, AI-powered software tools, product
                            engineering, and turning real-world ideas into polished digital products.
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 pt-2">
                          <button
                            type="button"
                            onClick={() => handleNavigate('projects')}
                            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#102A56] via-[#2563EB] to-[#0891B2] rounded-xl hover:opacity-95 shadow-[0_10px_24px_-10px_rgba(37,99,235,0.5)] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                          >
                            View My Projects
                            <ArrowRight className="w-4 h-4" />
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              downloadDikshithaResumePdf();
                              setResumeOpen(true);
                            }}
                            className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#102A56] bg-sky-50/95 border border-blue-200 rounded-xl hover:bg-sky-100/80 shadow-xs transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                          >
                            <Download className="w-4 h-4 text-[#2563EB]" />
                            Download Resume
                          </button>

                          <a
                            href={PROFILE_INFO.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#2563EB] bg-white/95 border border-blue-200 rounded-xl hover:bg-blue-50 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                          >
                            <LinkedInIcon className="w-4 h-4" />
                            LinkedIn
                          </a>

                          <button
                            type="button"
                            onClick={exploreDirectory}
                            className="inline-flex items-center gap-1.5 px-3.5 py-3 text-sm font-semibold text-[#334E7B] hover:text-[#102A56] hover:bg-blue-50/70 rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                          >
                            Browse Sections
                          </button>
                        </div>
                      </div>

                      {/* Right: Profile Photograph RIGHT BESIDE the introduction */}
                      <div className="md:col-span-5 flex items-center justify-center relative">
                        <div
                          aria-hidden="true"
                          className="animate-float-reverse hidden sm:block absolute -top-3 right-3 w-14 h-14 rounded-2xl border border-cyan-300/70 bg-gradient-to-br from-[#67E8F9]/35 to-[#EDE9FE]/55 backdrop-blur-sm shadow-sm"
                        />
                        <div
                          aria-hidden="true"
                          className="animate-pulse-soft hidden sm:block absolute -bottom-3 left-3 w-12 h-12 rounded-full border border-blue-300/70 bg-gradient-to-tr from-[#DBEAFE]/80 to-[#67E8F9]/45 backdrop-blur-sm shadow-sm"
                        />

                        <div className="animate-float relative w-full max-w-sm rounded-3xl p-3 bg-gradient-to-br from-white/95 via-[#DBEAFE]/85 to-[#EDE9FE]/80 border border-blue-200/90 shadow-[0_22px_54px_-14px_rgba(37,99,235,0.32)] ring-1 ring-cyan-200/60">
                          <button
                            type="button"
                            onClick={() =>
                              openSingleLightbox({
                                src: PROFILE_INFO.profileImage,
                                title: PROFILE_INFO.fullName,
                                subtitle: PROFILE_INFO.role,
                                alt: 'Portrait photograph of Dikshitha Purushottam Naik',
                              })
                            }
                            aria-label="Enlarge profile photograph"
                            className="group relative block w-full aspect-[4/4.3] rounded-2xl overflow-hidden bg-sky-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                          >
                            <ImageWithFallback
                              src={PROFILE_INFO.profileImage}
                              alt="Portrait photograph of Dikshitha Purushottam Naik"
                              title={PROFILE_INFO.shortName}
                              className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                              containerClassName="w-full h-full"
                            />
                            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#102A56] bg-white/95 backdrop-blur-xs rounded-lg border border-blue-200 shadow-xs">
                              <Expand className="w-3.5 h-3.5 text-[#2563EB]" />
                              View Photo
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 4-Column Highlights Strip */}
                  <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                    {HERO_HIGHLIGHTS.map((item) => (
                      <div
                        key={item.label}
                        className="p-5 rounded-2xl bg-white/75 backdrop-blur-md border border-blue-200/80 shadow-xs"
                      >
                        <div className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2557] font-mono tabular-nums">
                          {item.value}
                        </div>
                        <div className="text-sm font-semibold text-[#1E3A8A] mt-1">
                          {item.label}
                        </div>
                        <div className="text-xs text-[#4A6491] mt-0.5">{item.detail}</div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* PORTFOLIO SECTIONS DIRECTORY — Ordered 02..12 with Contact Last */}
                <section
                  id="portfolio-directory"
                  className="max-w-6xl mx-auto px-5 sm:px-6 pb-20 space-y-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-[#1D4ED8] mb-1">
                        Portfolio Sections
                      </p>
                      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2557]">
                        Explore Each Section
                      </h2>
                    </div>
                    <p className="text-xs sm:text-sm text-[#334E7B]">
                      Select any card to jump directly into its dedicated page.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                    {NAV_PAGES.filter((page) => page.id !== 'home').map((page) => (
                      <button
                        key={page.id}
                        type="button"
                        onClick={() => handleNavigate(page.id)}
                        className="group text-left p-5 sm:p-6 rounded-2xl bg-white/80 backdrop-blur-md border border-blue-200/80 shadow-xs hover:shadow-md hover:-translate-y-0.5 hover:border-blue-300 transition-all duration-150 flex items-start justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center gap-2.5">
                            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#0F2557] to-[#1D4ED8] text-white flex items-center justify-center shadow-2xs shrink-0">
                              {getDirectoryIcon(page.id)}
                            </span>
                            <span className="text-xs font-mono font-semibold text-[#1D4ED8]">
                              {page.sectionCode}
                            </span>
                          </div>
                          <h3 className="text-base font-bold text-[#0F2557] group-hover:text-[#1D4ED8] transition-colors">
                            {page.label}
                          </h3>
                          <p className="text-xs text-[#4A6491] leading-relaxed">{page.shortDesc}</p>
                        </div>

                        <ArrowRight className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-1 transition-transform duration-150 group-hover:translate-x-1" />
                      </button>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {activePage === 'about' && (
              <AboutPage
                onNavigate={handleNavigate}
                openSingleLightbox={openSingleLightbox}
                openGalleryLightbox={openGalleryLightbox}
              />
            )}

            {activePage === 'education' && (
              <EducationPage
                onNavigate={handleNavigate}
                openSingleLightbox={openSingleLightbox}
                openGalleryLightbox={openGalleryLightbox}
              />
            )}

            {activePage === 'skills' && (
              <SkillsPage
                onNavigate={handleNavigate}
                openSingleLightbox={openSingleLightbox}
                openGalleryLightbox={openGalleryLightbox}
              />
            )}

            {activePage === 'projects' && (
              <ProjectsPage
                onNavigate={handleNavigate}
                openSingleLightbox={openSingleLightbox}
                openGalleryLightbox={openGalleryLightbox}
                onSelectProject={setSelectedProject}
              />
            )}

            {activePage === 'experience' && (
              <ExperiencePage
                onNavigate={handleNavigate}
                openSingleLightbox={openSingleLightbox}
                openGalleryLightbox={openGalleryLightbox}
              />
            )}

            {activePage === 'certifications' && (
              <CertificationsPage
                onNavigate={handleNavigate}
                openSingleLightbox={openSingleLightbox}
                openGalleryLightbox={openGalleryLightbox}
              />
            )}

            {activePage === 'achievements' && (
              <AchievementsPage
                openSingleLightbox={openSingleLightbox}
                openGalleryLightbox={openGalleryLightbox}
              />
            )}

            {activePage === 'sports' && (
              <SportsPage
                openSingleLightbox={openSingleLightbox}
                openGalleryLightbox={openGalleryLightbox}
              />
            )}

            {activePage === 'creative' && (
              <CreativeActivitiesPage
                openSingleLightbox={openSingleLightbox}
                openGalleryLightbox={openGalleryLightbox}
              />
            )}

            {activePage === 'volunteering' && (
              <VolunteeringPage
                openSingleLightbox={openSingleLightbox}
                openGalleryLightbox={openGalleryLightbox}
              />
            )}

            {activePage === 'contact' && <ContactPage />}
          </main>

          <footer className="no-print border-t border-blue-200/80 bg-white/75 backdrop-blur-md">
            <div className="max-w-6xl mx-auto px-5 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#4A6491]">
              <div className="flex items-center gap-3">
                <DLogo className="w-7 h-7 rounded-lg shrink-0" />
                <div>
                  <div className="font-bold text-[#0F2557]">{PROFILE_INFO.fullName}</div>
                  <div>
                    {PROFILE_INFO.location} · {PROFILE_INFO.email}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => handleNavigate('home')}
                  className="hover:text-[#0F2557] font-medium transition-colors"
                >
                  Home
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigate('projects')}
                  className="hover:text-[#0F2557] font-medium transition-colors"
                >
                  Projects
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigate('certifications')}
                  className="hover:text-[#0F2557] font-medium transition-colors"
                >
                  Certifications
                </button>
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="hover:text-[#0F2557] font-medium transition-colors"
                >
                  Resume PDF
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigate('contact')}
                  className="hover:text-[#0F2557] font-medium transition-colors"
                >
                  Contact
                </button>
                <a
                  href={PROFILE_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="text-[#1D4ED8] hover:text-[#0F2557] transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="text-[#0F2557] hover:text-[#1D4ED8] transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </footer>
        </>
      )}

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onEnlargeScreenshot={(proj) => {
          if (proj.screenshot) {
            openSingleLightbox({
              src: proj.screenshot,
              title: `Project ${proj.number}: ${proj.title}`,
              subtitle: `${proj.status} · ${proj.category}`,
              alt: proj.screenshotAlt || proj.title,
            });
          }
        }}
      />

      <LightboxModal
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default App;
