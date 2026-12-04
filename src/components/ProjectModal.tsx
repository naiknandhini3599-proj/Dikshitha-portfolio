import { useEffect } from 'react';
import { ArrowUpRight, Expand, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ImageWithFallback } from './ImageWithFallback';
import { GitHubIcon } from './BrandIcons';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onEnlargeScreenshot: (project: ProjectItem) => void;
}

export function ProjectModal({ project, onClose, onEnlargeScreenshot }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2557]/55 backdrop-blur-sm p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-white rounded-2xl border border-blue-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-6 px-6 py-5 border-b border-blue-100 bg-gradient-to-r from-[#EEF4FF] via-white to-sky-50">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A6491] mb-1">
              <span className="font-mono text-[#1D4ED8] font-semibold">
                Project {project.number}
              </span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#0F2557]">{project.status}</span>
            </div>
            <h3 id="project-detail-title" className="text-xl sm:text-2xl font-bold text-[#0F2557]">
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-10 h-10 inline-flex items-center justify-center rounded-xl border border-blue-200 bg-white text-[#0F2557] hover:bg-blue-50 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-6">
          <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-blue-100 bg-[#F4F8FF]">
            <ImageWithFallback
              src={project.screenshot}
              alt={project.screenshotAlt || project.title}
              title={project.title}
              subtitle={`${project.status} — Screenshot preview pending upload`}
              className="w-full h-full object-cover object-top"
              containerClassName="w-full h-full"
            />
            {project.screenshot && (
              <button
                type="button"
                onClick={() => onEnlargeScreenshot(project)}
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F2557] bg-white/95 border border-blue-200 rounded-lg shadow-sm hover:bg-white transition-colors"
              >
                <Expand className="w-3.5 h-3.5 text-[#1D4ED8]" />
                Enlarge Screenshot
              </button>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-bold text-[#0F2557] mb-1.5">Project Overview</h4>
              <p className="text-[15px] leading-relaxed text-[#334E7B]">{project.summary}</p>
            </div>

            <div className="pt-4 border-t border-blue-100">
              <h4 className="text-sm font-bold text-[#0F2557] mb-2">Confirmed Features</h4>
              <ul className="space-y-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="text-sm leading-relaxed text-[#334E7B] flex items-start gap-2.5"
                  >
                    <span aria-hidden="true" className="text-[#1D4ED8] font-bold">
                      —
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-blue-100">
              <h4 className="text-sm font-bold text-[#0F2557] mb-1.5">
                Confirmed Technologies & Scope
              </h4>
              <p className="text-sm font-mono text-[#4A6491]">
                {project.technologies.join(' · ')}
              </p>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-blue-100 bg-[#F4F8FF] flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-[#4A6491]">Status: {project.status}</span>

          <div className="flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0F2557] bg-white border border-blue-200 rounded-xl hover:bg-blue-50 transition-colors whitespace-nowrap shrink-0"
            >
              <GitHubIcon className="w-3.5 h-3.5" />
              GitHub
            </a>

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-[#0F2557] via-[#1D4ED8] to-[#0891B2] rounded-xl hover:opacity-95 transition-all whitespace-nowrap shrink-0"
              >
                Live Demo
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span className="inline-flex items-center px-3.5 py-2 text-xs font-medium text-[#4A6491] bg-blue-50 border border-blue-200 rounded-xl whitespace-nowrap shrink-0">
                Live Link Editable
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
