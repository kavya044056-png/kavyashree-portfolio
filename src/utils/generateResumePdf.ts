import {
  CERTIFICATIONS_LIST,
  EDUCATION_LIST,
  PORTFOLIO_PROFILE,
  PROJECTS_LIST,
  SKILLS_LIST,
} from '../data/portfolioData';

interface TextLine {
  text: string;
  size: number;
  bold?: boolean;
  color?: [number, number, number];
  spaceAfter?: number;
  dividerAfter?: boolean;
}

function escapePdfText(input: string): string {
  return input
    .replace(/\u2018|\u2019/g, "'")
    .replace(/\u201C|\u201D/g, '"')
    .replace(/\u2013|\u2014/g, '-')
    .replace(/\u2022/g, '*')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, ' ');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ' ' + word;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function buildResumeLines(): TextLine[] {
  const lines: TextLine[] = [];

  lines.push({
    text: PORTFOLIO_PROFILE.name,
    size: 20,
    bold: true,
    color: [0.04, 0.12, 0.23],
    spaceAfter: 4,
  });
  lines.push({
    text: PORTFOLIO_PROFILE.role,
    size: 11,
    bold: true,
    color: [0.11, 0.37, 0.84],
    spaceAfter: 5,
  });
  lines.push({
    text: 'Email: [Email Placeholder]  |  GitHub: [GitHub Placeholder]  |  LinkedIn: [LinkedIn Placeholder]',
    size: 9.5,
    color: [0.28, 0.37, 0.48],
    spaceAfter: 14,
    dividerAfter: true,
  });

  const addSectionHeader = (title: string) => {
    lines.push({
      text: title.toUpperCase(),
      size: 10.5,
      bold: true,
      color: [0.04, 0.12, 0.23],
      spaceAfter: 6,
      dividerAfter: true,
    });
  };

  addSectionHeader('Career Objective');
  for (const wrapped of wrapText(PORTFOLIO_PROFILE.careerObjective, 88)) {
    lines.push({ text: wrapped, size: 10, color: [0.15, 0.22, 0.32], spaceAfter: 3 });
  }
  lines.push({ text: '', size: 7, spaceAfter: 6 });

  addSectionHeader('About');
  for (const wrapped of wrapText(PORTFOLIO_PROFILE.aboutSummary, 88)) {
    lines.push({ text: wrapped, size: 10, color: [0.15, 0.22, 0.32], spaceAfter: 3 });
  }
  lines.push({ text: '', size: 7, spaceAfter: 6 });

  addSectionHeader('Education');
  for (const edu of EDUCATION_LIST) {
    lines.push({
      text: `${edu.degree} - ${edu.institution} (${edu.period})`,
      size: 10.5,
      bold: true,
      color: [0.04, 0.12, 0.23],
      spaceAfter: 3,
    });
    for (const wrapped of wrapText(edu.focus, 86)) {
      lines.push({ text: wrapped, size: 9.5, color: [0.28, 0.37, 0.48], spaceAfter: 3 });
    }
    lines.push({ text: '', size: 5, spaceAfter: 3 });
  }

  addSectionHeader('Technical Skills');
  const skillNames = SKILLS_LIST.map((s) => s.name).join(', ');
  for (const wrapped of wrapText(`Core Skills: ${skillNames}`, 88)) {
    lines.push({ text: wrapped, size: 10, color: [0.15, 0.22, 0.32], spaceAfter: 4 });
  }
  lines.push({ text: '', size: 7, spaceAfter: 6 });

  addSectionHeader('Projects');
  for (const project of PROJECTS_LIST) {
    lines.push({
      text: `${project.title} (${project.technologies.join(', ')})`,
      size: 10.5,
      bold: true,
      color: [0.04, 0.12, 0.23],
      spaceAfter: 3,
    });
    for (const wrapped of wrapText(project.summary, 86)) {
      lines.push({ text: wrapped, size: 9.5, color: [0.28, 0.37, 0.48], spaceAfter: 3 });
    }
    lines.push({ text: '', size: 5, spaceAfter: 3 });
  }

  addSectionHeader('Certifications');
  for (const cert of CERTIFICATIONS_LIST) {
    lines.push({
      text: `${cert.issuer} - ${cert.title}`,
      size: 10.5,
      bold: true,
      color: [0.04, 0.12, 0.23],
      spaceAfter: 3,
    });
    for (const wrapped of wrapText(cert.summary, 86)) {
      lines.push({ text: wrapped, size: 9.5, color: [0.28, 0.37, 0.48], spaceAfter: 3 });
    }
  }

  return lines;
}

function createPdfBlob(lines: TextLine[]): Blob {
  const pageWidth = 612;
  const pageHeight = 792;
  const marginX = 54;
  let y = pageHeight - 56;

  const ops: string[] = [];

  // Subtle navy top accent bar
  ops.push('0.11 0.37 0.84 rg');
  ops.push(`0 ${pageHeight - 8} ${pageWidth} 8 re f`);

  for (const line of lines) {
    if (line.text) {
      const font = line.bold ? '/F2' : '/F1';
      const [r, g, b] = line.color ?? [0.1, 0.15, 0.22];
      ops.push('BT');
      ops.push(`${font} ${line.size} Tf`);
      ops.push(`${r.toFixed(2)} ${g.toFixed(2)} ${b.toFixed(2)} rg`);
      ops.push(`1 0 0 1 ${marginX} ${y.toFixed(1)} Tm`);
      ops.push(`(${escapePdfText(line.text)}) Tj`);
      ops.push('ET');
    }

    if (line.dividerAfter) {
      const ruleY = y - 4;
      ops.push('0.84 0.89 0.95 RG');
      ops.push('0.7 w');
      ops.push(`${marginX} ${ruleY.toFixed(1)} m ${pageWidth - marginX} ${ruleY.toFixed(1)} l S`);
      y -= 4;
    }

    y -= line.size + (line.spaceAfter ?? 4);
  }

  const streamContent = ops.join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n`,
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function downloadResumePdf(): boolean {
  try {
    const lines = buildResumeLines();
    const blob = createPdfBlob(lines);
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Kavyashree_N_Resume.pdf';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    return true;
  } catch {
    return false;
  }
}
