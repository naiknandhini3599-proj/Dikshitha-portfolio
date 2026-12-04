import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Code2,
  Expand,
  GraduationCap,
} from 'lucide-react';
import { GitHubIcon } from '../components/BrandIcons';
import { ImageWithFallback } from '../components/ImageWithFallback';
import type { LightboxAsset } from '../components/LightboxModal';
import {
  CERTIFICATIONS,
  EDUCATION,
  INTERNSHIPS,
  PROFILE_INFO,
  PROJECTS,
  SKILL_GROUPS,
  type CertificationItem,
  type PageId,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';

interface SharedPageProps {
  onNavigate: (page: PageId) => void;
  openSingleLightbox: (asset: LightboxAsset) => void;
  openGalleryLightbox: (items: LightboxAsset[], startIndex: number) => void;
}

export function AboutPage({ onNavigate, openSingleLightbox }: SharedPageProps) {
  return (
    <section className="animate-page-enter max-w-6xl mx-auto px-5 sm:px-6 py-12 sm:py-16 space-y-8">
      <div>
        <p className="text-xs font-semibold text-[#1D4ED8] mb-1.5">02. About Me</p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2557]">
          Computer Engineering Foundation & Product Curiosity
        </h1>
      </div>

      <div className="p-7 sm:p-10 rounded-3xl bg-white/80 backdrop-blur-md border border-blue-200/80 shadow-[0_14px_38px_-14px_rgba(15,37,87,0.12)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() =>
                openSingleLightbox({
                  src: PROFILE_INFO.workspaceImage,
                  title: 'Developer Workspace & Coding Environment',
                  subtitle: PROFILE_INFO.fullName,
                  alt: 'Laptop workspace showing coding tools including VS Code and Eclipse IDE',
                })
              }
              className="group relative block w-full aspect-[4/3] rounded-2xl overflow-hidden border border-blue-200 bg-sky-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <ImageWithFallback
                src={PROFILE_INFO.workspaceImage}
                alt="Laptop workspace showing coding tools including VS Code and Eclipse IDE"
                title="Developer Workspace"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F2557] bg-white/95 rounded-lg border border-blue-200 shadow-xs">
                <Expand className="w-3.5 h-3.5 text-[#1D4ED8]" />
                View Workspace
              </span>
            </button>
          </div>

          <div className="lg:col-span-7 space-y-4 text-[15px] sm:text-base leading-relaxed text-[#334E7B]">
            <p>
              I am <strong className="text-[#0F2557]">{PROFILE_INFO.fullName}</strong>, a Computer
              Engineering student from <strong className="text-[#0F2557]">{PROFILE_INFO.location}</strong>{' '}
              currently pursuing my B.Tech at Vidyavardhini’s College of Engineering and Technology
              (VCET), Vasai, after completing my Diploma in Computer Engineering at VIVA Institute of
              Technology with <strong className="text-[#0F2557]">Grade A+ (91.71%)</strong>.
            </p>
            <p>
              My core interests lie in frontend development, AI-powered web applications, and
              building practical software products that solve everyday operational and business
              problems. Across projects like Business Performance & Revenue Analytics, VyapaarVoice,
              Smart Institutional CRM, and Global Reach, I focus on clean interfaces, structured
              workflows, and dependable implementation.
            </p>
            <p>
              Alongside academics and a completed 12-week Software Engineer internship at Elite
              Forums, I balance technical growth with creativity, sports discipline, and NSS
              community outreach—bringing curiosity, adaptability, and consistent effort to every
              team I join.
            </p>

            <div className="pt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('education')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-[#0F2557] via-[#1D4ED8] to-[#0891B2] rounded-xl hover:opacity-95 transition-all"
              >
                Explore Education
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0F2557] bg-white border border-blue-200 rounded-xl hover:bg-blue-50 transition-colors"
              >
                View Projects
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EducationPage({ openSingleLightbox }: SharedPageProps) {
  return (
    <section className="animate-page-enter max-w-6xl mx-auto px-5 sm:px-6 py-12 sm:py-16 space-y-8">
      <div>
        <p className="text-xs font-semibold text-[#1D4ED8] mb-1.5">03. Education Timeline</p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2557]">
          Academic Journey & Campus Foundations
        </h1>
        <p className="text-sm sm:text-base text-[#334E7B] mt-2 max-w-2xl">
          Chronological academic progression from high school distinction through completed
          engineering diploma to ongoing B.Tech studies.
        </p>
      </div>

      <div className="relative space-y-6">
        {EDUCATION.map((edu, idx) => (
          <div
            key={edu.id}
            className="p-6 sm:p-8 rounded-3xl bg-white/80 backdrop-blur-md border border-blue-200/80 shadow-[0_14px_38px_-14px_rgba(15,37,87,0.1)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className={edu.image ? 'lg:col-span-8 space-y-3' : 'lg:col-span-12 space-y-3'}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#1D4ED8]">
                    <GraduationCap className="w-4 h-4" />
                    <span className="font-mono">{edu.period}</span>
                    <span aria-hidden="true">·</span>
                    <span>{edu.completionState}</span>
                  </div>
                  <span className="text-xs font-mono font-semibold text-[#0F2557] bg-sky-100/80 border border-blue-200 px-3 py-1 rounded-lg">
                    {edu.statusOrScore}
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-[#0F2557]">
                  {idx + 1}. {edu.degree}
                </h2>
                <p className="text-sm font-semibold text-[#1E3A8A]">{edu.institution}</p>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#334E7B]">
                  {edu.details}
                </p>

                {edu.activities && edu.activities.length > 0 && (
                  <div className="pt-3 border-t border-blue-100">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8] mb-2">
                      Activities & Involvement
                    </div>
                    <ul className="space-y-1.5">
                      {edu.activities.map((act) => (
                        <li
                          key={act}
                          className="text-xs sm:text-sm text-[#334E7B] flex items-start gap-2"
                        >
                          <span aria-hidden="true" className="text-[#0891B2] font-bold">
                            —
                          </span>
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {edu.image && (
                <div className="lg:col-span-4">
                  <button
                    type="button"
                    onClick={() =>
                      openSingleLightbox({
                        src: edu.image!,
                        title: edu.institution,
                        subtitle: `${edu.degree} · ${edu.statusOrScore}`,
                        alt: edu.imageAlt || edu.institution,
                      })
                    }
                    className="group relative block w-full aspect-[4/3] rounded-2xl overflow-hidden border border-blue-200 bg-sky-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <ImageWithFallback
                      src={edu.image}
                      alt={edu.imageAlt || edu.institution}
                      title={edu.institution}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-[#0F2557] bg-white/95 rounded-lg border border-blue-200 shadow-xs">
                      <Expand className="w-3 h-3 text-[#1D4ED8]" />
                      Campus Photo
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function SkillsPage({ onNavigate }: SharedPageProps) {
  return (
    <section className="animate-page-enter max-w-6xl mx-auto px-5 sm:px-6 py-12 sm:py-16 space-y-8">
      <div>
        <p className="text-xs font-semibold text-[#1D4ED8] mb-1.5">04. Technical Skills</p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2557]">
          Core Foundations & Development Workflow
        </h1>
        <p className="text-sm sm:text-base text-[#334E7B] mt-2 max-w-2xl">
          Honest skill progression across frontend fundamentals, Docker containerization, Git
          collaboration, and certified technical coursework.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.category}
            className="p-7 rounded-3xl bg-white/80 backdrop-blur-md border border-blue-200/80 shadow-[0_14px_38px_-14px_rgba(15,37,87,0.1)] flex flex-col justify-between space-y-5"
          >
            <div className="space-y-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0F2557] to-[#1D4ED8] text-white flex items-center justify-center shadow-xs">
                <Code2 className="w-4 h-4" />
              </div>
              <h2 className="text-xl font-bold text-[#0F2557]">{group.category}</h2>
              <p className="text-sm text-[#334E7B] leading-relaxed">{group.description}</p>
            </div>

            <div className="divide-y divide-blue-100 border-t border-blue-100">
              {group.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="py-3 flex items-center justify-between gap-3 text-sm"
                >
                  <span className="font-semibold text-[#0F2557]">{skill.name}</span>
                  {skill.level && (
                    <span className="text-xs font-mono text-[#1D4ED8]">{skill.level}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="p-6 rounded-2xl bg-gradient-to-r from-[#DCE8FF] via-[#E8F3FF] to-[#E0F7FA] border border-blue-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm text-[#0F2557] leading-relaxed">
          <strong>Docker & Project Practice:</strong> Experience building and packaging software
          projects with Docker alongside Git & GitHub version control, and verified certifications
          in MERN Stack, Python, Machine Learning, JavaScript, and Prompt Engineering.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('certifications')}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-[#0F2557] to-[#1D4ED8] rounded-xl hover:opacity-95 whitespace-nowrap shrink-0"
        >
          View Certifications
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </section>
  );
}

const PROJECT_FILTERS: ProjectCategory[] = [
  'All',
  'Analytics & SaaS',
  'AI & Voice',
  'Enterprise & Global',
  'In Progress',
];

interface ProjectsPageProps extends SharedPageProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsPage({ openSingleLightbox, onSelectProject }: ProjectsPageProps) {
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('All');

  const visibleProjects =
    projectFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((item) => item.category === projectFilter);

  return (
    <section className="animate-page-enter max-w-6xl mx-auto px-5 sm:px-6 py-12 sm:py-16 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-semibold text-[#1D4ED8] mb-1.5">05. Featured Projects</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2557]">
            Software & Product Showcase
          </h1>
          <p className="text-sm sm:text-base text-[#334E7B] mt-2 max-w-2xl">
            Seven practical software builds spanning business revenue analytics, voice-assisted
            retail ledgers, institutional CRM, global trade intelligence, and active prototypes.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-white/85 backdrop-blur-sm rounded-xl border border-blue-200 shadow-xs self-start md:self-auto"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isActive = projectFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setProjectFilter(filter)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#0F2557] via-[#1D4ED8] to-[#0891B2] text-white shadow-xs'
                    : 'text-[#334E7B] hover:text-[#0F2557] hover:bg-blue-50'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            className="group rounded-3xl bg-white/85 backdrop-blur-md border border-blue-200/80 shadow-[0_14px_38px_-14px_rgba(15,37,87,0.12)] overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="relative aspect-[16/10] w-full bg-sky-50 border-b border-blue-100 overflow-hidden">
              <ImageWithFallback
                src={project.screenshot}
                alt={project.screenshotAlt || project.title}
                title={`Project ${project.number}: ${project.title}`}
                subtitle={`${project.status} — Screenshot preview pending upload`}
                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                containerClassName="w-full h-full"
              />

              {project.screenshot && (
                <button
                  type="button"
                  onClick={() =>
                    openSingleLightbox({
                      src: project.screenshot!,
                      title: `Project ${project.number}: ${project.title}`,
                      subtitle: `${project.status} · ${project.category}`,
                      alt: project.screenshotAlt || project.title,
                    })
                  }
                  aria-label={`Enlarge screenshot for ${project.title}`}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F2557] bg-white/95 backdrop-blur-xs border border-blue-200 rounded-lg shadow-xs hover:bg-white transition-colors"
                >
                  <Expand className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  Enlarge
                </button>
              )}
            </div>

            <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A6491] mb-2">
                  <span className="font-mono font-semibold text-[#1D4ED8]">
                    Project {project.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#0F2557]">{project.status}</span>
                </div>

                <h2 className="text-xl font-bold text-[#0F2557] tracking-tight">
                  {project.title}
                </h2>

                <p className="text-sm leading-relaxed text-[#334E7B] mt-2.5">{project.summary}</p>

                <ul className="mt-4 space-y-1.5">
                  {project.features.slice(0, 3).map((feat) => (
                    <li
                      key={feat}
                      className="text-xs leading-relaxed text-[#334E7B] flex items-start gap-2"
                    >
                      <span aria-hidden="true" className="text-[#0891B2] font-bold">
                        —
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-blue-100 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-[#4A6491] truncate max-w-[230px]">
                  {project.technologies.join(' · ')}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="px-3.5 py-2 text-xs font-semibold text-[#0F2557] bg-sky-50 border border-blue-200 rounded-xl hover:bg-blue-100/70 transition-colors whitespace-nowrap shrink-0"
                  >
                    Project Details
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-semibold text-white bg-gradient-to-r from-[#0F2557] via-[#1D4ED8] to-[#0891B2] rounded-xl hover:opacity-95 transition-all whitespace-nowrap shrink-0"
                    >
                      Live Demo
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`GitHub repository for ${project.title}`}
                    className="inline-flex items-center justify-center w-9 h-9 text-[#0F2557] bg-white border border-blue-200 rounded-xl hover:bg-blue-50 transition-colors shrink-0"
                  >
                    <GitHubIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ExperiencePage({ openGalleryLightbox }: SharedPageProps) {
  return (
    <section className="animate-page-enter max-w-6xl mx-auto px-5 sm:px-6 py-12 sm:py-16 space-y-8">
      <div>
        <p className="text-xs font-semibold text-[#1D4ED8] mb-1.5">
          06. Internship Experience
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2557]">
          Industry Internship & Offer Credentials
        </h1>
        <p className="text-sm sm:text-base text-[#334E7B] mt-2 max-w-2xl">
          Verified internship completion at Elite Forums alongside transparent selection and offer
          letter records for NayePankh Foundation, Oasis Infobyte, and Cognifyz IT Solutions.
        </p>
      </div>

      <div className="space-y-6">
        {INTERNSHIPS.map((intern) => {
          const images: LightboxAsset[] = [];
          if (intern.certificateImage) {
            images.push({
              src: intern.certificateImage,
              title: `${intern.organization} — Official Document`,
              subtitle: `${intern.status} · ${intern.period}`,
              alt: `${intern.organization} certificate or offer letter`,
            });
          }
          if (intern.secondaryImage) {
            images.push({
              src: intern.secondaryImage,
              title: `${intern.organization} — ${intern.secondaryLabel || 'Supporting Record'}`,
              subtitle: intern.title,
              alt: `${intern.organization} ${intern.secondaryLabel || 'supporting document'}`,
            });
          }

          return (
            <div
              key={intern.id}
              className="p-6 sm:p-8 rounded-3xl bg-white/85 backdrop-blur-md border border-blue-200/80 shadow-[0_14px_38px_-14px_rgba(15,37,87,0.12)]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A6491] mb-1.5">
                      <span className="inline-flex items-center gap-1 font-bold text-[#1D4ED8]">
                        <Briefcase className="w-3.5 h-3.5" />
                        {intern.organization}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#0F2557]">{intern.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{intern.period}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#0891B2]">{intern.status}</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#0F2557]">{intern.title}</h2>
                    {intern.credentialRef && (
                      <p className="text-xs font-mono text-[#4A6491] mt-1">
                        {intern.credentialRef}
                      </p>
                    )}
                  </div>

                  <ul className="space-y-2.5">
                    {intern.details.map((line) => (
                      <li
                        key={line}
                        className="text-sm leading-relaxed text-[#334E7B] flex items-start gap-2.5"
                      >
                        <span aria-hidden="true" className="text-[#1D4ED8] font-bold">
                          —
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  {intern.signatory && (
                    <p className="text-xs text-[#4A6491] pt-1">
                      Issued / Signed by:{' '}
                      <span className="font-semibold text-[#0F2557]">{intern.signatory}</span>
                    </p>
                  )}

                  {intern.editableNote && (
                    <p className="text-xs font-mono text-[#334E7B] bg-sky-50 border border-blue-200 rounded-xl px-3.5 py-2.5">
                      {intern.editableNote}
                    </p>
                  )}
                </div>

                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
                  {images.map((asset, idx) => (
                    <button
                      key={asset.src}
                      type="button"
                      onClick={() => openGalleryLightbox(images, idx)}
                      className="group relative rounded-2xl overflow-hidden border border-blue-200 bg-sky-50 aspect-[3/4] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      <ImageWithFallback
                        src={asset.src}
                        alt={asset.alt}
                        title={asset.title}
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <span className="absolute bottom-2.5 left-2.5 right-2.5 px-2.5 py-1.5 text-[11px] font-semibold text-[#0F2557] bg-white/95 rounded-lg border border-blue-200 flex items-center justify-between gap-2">
                        <span className="truncate">
                          {idx === 0 ? 'Certificate / Offer' : intern.secondaryLabel}
                        </span>
                        <Expand className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

type CertFilter = 'All' | CertificationItem['category'];
const CERT_FILTERS: CertFilter[] = ['All', 'Core Program', 'Development', 'AI & Data', 'Government & Quiz'];

export function CertificationsPage({ openGalleryLightbox }: SharedPageProps) {
  const [filter, setFilter] = useState<CertFilter>('All');

  const visibleCerts =
    filter === 'All' ? CERTIFICATIONS : CERTIFICATIONS.filter((c) => c.category === filter);

  const lightboxAssets: LightboxAsset[] = visibleCerts.map((c) => ({
    src: c.image,
    title: c.title,
    subtitle: `${c.issuer} · ${c.issued}${c.credentialId ? ` · ID: ${c.credentialId}` : ''}`,
    alt: c.alt,
  }));

  return (
    <section className="animate-page-enter max-w-6xl mx-auto px-5 sm:px-6 py-12 sm:py-16 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-semibold text-[#1D4ED8] mb-1.5">
            07. Certifications & Professional Learning
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2557]">
            Verified Technical Credentials
          </h1>
          <p className="text-sm sm:text-base text-[#334E7B] mt-2 max-w-2xl">
            Completed certifications across Full Stack MERN development, ML Engineering, Python,
            JavaScript, Prompt Engineering, Data Analytics, and national AI literacy initiatives.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter certifications"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-white/85 backdrop-blur-sm rounded-xl border border-blue-200 shadow-xs self-start md:self-auto"
        >
          {CERT_FILTERS.map((cat) => {
            const isActive = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#0F2557] via-[#1D4ED8] to-[#0891B2] text-white shadow-xs'
                    : 'text-[#334E7B] hover:text-[#0F2557] hover:bg-blue-50'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleCerts.map((cert, idx) => (
          <article
            key={cert.id}
            className="group rounded-3xl bg-white/85 backdrop-blur-md border border-blue-200/80 shadow-[0_12px_32px_-12px_rgba(15,37,87,0.12)] overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
          >
            <button
              type="button"
              onClick={() => openGalleryLightbox(lightboxAssets, idx)}
              className="relative aspect-[4/3] w-full bg-sky-50 border-b border-blue-100 overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <ImageWithFallback
                src={cert.image}
                alt={cert.alt}
                title={cert.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-white/95 border border-blue-200 flex items-center justify-center text-[#1D4ED8] shadow-xs">
                <Expand className="w-4 h-4" />
              </span>
            </button>

            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-[#1D4ED8]">
                  <BookOpen className="w-3.5 h-3.5 shrink-0" />
                  <span>{cert.issuer}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#4A6491]">{cert.issued}</span>
                </div>

                <h2 className="text-base font-bold text-[#0F2557] leading-snug">{cert.title}</h2>

                {cert.credentialId && (
                  <p className="text-[11px] font-mono text-[#4A6491] break-all">
                    Credential ID: {cert.credentialId}
                  </p>
                )}
              </div>

              <div className="pt-3 border-t border-blue-100 flex items-center justify-between gap-2 text-xs text-[#334E7B]">
                <span className="truncate font-medium">
                  <Award className="w-3.5 h-3.5 inline mr-1 text-[#0891B2]" />
                  {cert.skills.join(' · ')}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
