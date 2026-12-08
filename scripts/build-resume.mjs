import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { PDFDocument } from 'pdf-lib';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
import {
  AlignmentType,
  BorderStyle,
  Document,
  ExternalHyperlink,
  Packer,
  Paragraph,
  TextRun,
} from 'docx';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const RESUME_JSON_PATH = path.join(ROOT_DIR, 'resume', 'resume.json');
const PUBLIC_PDF_PATH = path.join(ROOT_DIR, 'public', 'resume', 'K_P_Praveen_Resume.pdf');
const ARCHIVE_PDF_PATH = path.join(ROOT_DIR, 'resume', 'K_P_Praveen_Resume.pdf');
const DOCX_PATH = path.join(ROOT_DIR, 'resume', 'K_P_Praveen_Resume.docx');

function escapeHtml(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

async function findBrowserExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);

  for (const candidate of candidates) {
    try {
      await fs.access(candidate);
      return candidate;
    } catch {
      // continue checking next path
    }
  }

  throw new Error(
    'No Chrome/Chromium/Edge executable found. Set CHROME_PATH environment variable to generate the resume PDF.'
  );
}

/**
 * Generates clean single-column, zero-table HTML for ATS-safe PDF rendering.
 */
function buildResumeHtml(data) {
  const { meta, palette, header, summary, skills, experience, projects, education, certifications } = data;

  const experienceHtml = experience
    .map(
      (job) => `
      <article class="entry">
        <div class="entry-top">
          <h3 class="entry-title">${escapeHtml(job.role)} — ${escapeHtml(job.company)}</h3>
          <span class="entry-meta">${escapeHtml(job.location)} | ${escapeHtml(job.period)}</span>
        </div>
        <ul class="bullets">
          ${job.bullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join('')}
        </ul>
      </article>
    `
    )
    .join('');

  const projectsHtml = projects
    .map(
      (project) => `
      <article class="entry compact">
        <div class="entry-top">
          <h3 class="entry-title">${escapeHtml(project.name)} <span class="entry-inline-meta">| ${escapeHtml(project.stack)}</span></h3>
        </div>
        ${
          project.url
            ? `<p class="project-link"><a href="${escapeHtml(project.url)}">${escapeHtml(project.url)}</a></p>`
            : ''
        }
        <ul class="bullets">
          <li>${escapeHtml(project.bullet)}</li>
        </ul>
      </article>
    `
    )
    .join('');

  const skillsHtml = skills
    .map(
      (group) => `
      <p class="skill-line">
        <span class="skill-cat">${escapeHtml(group.category)}:</span>
        <span>${escapeHtml(group.items.join(', '))}</span>
      </p>
    `
    )
    .join('');

  const certsHtml = certifications
    .map(
      (cert) => `
      <article class="entry compact">
        <div class="entry-top">
          <h3 class="entry-title">${escapeHtml(cert.name)} — ${escapeHtml(cert.issuer)}</h3>
          <span class="entry-meta">${escapeHtml(cert.date)}</span>
        </div>
        <p class="body-line">${escapeHtml(cert.details)}</p>
      </article>
    `
    )
    .join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(meta.title)}</title>
  <style>
    @page {
      size: letter;
      margin: 0.6in;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: Arial, Helvetica, sans-serif;
      font-size: 9.8pt;
      line-height: 1.36;
      color: ${palette.ink};
      background: #FFFFFF;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    .top-bar {
      height: 3px;
      width: 100%;
      background: ${palette.accentLight};
      margin-bottom: 10px;
    }

    header.resume-header {
      margin-bottom: 10px;
      padding-bottom: 8px;
      border-bottom: 1px solid ${palette.border};
    }

    h1.name {
      font-size: 22pt;
      font-weight: 700;
      letter-spacing: 0.02em;
      color: ${palette.ink};
      line-height: 1.1;
      margin-bottom: 3px;
    }

    .role {
      font-size: 10pt;
      font-weight: 700;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: ${palette.accent};
      margin-bottom: 6px;
    }

    .contact-line {
      font-size: 9pt;
      color: ${palette.muted};
      line-height: 1.42;
    }

    .contact-line a {
      color: ${palette.accent};
      text-decoration: none;
    }

    section {
      margin-bottom: 9px;
    }

    h2.section-heading {
      font-size: 12.5pt;
      font-weight: 700;
      color: ${palette.accent};
      letter-spacing: 0.03em;
      padding-bottom: 2px;
      margin-bottom: 5px;
      border-bottom: 1.5px solid ${palette.accentLight};
      page-break-after: avoid;
      break-after: avoid;
    }

    .body-line {
      font-size: 9.6pt;
      color: ${palette.ink};
      line-height: 1.38;
    }

    .skill-line {
      font-size: 9.5pt;
      line-height: 1.38;
      margin-bottom: 2px;
    }

    .skill-cat {
      font-weight: 700;
      color: ${palette.ink};
    }

    .entry {
      margin-bottom: 7px;
      page-break-inside: avoid;
      break-inside: avoid;
    }

    .entry.compact {
      margin-bottom: 5px;
    }

    .entry-top {
      margin-bottom: 2px;
    }

    .entry-title {
      font-size: 10pt;
      font-weight: 700;
      color: ${palette.ink};
      display: block;
    }

    .entry-inline-meta {
      font-size: 9pt;
      font-weight: 600;
      color: ${palette.muted};
    }

    .entry-meta {
      font-size: 9pt;
      font-weight: 600;
      color: ${palette.muted};
      display: block;
    }

    .project-link {
      font-size: 8.6pt;
      margin-bottom: 1.5px;
    }

    .project-link a {
      color: ${palette.accent};
      text-decoration: none;
    }

    ul.bullets {
      list-style-type: disc;
      padding-left: 16px;
      margin-top: 1.5px;
    }

    ul.bullets li {
      font-size: 9.4pt;
      color: ${palette.ink};
      line-height: 1.35;
      margin-bottom: 2px;
    }
  </style>
