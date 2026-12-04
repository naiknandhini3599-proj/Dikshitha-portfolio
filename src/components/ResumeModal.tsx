import { useEffect, useState } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  INTERNSHIPS,
  PROFILE_INFO,
  PROJECTS,
  SKILL_GROUPS,
  SPORTS_CATEGORIES,
  VOLUNTEERING,
} from '../data/portfolioData';
import { downloadDikshithaResumePdf } from '../utils/generateResumePdf';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [generatingPdf, setGeneratingPdf] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadPdf = () => {
    setGeneratingPdf(true);
    try {
      downloadDikshithaResumePdf();
    } finally {
      setGeneratingPdf(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2557]/55 backdrop-blur-sm p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="print-resume-sheet w-full max-w-4xl bg-white rounded-2xl border border-blue-200 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Action Header */}
        <div className="no-print flex items-center justify-between gap-4 px-6 py-4 border-b border-blue-100 bg-gradient-to-r from-[#EEF4FF] via-white to-sky-50">
          <div>
            <h3 id="resume-modal-title" className="text-lg font-bold text-[#0F2557]">
              Official Resume — {PROFILE_INFO.fullName}
            </h3>
            <p className="text-xs text-[#4A6491]">
              Multi-page A4 PDF download & print-ready view
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="w-10 h-10 inline-flex items-center justify-center rounded-xl border border-blue-200 bg-white text-[#0F2557] hover:bg-blue-50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Full Printable Resume Content */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6 text-sm text-slate-700 bg-white">
          {/* Header Identity */}
          <div className="print-break-avoid p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#0F2557] via-[#1E3A8A] to-[#0E7490] text-white">
            <h4 className="text-2xl font-bold tracking-tight">{PROFILE_INFO.fullName}</h4>
            <p className="text-sky-100 text-sm mt-1">{PROFILE_INFO.role}</p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-sky-100/95">
              <span>{PROFILE_INFO.location}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE_INFO.email}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE_INFO.phone}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{PROFILE_INFO.linkedin}</span>
            </div>
          </div>

          {/* 1. Career Summary */}
          <section className="print-break-avoid space-y-1.5">
            <h5 className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8] border-b border-blue-100 pb-1">
              Professional Summary
            </h5>
            <p className="text-xs sm:text-[13px] leading-relaxed text-slate-700">
              Computer Engineering student (Diploma completed with Grade A+ and 91.71%; currently
              pursuing B.Tech at VCET, Vasai) with hands-on software engineering internship
              experience at Elite Forums, practical web dashboard & AI-assisted application builds,
              Docker project experience, and strong academic, creative, and athletic involvement.
            </p>
          </section>

          {/* 2. Education */}
          <section className="print-break-avoid space-y-2.5">
            <h5 className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8] border-b border-blue-100 pb-1">
              Education
            </h5>
            <div className="space-y-2.5">
              {EDUCATION.map((item) => (
                <div key={item.id} className="space-y-0.5">
                  <div className="flex flex-wrap justify-between gap-2 text-xs sm:text-[13px]">
                    <span className="font-bold text-[#0F2557]">
                      {item.degree} — {item.institution}
                    </span>
                    <span className="font-mono text-xs text-[#1D4ED8] font-semibold">
                      {item.period} · {item.statusOrScore}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">{item.details}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Technical Skills */}
          <section className="print-break-avoid space-y-2">
            <h5 className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8] border-b border-blue-100 pb-1">
              Technical Skills
            </h5>
            <div className="space-y-1.5">
              {SKILL_GROUPS.map((group) => (
                <p key={group.category} className="text-xs text-slate-700 leading-relaxed">
                  <strong className="text-[#0F2557]">{group.category}:</strong>{' '}
                  {group.skills.map((s) => `${s.name} (${s.level})`).join(' · ')}
                </p>
              ))}
            </div>
          </section>

          {/* 4. Internships */}
          <section className="print-break-avoid space-y-2.5">
            <h5 className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8] border-b border-blue-100 pb-1">
              Experience & Internships
            </h5>
            <div className="space-y-2.5">
              {INTERNSHIPS.map((intern) => (
                <div key={intern.id}>
                  <div className="flex flex-wrap justify-between gap-2 text-xs">
                    <strong className="text-[#0F2557]">
                      {intern.title} · {intern.organization}
                    </strong>
                    <span className="font-mono text-slate-600">
                      {intern.status} · {intern.period}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">{intern.details[0]}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Projects */}
          <section className="print-break-avoid space-y-2">
            <h5 className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8] border-b border-blue-100 pb-1">
              Projects
            </h5>
            <ul className="space-y-1.5 text-xs text-slate-700">
              {PROJECTS.map((project) => (
                <li key={project.id}>
                  <strong className="text-[#0F2557]">
                    {project.number}. {project.title}
                  </strong>{' '}
                  <span className="font-mono text-[11px] text-[#1D4ED8]">[{project.status}]</span>{' '}
                  — {project.summary}
                </li>
              ))}
            </ul>
          </section>

          {/* 6. Certifications */}
          <section className="print-break-avoid space-y-2">
            <h5 className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8] border-b border-blue-100 pb-1">
              Certifications
            </h5>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-slate-700">
              {CERTIFICATIONS.slice(0, 9).map((cert) => (
                <li key={cert.id}>
                  <strong className="text-[#0F2557]">{cert.title}</strong> — {cert.issuer} (
                  {cert.issued})
                </li>
              ))}
            </ul>
          </section>

          {/* 7. Achievements, Sports & Volunteering */}
          <section className="print-break-avoid space-y-2">
            <h5 className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8] border-b border-blue-100 pb-1">
              Achievements, Sports & Volunteering (NSS)
            </h5>
            <ul className="space-y-1 text-xs text-slate-700">
              {ACHIEVEMENTS.map((ach) => (
                <li key={ach.id}>
                  <strong className="text-[#0F2557]">{ach.title}</strong> ({ach.recognitionType})
                  — {ach.organizer}
                </li>
              ))}
              <li>
                <strong className="text-[#0F2557]">Collegiate & School Sports:</strong> Winner and
                active competitor across{' '}
                {SPORTS_CATEGORIES.map((s) => s.name).join(', ')}.
              </li>
              <li>
                <strong className="text-[#0F2557]">NSS & Volunteering:</strong>{' '}
                {VOLUNTEERING[0].responsibilities.join(' ')}
              </li>
            </ul>
          </section>
        </div>

        {/* Footer Controls */}
        <div className="no-print px-6 py-4 border-t border-blue-100 bg-[#F4F8FF] flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-[#4A6491]">
            Formatted cleanly across pages with balanced margins
          </span>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0F2557] bg-white border border-blue-200 rounded-xl hover:bg-blue-50 transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5 text-[#1D4ED8]" />
              Print Resume
            </button>

            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={generatingPdf}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-[#0F2557] via-[#1D4ED8] to-[#0891B2] rounded-xl hover:opacity-95 transition-all whitespace-nowrap shrink-0 disabled:opacity-60"
            >
              <Download className="w-3.5 h-3.5" />
              {generatingPdf ? 'Preparing PDF...' : 'Download PDF'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
