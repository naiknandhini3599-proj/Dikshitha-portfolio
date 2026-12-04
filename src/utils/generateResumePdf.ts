import { jsPDF } from 'jspdf';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  CREATIVE_WORKS,
  EDUCATION,
  INTERNSHIPS,
  PROFILE_INFO,
  PROJECTS,
  SKILL_GROUPS,
  SPORTS_CATEGORIES,
  VOLUNTEERING,
} from '../data/portfolioData';

export function downloadDikshithaResumePdf(): void {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;
  let y = 18;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageHeight - 16) {
      doc.addPage();
      y = 18;
    }
  };

  const addSectionTitle = (title: string) => {
    ensureSpace(12);
    y += 3;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(16, 42, 86);
    doc.text(title.toUpperCase(), margin, y);
    y += 2;
    doc.setDrawColor(37, 99, 235);
    doc.setLineWidth(0.45);
    doc.line(margin, y, pageWidth - margin, y);
    y += 5.2;
  };

  const addWrappedText = (
    text: string,
    fontSize = 9.3,
    style: 'normal' | 'bold' = 'normal',
    color: [number, number, number] = [38, 52, 79],
    indent = 0
  ) => {
    doc.setFont('helvetica', style);
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);
    const lines = doc.splitTextToSize(text, contentWidth - indent) as string[];
    const lineHeight = fontSize * 0.44;
    for (const line of lines) {
      ensureSpace(lineHeight + 2);
      doc.text(line, margin + indent, y);
      y += lineHeight;
    }
    y += 1.2;
  };

  // Header Banner
  doc.setFillColor(16, 42, 86);
  doc.rect(0, 0, pageWidth, 34, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(255, 255, 255);
  doc.text(PROFILE_INFO.fullName, margin, 14);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(219, 234, 254);
  doc.text(PROFILE_INFO.role, margin, 20.5);

  doc.setFontSize(8.5);
  doc.setTextColor(224, 242, 254);
  doc.text(
    `${PROFILE_INFO.location}  |  ${PROFILE_INFO.email}  |  ${PROFILE_INFO.phone}`,
    margin,
    26.5
  );
  doc.text(
    `LinkedIn: ${PROFILE_INFO.linkedin}  |  GitHub: ${PROFILE_INFO.github}`,
    margin,
    31
  );

  y = 43;

  addSectionTitle('Professional Summary');
  addWrappedText(
    'Computer Engineering student and aspiring Software Developer with a completed Diploma in Computer Engineering (Grade A+, 91.71%) and pursuing B.Tech at VCET, Vasai. Experienced in building web dashboards and AI-assisted applications, Docker-based project workflows, and completing a 12-week Software Engineer Internship at Elite Forums.'
  );

  addSectionTitle('Education');
  EDUCATION.forEach((edu) => {
    addWrappedText(
      `${edu.degree} — ${edu.institution} (${edu.period})`,
      9.6,
      'bold',
      [16, 42, 86]
    );
    addWrappedText(`${edu.statusOrScore}. ${edu.details}`, 9, 'normal', [51, 65, 85], 2);
  });

  addSectionTitle('Technical Skills');
  SKILL_GROUPS.forEach((group) => {
    const list = group.skills.map((s) => `${s.name} (${s.level})`).join(', ');
    addWrappedText(`${group.category}: ${list}`, 9.2, 'normal', [38, 52, 79]);
  });

  addSectionTitle('Experience & Internships');
  INTERNSHIPS.forEach((intern) => {
    addWrappedText(
      `${intern.title} | ${intern.organization} — [${intern.status}] (${intern.period})`,
      9.4,
      'bold',
      [16, 42, 86]
    );
    intern.details.forEach((detail) => {
      addWrappedText(`• ${detail}`, 8.9, 'normal', [51, 65, 85], 3);
    });
  });

  addSectionTitle('Featured Software Projects');
  PROJECTS.forEach((proj) => {
    addWrappedText(
      `${proj.number}. ${proj.title} [${proj.status}]`,
      9.4,
      'bold',
      [16, 42, 86]
    );
    addWrappedText(
      `${proj.summary} (Technologies/Scope: ${proj.technologies.join(', ')})`,
      8.9,
      'normal',
      [51, 65, 85],
      3
    );
  });

  addSectionTitle('Certifications & Professional Learning');
  CERTIFICATIONS.slice(0, 9).forEach((cert) => {
    const cred = cert.credentialId ? ` · Credential ID: ${cert.credentialId}` : '';
    addWrappedText(
      `• ${cert.title} — ${cert.issuer} (${cert.issued}${cred})`,
      8.9,
      'normal',
      [38, 52, 79],
      2
    );
  });

  addSectionTitle('Achievements & Creative Activities');
  ACHIEVEMENTS.forEach((ach) => {
    addWrappedText(
      `• ${ach.title} (${ach.recognitionType}) — ${ach.organizer}`,
      8.9,
      'normal',
      [38, 52, 79],
      2
    );
  });
  addWrappedText(
    `• Creative Activities: ${CREATIVE_WORKS.map((w) => w.title).join(', ')}`,
    8.9,
    'normal',
    [51, 65, 85],
    2
  );

  addSectionTitle('Sports & Community Volunteering (NSS)');
  addWrappedText(
    `• Collegiate & School Sports: Active competitor and winner across ${SPORTS_CATEGORIES.map((s) => s.name).join(', ')}.`,
    8.9,
    'normal',
    [38, 52, 79],
    2
  );
  VOLUNTEERING.slice(0, 2).forEach((vol) => {
    addWrappedText(
      `• ${vol.role} — ${vol.organization} (${vol.duration}): ${vol.responsibilities.join(' ')}`,
      8.9,
      'normal',
      [51, 65, 85],
      2
    );
  });

  doc.save('Dikshitha_Purushottam_Naik_Resume.pdf');
}