</head>
<body>
  <div class="top-bar"></div>

  <header class="resume-header">
    <h1 class="name">${escapeHtml(header.name)}</h1>
    <p class="role">${escapeHtml(header.role)}</p>
    <p class="contact-line">
      <span>${escapeHtml(header.location)}</span> ·
      <a href="tel:${escapeHtml(header.phone.replace(/\s+/g, ''))}">${escapeHtml(header.phone)}</a> ·
      <a href="mailto:${escapeHtml(header.email)}">${escapeHtml(header.email)}</a>
    </p>
    <p class="contact-line">
      Portfolio: <a href="${escapeHtml(header.portfolio)}">${escapeHtml(header.portfolio)}</a> ·
      LinkedIn: <a href="${escapeHtml(header.linkedin)}">${escapeHtml(header.linkedin)}</a> ·
      GitHub: <a href="${escapeHtml(header.github)}">${escapeHtml(header.github)}</a>
    </p>
  </header>

  <main>
    <section>
      <h2 class="section-heading">Summary</h2>
      <p class="body-line">${escapeHtml(summary)}</p>
    </section>

    <section>
      <h2 class="section-heading">Skills</h2>
      ${skillsHtml}
    </section>

    <section>
      <h2 class="section-heading">Experience</h2>
      ${experienceHtml}
    </section>

    <section>
      <h2 class="section-heading">Projects</h2>
      ${projectsHtml}
    </section>

    <section>
      <h2 class="section-heading">Education</h2>
      <article class="entry compact">
        <div class="entry-top">
          <h3 class="entry-title">${escapeHtml(education.degree)}</h3>
          <span class="entry-meta">${escapeHtml(education.institution)}, ${escapeHtml(education.location)} | ${escapeHtml(education.period)}</span>
        </div>
        <p class="body-line">${escapeHtml(education.details)}</p>
      </article>
    </section>

    <section>
      <h2 class="section-heading">Certifications</h2>
      ${certsHtml}
    </section>
  </main>
</body>
</html>`;
}

async function generatePdf(data) {
  const browserPath = await findBrowserExecutable();
  const profileDir = await fs.mkdtemp(path.join(os.tmpdir(), 'resume-pdf-chrome-'));
  const browser = await puppeteer.launch({
    executablePath: browserPath,
    headless: true,
    userDataDir: profileDir,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
  });

  try {
    const page = await browser.newPage();
    await page.setContent(buildResumeHtml(data), { waitUntil: 'load' });
    const rawPdfBytes = await page.pdf({
      format: 'Letter',
      printBackground: true,
      preferCSSPageSize: true,
    });

    // Embed formal PDF metadata via pdf-lib
    const pdfDoc = await PDFDocument.load(rawPdfBytes);
    pdfDoc.setTitle(data.meta.title);
    pdfDoc.setAuthor(data.meta.author);
    pdfDoc.setSubject(data.meta.subject);
    pdfDoc.setKeywords(data.meta.keywords);
    pdfDoc.setCreator('portfolio-15 build:resume');
    pdfDoc.setProducer('Chromium Headless + pdf-lib');

    const finalPdfBytes = await pdfDoc.save();

    await fs.mkdir(path.dirname(PUBLIC_PDF_PATH), { recursive: true });
    await fs.mkdir(path.dirname(ARCHIVE_PDF_PATH), { recursive: true });
    await fs.writeFile(PUBLIC_PDF_PATH, finalPdfBytes);
    await fs.writeFile(ARCHIVE_PDF_PATH, finalPdfBytes);
  } finally {
    await browser.close();
    await fs.rm(profileDir, { recursive: true, force: true }).catch(() => {});
  }
}

function createSectionHeading(text, accentHex, ruleHex) {
  return new Paragraph({
    spacing: { before: 200, after: 90 },
    keepNext: true,
    border: {
      bottom: {
        color: ruleHex.replace('#', ''),
        size: 8,
        space: 3,
        style: BorderStyle.SINGLE,
      },
    },
    children: [
      new TextRun({
        text,
        bold: true,
        size: 28, // 14pt
        font: 'Arial',
        color: accentHex.replace('#', ''),
      }),
    ],
  });
}

function createBulletParagraph(text, inkHex) {
  return new Paragraph({
    bullet: { level: 0 },
    spacing: { after: 55, line: 276 },
    children: [
      new TextRun({
        text,
        size: 20, // 10pt
        font: 'Arial',
        color: inkHex.replace('#', ''),
      }),
    ],
  });
}

async function generateDocx(data) {
  const { meta, palette, header, summary, skills, experience, projects, education, certifications } = data;
  const ink = palette.ink.replace('#', '');
  const muted = palette.muted.replace('#', '');
  const accent = palette.accent.replace('#', '');
  const accentRule = palette.accentLight.replace('#', '');

  const children = [
    // Name
    new Paragraph({
      alignment: AlignmentType.LEFT,
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: header.name,
          bold: true,
          size: 48, // 24pt
          font: 'Arial',
          color: ink,
        }),
      ],
    }),
    // Role
    new Paragraph({
      spacing: { after: 80 },
      children: [
        new TextRun({
          text: header.role,
          bold: true,
          size: 21, // 10.5pt
          font: 'Arial',
          color: accent,
        }),
      ],
    }),
    // Contact line 1
    new Paragraph({
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: `${header.location}  |  ${header.phone}  |  `,
          size: 19,
          font: 'Arial',
          color: muted,
        }),
        new ExternalHyperlink({
          link: `mailto:${header.email}`,
          children: [
            new TextRun({
              text: header.email,
              size: 19,
              font: 'Arial',
              color: accent,
            }),
          ],
        }),
      ],
    }),
    // Contact line 2 (spelled-out URLs)
    new Paragraph({
      spacing: { after: 140 },
      border: {
        bottom: {
          color: palette.border.replace('#', ''),
          size: 6,
          space: 6,
          style: BorderStyle.SINGLE,
        },
      },
      children: [
        new TextRun({ text: 'Portfolio: ', size: 19, font: 'Arial', color: muted }),
        new ExternalHyperlink({
          link: header.portfolio,
          children: [new TextRun({ text: header.portfolio, size: 19, font: 'Arial', color: accent })],
        }),
        new TextRun({ text: '  |  LinkedIn: ', size: 19, font: 'Arial', color: muted }),
        new ExternalHyperlink({
          link: header.linkedin,
          children: [new TextRun({ text: header.linkedin, size: 19, font: 'Arial', color: accent })],
        }),
        new TextRun({ text: '  |  GitHub: ', size: 19, font: 'Arial', color: muted }),
        new ExternalHyperlink({
          link: header.github,
          children: [new TextRun({ text: header.github, size: 19, font: 'Arial', color: accent })],
        }),
      ],
    }),

    // Summary
    createSectionHeading('Summary', accent, accentRule),
    new Paragraph({
      spacing: { after: 80, line: 276 },
      children: [new TextRun({ text: summary, size: 20, font: 'Arial', color: ink })],
    }),

    // Skills
    createSectionHeading('Skills', accent, accentRule),
    ...skills.map(
      (group) =>
        new Paragraph({
          spacing: { after: 55, line: 268 },
          children: [
            new TextRun({ text: `${group.category}: `, bold: true, size: 20, font: 'Arial', color: ink }),
            new TextRun({ text: group.items.join(', '), size: 20, font: 'Arial', color: ink }),
          ],
        })
    ),

    // Experience
    createSectionHeading('Experience', accent, accentRule),
    ...experience.flatMap((job) => [
      new Paragraph({
        spacing: { before: 80, after: 25 },
        keepNext: true,
        children: [
          new TextRun({
            text: `${job.role} — ${job.company}`,
            bold: true,
            size: 21,
            font: 'Arial',
            color: ink,
          }),
        ],
      }),
      new Paragraph({
        spacing: { after: 45 },
        keepNext: true,
        children: [
          new TextRun({
            text: `${job.location}  |  ${job.period}`,
            size: 19,
            font: 'Arial',
            color: muted,
          }),
        ],
      }),
      ...job.bullets.map((b) => createBulletParagraph(b, ink)),
    ]),

    // Projects
    createSectionHeading('Projects', accent, accentRule),
    ...projects.flatMap((proj) => [
      new Paragraph({
        spacing: { before: 70, after: 20 },
        keepNext: true,
        children: [
          new TextRun({ text: proj.name, bold: true, size: 21, font: 'Arial', color: ink }),
          new TextRun({ text: `  (${proj.stack})`, size: 19, font: 'Arial', color: muted }),
        ],
      }),
      ...(proj.url
        ? [
            new Paragraph({
              spacing: { after: 25 },
              keepNext: true,
              children: [
                new ExternalHyperlink({
                  link: proj.url,
                  children: [new TextRun({ text: proj.url, size: 18, font: 'Arial', color: accent })],
                }),
              ],
            }),
          ]
        : []),
      createBulletParagraph(proj.bullet, ink),
    ]),

    // Education
    createSectionHeading('Education', accent, accentRule),
    new Paragraph({
      spacing: { after: 25 },
      keepNext: true,
      children: [
        new TextRun({ text: education.degree, bold: true, size: 21, font: 'Arial', color: ink }),
      ],
    }),
    new Paragraph({
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: `${education.institution}, ${education.location}  |  ${education.period}`,
          size: 19,
          font: 'Arial',
          color: muted,
        }),
      ],
    }),
    new Paragraph({
      spacing: { after: 70 },
      children: [new TextRun({ text: education.details, size: 20, font: 'Arial', color: ink })],
    }),

    // Certifications
    createSectionHeading('Certifications', accent, accentRule),
    ...certifications.flatMap((cert) => [
      new Paragraph({
        spacing: { after: 25 },
        keepNext: true,
        children: [
          new TextRun({
            text: `${cert.name} — ${cert.issuer} (${cert.date})`,
            bold: true,
            size: 20,
            font: 'Arial',
            color: ink,
          }),
        ],
      }),
      new Paragraph({
        spacing: { after: 55 },
        children: [new TextRun({ text: cert.details, size: 20, font: 'Arial', color: ink })],
      }),
    ]),
  ];

  const doc = new Document({
    title: meta.title,
    creator: meta.author,
    subject: meta.subject,
    keywords: meta.keywords.join(', '),
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 936, // 0.65in
              bottom: 936,
              left: 936,
              right: 936,
            },
          },
        },
        children,
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  await fs.writeFile(DOCX_PATH, buffer);
}

async function verifyExtractedPdf() {
  const bytes = new Uint8Array(await fs.readFile(PUBLIC_PDF_PATH));
  const loadingTask = pdfjsLib.getDocument({ data: bytes });
  const pdf = await loadingTask.promise;

  const pageTexts = [];
  for (let p = 1; p <= pdf.numPages; p += 1) {
    const page = await pdf.getPage(p);
    const content = await page.getTextContent();
    const lines = [];
    let currentLine = '';
    let lastY = null;

    for (const item of content.items) {
      const y = Math.round(item.transform[5]);
      if (lastY !== null && Math.abs(y - lastY) > 4) {
        if (currentLine.trim()) lines.push(currentLine.trim());
        currentLine = item.str;
      } else {
        currentLine += item.str;
      }
      lastY = y;
    }
    if (currentLine.trim()) lines.push(currentLine.trim());
    pageTexts.push(`--- PAGE ${p} ---\n${lines.join('\n')}`);
  }

  const fullText = pageTexts.join('\n\n');
  const requiredHeadings = ['Summary', 'Skills', 'Experience', 'Projects', 'Education', 'Certifications'];
  let prevIdx = -1;
  for (const heading of requiredHeadings) {
    const idx = fullText.indexOf(heading);
    if (idx === -1 || idx <= prevIdx) {
      throw new Error(`ATS check failed: heading "${heading}" missing or out of order.`);
    }
    prevIdx = idx;
  }

  if (/\bredux\b/i.test(fullText) || /\bfigma\b/i.test(fullText)) {
    throw new Error('ATS check failed: Redux or Figma unexpectedly appeared in resume PDF.');
  }

  if (pdf.numPages > 2) {
    throw new Error(`ATS check failed: resume has ${pdf.numPages} pages (max 2 allowed).`);
  }

  console.log(`\nATS PDF Verification Passed (${pdf.numPages} page(s)):\n`);
  console.log(fullText);
}

async function main() {
  const raw = await fs.readFile(RESUME_JSON_PATH, 'utf8');
  const data = JSON.parse(raw);

  await generatePdf(data);
  await generateDocx(data);
  await verifyExtractedPdf();

  console.log('\nGenerated resume files:');
  console.log(`- ${path.relative(ROOT_DIR, PUBLIC_PDF_PATH)}`);
  console.log(`- ${path.relative(ROOT_DIR, ARCHIVE_PDF_PATH)}`);
  console.log(`- ${path.relative(ROOT_DIR, DOCX_PATH)}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
