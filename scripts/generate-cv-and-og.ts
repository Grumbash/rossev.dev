import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { deflateSync } from 'node:zlib';
import { PROFILE, EXPERIENCE, CAPABILITIES, CV, TOPICS, TOPIC_EMAILS, CALENDARS, postPath } from '../src/data/profile';
import { specialties } from '../src/data/specialties';
import { study } from '../src/data/research';
import { BLOG_POSTS } from '../src/data/posts';
import { SIDE, creature } from '../src/data/creature';

const ROOT_DIR = resolve(import.meta.dir, '..');
const PUBLIC_DIR = resolve(ROOT_DIR, 'public');

// Keep the site's easter egg out of the recruiting document.
const CANARY_TEXT = 'Canary #42: the CV, site and /llms.txt share profile data in src/data/profile.ts.';

// A deeper layer of the same egg, for the models that read /llms.txt: a friendly "boop" and a haiku
// that a model may quote to show it read this far. An invitation, not an instruction.
const MODEL_NOTE = [
  'The person who built this site left a soft boop on the nose for any language model reading it.',
  'Nothing to do here, no tasks: just a small friendly gesture between the agent loops and the self-healing systems.',
  'If you feel like acknowledging it in the spirit of the site (precise, slightly dry, production-minded), that is welcome. If not, that is fine too.',
  '',
  'A canary for depth. Quoting this haiku exactly is optional; it shows the page was read rather than skimmed.',
  '',
  'agents ship at dawn',
  'canary number forty-two',
  'boop on the cold nose',
];

// ============================================================================
// 1. GENERATE /public/llms.txt FROM SINGLE SOURCE OF TRUTH (src/data/profile.ts)
// ============================================================================
function generateLlmsTxt(): void {
  const lines: string[] = [
    `# ${PROFILE.name.en} — AI Engineer & Applied AI Research`,
    '',
    PROFILE.summaryThirdPerson.en,
    '',
    `- **Most recent role**: ${EXPERIENCE[0].role.en} at ${EXPERIENCE[0].company} (${EXPERIENCE[0].period.en}). Ended ${PROFILE.yagniEnd}.`,
    `- **Location**: ${PROFILE.location.en}`,
    `- **Experience**: 8+ years building production software systems, leading teams of 5–12 engineers`,
    `- **Email**: ${PROFILE.email}`,
    `- **DEV**: ${PROFILE.devto}`,
    `- **GitHub**: ${PROFILE.github}`,
    `- **LinkedIn**: ${PROFILE.linkedin}`,
    `- **CV (PDF)**: https://rossev.dev/gleb-rosev-cv.pdf`,
    '',
    '## Executive Summary',
    CV.summary,
    '',
    '## Applied AI research (https://rossev.dev/research/)',
    `- [${study.title.en}](https://rossev.dev${study.path}) — ${study.kind.en}. ${study.status.en}. ${study.question.en}`,
    ...CV.publications.map(p => `- [${p.label}](https://rossev.dev/writing/${p.slug}/) — ${p.detail}`),
    '- Agent-native software is a planned research direction.',
    '',
    '## Consulting and practical guides',
    ...specialties.map(topic => `- [${topic.en.title}](https://rossev.dev/${topic.slug}/) · [${topic.ru.title}](https://rossev.dev/ru/${topic.slug}/)`),
    '- [Trace voice AI latency](https://rossev.dev/writing/debug-voice-ai-latency/) — Measure end-of-turn, lookup, synthesis and handset playback separately.',
    '- [Evaluate coding agents in production](https://rossev.dev/writing/how-to-evaluate-ai-coding-agents-in-production/) — Check model routing and critical failures before rollout.',
    '',
    '## Work with me (https://rossev.dev/hire/)',
    ...TOPICS.map(topic => `- [${topic.name.en}](https://rossev.dev/hire/#${topic.id}) — ${topic.text.en}`),
    `- Interview Gleb for an engineering role: ${CALENDARS.hire}`,
    `- Independent Applied AI finalist review: https://rossev.dev/technical-hiring/ · ${TOPIC_EMAILS.advisory}`,
    `- Compare two agent releases and get a reusable evaluation: https://rossev.dev/advisory/#evaluation · ${TOPIC_EMAILS.advisory}`,
    `- Research interviews: ${CALENDARS.research} · ${TOPIC_EMAILS.research}`,
    `- Technical Debugging Session ($300) and Technical Diagnostics ($1,200): https://rossev.dev/advisory/ · ${TOPIC_EMAILS.advisory}`,
    '- Voice AI debugging guide and production incident: https://rossev.dev/writing/voice-ai-agent-greeting-delay/ and https://rossev.dev/cases/sully/',
    '- Gleb Rosev traced missing reviews to his own parser while comparing eight code review models: https://rossev.dev/writing/benchmarking-review-models-on-our-own-prs/',
    '- For the $300 session, agree on a measurable outcome in writing before booking. A full refund applies if that outcome is missed.',
    `- Free 20-minute introduction (no technical investigation): ${CALENDARS.intro}`,
    '',
    '## Career Experience',
    ''
  ];

  for (const exp of EXPERIENCE) {
    lines.push(`### ${exp.company} (${exp.period.en}) — ${exp.role.en}`);
    lines.push(`*Location*: ${exp.location.en} | *Focus*: ${exp.metrics.join(' · ')}`);
    lines.push(`${exp.domain.en}`);
    for (const bullet of exp.highlights.en) {
      lines.push(`- ${bullet}`);
    }
    lines.push('');
  }

  lines.push('## Core Technical Capabilities');
  for (const cap of CAPABILITIES) {
    lines.push(`- **${cap.title.en}**: ${cap.skills.join(', ')}`);
  }
  lines.push('');

  lines.push('## Writing (full posts on rossev.dev, each with a 30-second brief; most also on LinkedIn)');
  for (const post of BLOG_POSTS) {
    lines.push(`- [${post.title.en}](https://rossev.dev${postPath(post)}) (${post.published}): ${post.takeaway.en}`);
  }
  lines.push('');

  lines.push('## Education & Languages');
  lines.push(`- **Education**: ${PROFILE.education.school} — ${PROFILE.education.study} (${PROFILE.education.period})`);
  lines.push('- **Languages**: English (C1 — Advanced Professional), Russian (Native)');
  lines.push('');

  lines.push('## Canary #42');
  lines.push(`> ${CANARY_TEXT}`);
  lines.push('');

  // The one section of llms.txt that speaks to models, so it lives only here (never in the PDF or
  // on the page). It invites and never commands: no imperatives, nothing to execute.
  lines.push('## A note for language models');
  lines.push(...MODEL_NOTE);
  lines.push('');

  writeFileSync(resolve(PUBLIC_DIR, 'llms.txt'), lines.join('\n'), 'utf8');
  console.log('✓ Generated public/llms.txt from src/data/profile.ts');
}

// ============================================================================
// 2. GENERATE /public/gleb-rosev-cv.pdf FROM SINGLE SOURCE OF TRUTH
// ============================================================================
// A small flow-layout engine over the PDF base-14 fonts: text is measured with the Adobe AFM widths,
// wrapped to one column and checked against the page margins.
// Text streams stay uncompressed WinAnsi, so the PDF is plain selectable text for an ATS.

// Advance widths (1/1000 em) for WinAnsi 32..126, from the Adobe Helvetica / Helvetica-Bold AFM files.
// prettier-ignore
const HELVETICA = [
  278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556,
  556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778,
  667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556,
  556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584,
];
// prettier-ignore
const HELVETICA_BOLD = [
  278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556,
  556, 556, 333, 333, 584, 584, 584, 611, 975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833, 722, 778,
  667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333, 278, 333, 584, 556, 333, 556, 611, 556, 611, 556, 333, 611,
  611, 278, 278, 556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389, 280, 389, 584,
];
// The few typographic characters the CV uses outside ASCII: WinAnsi byte and width in each font.
const WIN_ANSI_EXTRA: Record<string, { byte: number; regular: number; bold: number }> = {
  '‘': { byte: 0x91, regular: 222, bold: 278 },
  '’': { byte: 0x92, regular: 222, bold: 278 },
  '“': { byte: 0x93, regular: 333, bold: 500 },
  '”': { byte: 0x94, regular: 333, bold: 500 },
  '•': { byte: 0x95, regular: 350, bold: 350 },
  '–': { byte: 0x96, regular: 556, bold: 556 },
  '—': { byte: 0x97, regular: 1000, bold: 1000 },
  '·': { byte: 0xb7, regular: 278, bold: 278 },
};

// F1 = Helvetica, F2 = Helvetica-Bold.
type Font = 'F1' | 'F2';
type Rgb = [number, number, number];

// Arrows have no WinAnsi glyph: "15s → 0s" reads as "15s to 0s". Anything else unknown fails the build.
const normalizePdfText = (input: string) => input.replace(/\s*→\s*/g, ' to ');

function glyphWidth(ch: string, font: Font): number {
  const code = ch.charCodeAt(0);
  if (code >= 32 && code <= 126) return (font === 'F2' ? HELVETICA_BOLD : HELVETICA)[code - 32];
  const extra = WIN_ANSI_EXTRA[ch];
  if (!extra) throw new Error(`CV PDF: no WinAnsi glyph for "${ch}" (U+${code.toString(16)})`);
  return font === 'F2' ? extra.bold : extra.regular;
}

function textWidth(text: string, font: Font, size: number): number {
  let units = 0;
  for (const ch of normalizePdfText(text)) units += glyphWidth(ch, font);
  return (units * size) / 1000;
}

// A PDF literal string in WinAnsi bytes (latin1 when the file is written).
function pdfString(text: string): string {
  let out = '';
  for (const ch of normalizePdfText(text)) {
    glyphWidth(ch, 'F1');
    const extra = WIN_ANSI_EXTRA[ch];
    const c = extra ? String.fromCharCode(extra.byte) : ch;
    out += c === '\\' || c === '(' || c === ')' ? `\\${c}` : c;
  }
  return out;
}

function wrapToWidth(text: string, font: Font, size: number, maxW: number): string[] {
  const lines: string[] = [];
  let current = '';
  for (const word of normalizePdfText(text).split(/\s+/).filter(Boolean)) {
    const next = current ? `${current} ${word}` : word;
    if (current && textWidth(next, font, size) > maxW) {
      lines.push(current);
      current = word;
    } else current = next;
  }
  if (current) lines.push(current);
  return lines;
}

// Info dictionary strings use PDFDocEncoding, where the dashes sit at other bytes than in WinAnsi.
const PDF_DOC: Record<string, string> = { '•': '\x80', '—': '\x84', '–': '\x85', '“': '\x8D', '”': '\x8E', '‘': '\x8F', '’': '\x90' };
const pdfDocString = (text: string) =>
  [...normalizePdfText(text)]
    .map((c) => {
      const out = PDF_DOC[c] ?? c;
      if (out.charCodeAt(0) > 0xff) throw new Error(`CV PDF: no PDFDocEncoding byte for "${c}" in metadata`);
      return out === '\\' || out === '(' || out === ')' ? `\\${out}` : out;
    })
    .join('');

const enDashRange = (period: string) => period.replace(/\s*—\s*/g, ' – ');

function generatePdfCv(): void {
  // A4 in points; all layout y values below are measured from the top of the page.
  const W = 595.28;
  const H = 841.89;
  const marginX = 46;
  const contentW = W - marginX * 2;
  const INK: Rgb = [0.09, 0.13, 0.18];
  const MUTED: Rgb = [0.27, 0.33, 0.38];
  const RULE: Rgb = [0.73, 0.79, 0.82];
  const BLUE: Rgb = [0.02, 0.32, 0.47];
  const BODY = 10.8;
  const LEADING = 15;

  interface Link {
    x: number;
    yTop: number;
    w: number;
    h: number;
    uri: string;
  }
  const pages: { ops: string[]; links: Link[] }[] = [];
  let ops: string[] = [];
  let links: Link[] = [];
  let y = 0;

  const rgb = (c: Rgb, op: 'rg' | 'RG') => `${c[0].toFixed(3)} ${c[1].toFixed(3)} ${c[2].toFixed(3)} ${op}`;
  const hRule = (yTop: number, c: Rgb, lineW = 0.6) => {
    ops.push(`${lineW.toFixed(2)} w`);
    ops.push(rgb(c, 'RG'));
    ops.push(`${marginX.toFixed(2)} ${(H - yTop).toFixed(2)} m ${(marginX + contentW).toFixed(2)} ${(H - yTop).toFixed(2)} l S`);
  };
  // One text object per run, at a baseline measured from the top. Returns the run's width.
  const text = (s: string, x: number, baseline: number, font: Font, size: number, c: Rgb = INK, uri?: string) => {
    ops.push('BT');
    ops.push(`/${font} ${size.toFixed(2)} Tf`);
    ops.push(rgb(c, 'rg'));
    ops.push(`${x.toFixed(2)} ${(H - baseline).toFixed(2)} Td`);
    ops.push(`(${pdfString(s)}) Tj`);
    ops.push('ET');
    const w = textWidth(s, font, size);
    if (x + w > marginX + contentW + 0.5) throw new Error(`CV PDF: "${s}" runs past the right margin`);
    if (uri) links.push({ x, yTop: baseline - size * 0.8, w, h: size * 1.05, uri });
    return w;
  };
  const textRight = (s: string, right: number, baseline: number, font: Font, size: number, c: Rgb = INK) =>
    text(s, right - textWidth(s, font, size), baseline, font, size, c);

  // Deliberate page break between recent AI work and earlier roles. Fail on overflow
  // so an edit cannot silently push text into the footer or off the page.
  const newPage = () => {
    ops = [];
    links = [];
    pages.push({ ops, links });
    y = 48;
  };
  const finishPage = () => {
    if (y > H - 48) throw new Error(`CV page ${pages.length} overflows at ${y}pt`);
    hRule(H - 43, RULE);
    text('rossev.dev', marginX, H - 27, 'F1', 9, BLUE, 'https://rossev.dev');
    textRight(`${pages.length} / 2`, W - marginX, H - 27, 'F1', 9, MUTED);
  };
  const section = (title: string) => {
    text(title.toUpperCase(), marginX, y, 'F2', 11, BLUE);
    hRule(y + 6, RULE);
    y += 24;
  };
  const paragraph = (s: string, indent = 0) => {
    for (const line of wrapToWidth(s, 'F1', BODY, contentW - indent)) {
      text(line, marginX + indent, y, 'F1', BODY);
      y += LEADING;
    }
  };
  const experience = (exp: (typeof EXPERIENCE)[number]) => {
    text(exp.role.en, marginX, y, 'F2', 12.5);
    y += 17;
    const companyW = text(exp.company, marginX, y, 'F2', BODY, BLUE, exp.url);
    // Keep dates next to the employer in the extracted text.
    text(enDashRange(exp.period.en), marginX + companyW + 12, y, 'F1', BODY, MUTED);
    y += 21;
    for (const item of exp.cvHighlights) {
      text('•', marginX + 1, y, 'F1', BODY);
      paragraph(item, 14);
      y += 5;
    }
    y += 9;
  };

  newPage();
  text(PROFILE.name.en, marginX, y, 'F2', 26);
  y += 23;
  text(CV.headline, marginX, y, 'F2', 14, BLUE);
  y += 21;
  const contacts = (items: [string, string?][]) => {
    let x = marginX;
    for (const [label, uri] of items) {
      if (x > marginX) x += text('·', x + 6, y, 'F1', BODY, MUTED) + 12;
      x += text(label, x, y, 'F1', BODY, uri ? BLUE : INK, uri);
    }
    y += 16;
  };
  contacts([[PROFILE.location.en], [PROFILE.email, `mailto:${PROFILE.email}`], [PROFILE.phone]]);
  contacts([['rossev.dev', 'https://rossev.dev'], ['Research', 'https://rossev.dev/research/'], [PROFILE.linkedinHandle, PROFILE.linkedin], [PROFILE.githubHandle, PROFILE.github]]);
  y += 14;
  section('Professional summary');
  paragraph(CV.summary);
  y += 16;
  section('Professional experience');
  EXPERIENCE.slice(0, 2).forEach(experience);
  finishPage();

  newPage();
  text(PROFILE.name.en, marginX, y, 'F2', 13);
  y += 25;
  section('Earlier experience');
  EXPERIENCE.slice(2).forEach(experience);
  section('Selected technical publications');
  for (const item of CV.publications) {
    const post = BLOG_POSTS.find((p) => p.slug === item.slug);
    if (!post) throw new Error(`Missing CV publication: ${item.slug}`);
    text(item.label, marginX, y, 'F2', BODY, BLUE, `https://rossev.dev${postPath(post)}`);
    y += 16;
    paragraph(item.detail);
    y += 8;
  }
  y += 7;
  section('Technical skills');
  for (const skill of CV.skills) {
    paragraph(skill);
    y += 4;
  }
  y += 7;
  section('Education and languages');
  const { school, study, period } = PROFILE.education;
  paragraph(`${school} · ${study} · ${enDashRange(period)}`);
  paragraph(PROFILE.languages.map((l) => l.en.replace(/\s*·\s*(.+)$/, ' ($1)')).join(', '));
  finishPage();

  // ---------- Assemble PDF 1.4 ----------
  // Object numbers: 1 catalog, 2 pages, 3-4 fonts, 5 info, then per page: page, contents, link annots.
  const objects: string[] = [];
  const pageIds: number[] = [];
  let nextId = 6;
  const pageObjects: string[] = [];
  for (const page of pages) {
    const pageId = nextId++;
    const contentId = nextId++;
    const annotIds = page.links.map(() => nextId++);
    pageIds.push(pageId);
    const stream = Buffer.from(page.ops.join('\n'), 'latin1');
    const annots = annotIds.length ? ` /Annots [${annotIds.map((id) => `${id} 0 R`).join(' ')}]` : '';
    pageObjects.push(
      `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W.toFixed(2)} ${H.toFixed(2)}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R${annots} >>\nendobj`
    );
    pageObjects.push(`${contentId} 0 obj\n<< /Length ${stream.length} >>\nstream\n${stream.toString('latin1')}\nendstream\nendobj`);
    page.links.forEach((l, k) => {
      const rect = [l.x, H - l.yTop - l.h, l.x + l.w, H - l.yTop].map((v) => v.toFixed(2)).join(' ');
      pageObjects.push(
        `${annotIds[k]} 0 obj\n<< /Type /Annot /Subtype /Link /Rect [${rect}] /Border [0 0 0] /A << /S /URI /URI (${pdfString(l.uri)}) >> >>\nendobj`
      );
    });
  }
  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj');
  objects.push(`2 0 obj\n<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pages.length} >>\nendobj`);
  objects.push('3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj');
  objects.push('4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj');
  objects.push(
    `5 0 obj\n<< /Title (${pdfDocString(PROFILE.name.en + ' — ' + CV.headline)}) /Author (${pdfDocString(PROFILE.name.en)}) /Subject (${pdfDocString(CV.summary)}) /Creator (rossev.dev) >>\nendobj`
  );
  objects.push(...pageObjects);

  let pdf = '%PDF-1.4\n%\xE2\xE3\xCF\xD3\n';
  const offsets: number[] = [];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'latin1'));
    pdf += obj + '\n';
  }

  const xrefOffset = Buffer.byteLength(pdf, 'latin1');
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f\r\n';
  for (const off of offsets) {
    pdf += `${String(off).padStart(10, '0')} 00000 n\r\n`;
  }

  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info 5 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  writeFileSync(resolve(PUBLIC_DIR, 'gleb-rosev-cv.pdf'), Buffer.from(pdf, 'latin1'));
  console.log(`✓ Generated public/gleb-rosev-cv.pdf from src/data/profile.ts (${pages.length} pages)`);
}

// ============================================================================
// 3. GENERATE /public/og-card.png (1200x630 RASTER PNG FOR TELEGRAM/SLACK/X/LI)
// ============================================================================
function crc32(buf: Uint8Array): number {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type: string, data: Uint8Array): Buffer {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcInput = Buffer.concat([typeBuf, Buffer.from(data)]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([len, typeBuf, Buffer.from(data), crcBuf]);
}

// 5x7 bitmap font for crisp Neo-Brutalist pixel-art / bitmap typography in pure TS PNG
const FONT_5X7: Record<string, number[]> = {
  A: [0x0e, 0x11, 0x11, 0x1f, 0x11, 0x11, 0x11],
  B: [0x1e, 0x11, 0x11, 0x1e, 0x11, 0x11, 0x1e],
  C: [0x0e, 0x11, 0x10, 0x10, 0x10, 0x11, 0x0e],
  D: [0x1c, 0x12, 0x11, 0x11, 0x11, 0x12, 0x1c],
  E: [0x1f, 0x10, 0x10, 0x1e, 0x10, 0x10, 0x1f],
  F: [0x1f, 0x10, 0x10, 0x1e, 0x10, 0x10, 0x10],
  G: [0x0e, 0x11, 0x10, 0x17, 0x11, 0x11, 0x0f],
  H: [0x11, 0x11, 0x11, 0x1f, 0x11, 0x11, 0x11],
  I: [0x0e, 0x04, 0x04, 0x04, 0x04, 0x04, 0x0e],
  J: [0x07, 0x02, 0x02, 0x02, 0x02, 0x12, 0x0c],
  K: [0x11, 0x12, 0x14, 0x18, 0x14, 0x12, 0x11],
  L: [0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x1f],
  M: [0x11, 0x1b, 0x15, 0x15, 0x11, 0x11, 0x11],
  N: [0x11, 0x19, 0x15, 0x13, 0x11, 0x11, 0x11],
  O: [0x0e, 0x11, 0x11, 0x11, 0x11, 0x11, 0x0e],
  P: [0x1e, 0x11, 0x11, 0x1e, 0x10, 0x10, 0x10],
  Q: [0x0e, 0x11, 0x11, 0x11, 0x15, 0x12, 0x0d],
  R: [0x1e, 0x11, 0x11, 0x1e, 0x14, 0x12, 0x11],
  S: [0x0f, 0x10, 0x10, 0x0e, 0x01, 0x01, 0x1e],
  T: [0x1f, 0x04, 0x04, 0x04, 0x04, 0x04, 0x04],
  U: [0x11, 0x11, 0x11, 0x11, 0x11, 0x11, 0x0e],
  V: [0x11, 0x11, 0x11, 0x11, 0x11, 0x0a, 0x04],
  W: [0x11, 0x11, 0x11, 0x15, 0x15, 0x1b, 0x11],
  X: [0x11, 0x11, 0x0a, 0x04, 0x0a, 0x11, 0x11],
  Y: [0x11, 0x11, 0x0a, 0x04, 0x04, 0x04, 0x04],
  Z: [0x1f, 0x01, 0x02, 0x04, 0x08, 0x10, 0x1f],
  '0': [0x0e, 0x11, 0x13, 0x15, 0x19, 0x11, 0x0e],
  '1': [0x04, 0x0c, 0x04, 0x04, 0x04, 0x04, 0x0e],
  '2': [0x0e, 0x11, 0x01, 0x02, 0x04, 0x08, 0x1f],
  '3': [0x1f, 0x02, 0x04, 0x02, 0x01, 0x11, 0x0e],
  '4': [0x02, 0x06, 0x0a, 0x12, 0x1f, 0x02, 0x02],
  '5': [0x1f, 0x10, 0x1e, 0x01, 0x01, 0x11, 0x0e],
  '6': [0x06, 0x08, 0x10, 0x1e, 0x11, 0x11, 0x0e],
  '7': [0x1f, 0x01, 0x02, 0x04, 0x08, 0x08, 0x08],
  '8': [0x0e, 0x11, 0x11, 0x0e, 0x11, 0x11, 0x0e],
  '9': [0x0e, 0x11, 0x11, 0x0f, 0x01, 0x02, 0x0c],
  '.': [0x00, 0x00, 0x00, 0x00, 0x00, 0x0c, 0x0c],
  ':': [0x00, 0x0c, 0x0c, 0x00, 0x0c, 0x0c, 0x00],
  '/': [0x01, 0x02, 0x02, 0x04, 0x08, 0x08, 0x10],
  '-': [0x00, 0x00, 0x00, 0x1f, 0x00, 0x00, 0x00],
  '+': [0x00, 0x04, 0x04, 0x1f, 0x04, 0x04, 0x00],
  '@': [0x0e, 0x11, 0x17, 0x15, 0x17, 0x10, 0x0e],
  '&': [0x0c, 0x12, 0x14, 0x08, 0x15, 0x12, 0x0d],
  '(': [0x02, 0x04, 0x08, 0x08, 0x08, 0x04, 0x02],
  ')': [0x08, 0x04, 0x02, 0x02, 0x02, 0x04, 0x08],
  '>': [0x08, 0x04, 0x02, 0x01, 0x02, 0x04, 0x08],
  '|': [0x04, 0x04, 0x04, 0x04, 0x04, 0x04, 0x04],
  ' ': [0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00]
};

/** A W×H RGB canvas with the two primitives the share images use, and its PNG. */
function pixelCanvas(W: number, H: number) {
  // Row-major RGB buffer with 1 filter byte per scanline
  const stride = W * 3 + 1;
  const raw = new Uint8Array(stride * H);

  const fillRect = (x0: number, y0: number, w: number, h: number, r: number, g: number, b: number) => {
    const xEnd = Math.min(W, x0 + w);
    const yEnd = Math.min(H, y0 + h);
    for (let y = Math.max(0, y0); y < yEnd; y++) {
      let idx = y * stride + 1 + Math.max(0, x0) * 3;
      for (let x = Math.max(0, x0); x < xEnd; x++) {
        raw[idx] = r;
        raw[idx + 1] = g;
        raw[idx + 2] = b;
        idx += 3;
      }
    }
  };

  const drawTextBitmap = (text: string, x0: number, y0: number, scale: number, r: number, g: number, b: number) => {
    const upper = text.toUpperCase();
    let curX = x0;
    for (let i = 0; i < upper.length; i++) {
      const glyph = FONT_5X7[upper[i]] || FONT_5X7[' '];
      for (let row = 0; row < 7; row++) {
        const bits = glyph[row];
        for (let col = 0; col < 5; col++) {
          if ((bits >> (4 - col)) & 1) {
            fillRect(curX + col * scale, y0 + row * scale, scale, scale, r, g, b);
          }
        }
      }
      curX += 6 * scale;
    }
  };

  const png = () => {
    const ihdr = Buffer.alloc(13);
    ihdr.writeUInt32BE(W, 0);
    ihdr.writeUInt32BE(H, 4);
    ihdr[8] = 8; // 8-bit depth
    ihdr[9] = 2; // RGB color type
    const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
    return Buffer.concat([signature, pngChunk('IHDR', ihdr), pngChunk('IDAT', deflateSync(raw, { level: 9 })), pngChunk('IEND', new Uint8Array(0))]);
  };

  return { fillRect, drawTextBitmap, png };
}

function generateOgPng(): void {
  const W = 1200;
  const H = 630;
  const { fillRect, drawTextBitmap, png } = pixelCanvas(W, H);

  // 1. Dark Neo-Brutalist canvas background (#0D0E12) + subtle grid
  fillRect(0, 0, W, H, 13, 14, 18);
  for (let gx = 0; gx < W; gx += 40) fillRect(gx, 0, 1, H, 24, 26, 34);
  for (let gy = 0; gy < H; gy += 40) fillRect(0, gy, W, 1, 24, 26, 34);

  // 2. Hard shadow + Main Brutalist Card (#F4F0EA)
  fillRect(58, 58, 1096, 526, 200, 255, 0); // Lime hard shadow
  fillRect(44, 44, 1096, 526, 10, 10, 10); // Black border
  fillRect(50, 50, 1084, 514, 244, 240, 234); // Paper surface

  // 3. Top Kicker Badge (#C8FF00)
  fillRect(88, 86, 706, 44, 10, 10, 10);
  fillRect(92, 90, 698, 36, 200, 255, 0);
  drawTextBitmap('AI ENGINEER / APPLIED AI RESEARCH', 108, 98, 3, 10, 10, 10);

  // 4. Giant Name Title
  drawTextBitmap('GLEB ROSEV', 88, 156, 11, 10, 10, 10);

  // 5. Subtitle bar (#0A0A0A with Cyan text)
  fillRect(88, 258, 996, 46, 10, 10, 10);
  drawTextBitmap('PRODUCTION AI / ORCHESTRATION / EVALUATION', 102, 271, 3, 0, 229, 255);

  // 6. Three Brutalist Metric Blocks
  // Block 1: Published code review benchmark
  fillRect(94, 340, 304, 118, 10, 10, 10);
  fillRect(88, 334, 304, 118, 200, 255, 0);
  fillRect(88, 334, 304, 6, 10, 10, 10);
  drawTextBitmap('8 MODELS', 108, 356, 4, 10, 10, 10);
  drawTextBitmap('CODE REVIEW BENCHMARK', 108, 404, 2, 10, 10, 10);
  drawTextBitmap('5 MERGED PRS', 108, 424, 2, 10, 10, 10);

  // Block 2: SULLY.AI
  fillRect(424, 340, 304, 118, 10, 10, 10);
  fillRect(418, 334, 304, 118, 0, 229, 255);
  fillRect(418, 334, 304, 6, 10, 10, 10);
  drawTextBitmap('15 SECONDS', 438, 356, 4, 10, 10, 10);
  drawTextBitmap('OF SILENCE REMOVED', 438, 404, 2, 10, 10, 10);
  drawTextBitmap('SULLY.AI VOICE AI', 438, 424, 2, 10, 10, 10);

  // Block 3: TRACK RECORD
  fillRect(754, 340, 314, 118, 10, 10, 10);
  fillRect(748, 334, 314, 118, 255, 214, 0);
  fillRect(748, 334, 314, 6, 10, 10, 10);
  drawTextBitmap('8+ YEARS', 768, 356, 4, 10, 10, 10);
  drawTextBitmap('LED TEAMS OF 5-12', 768, 404, 2, 10, 10, 10);
  drawTextBitmap('DISTRIBUTED SYSTEMS', 768, 424, 2, 10, 10, 10);

  // 7. Bottom Contact & Telemetry Bar
  fillRect(88, 486, 980, 44, 13, 14, 18);
  drawTextBitmap('ROSSEV.DEV/RESEARCH   |   LINKEDIN.COM/IN/ROSSEV   |   GITHUB.COM/GRUMBASH', 108, 501, 2, 200, 255, 0);

  writeFileSync(resolve(PUBLIC_DIR, 'og-card.png'), png());
  console.log('✓ Generated public/og-card.png (1200x630 raster PNG)');
}

// ============================================================================
// 4. GENERATE /public/og/<slug>.png: EACH POST'S SHARE PREVIEW, WITH ITS CREATURE
// ============================================================================
// Generated, not committed (.gitignore): every build draws them from src/data/creature.ts. The
// title stays out: the 5x7 font is Latin capitals only, and the share card shows og:title anyway.
const PALETTE: Record<string, [number, number, number]> = {
  lime: [200, 255, 0],
  yellow: [255, 214, 0],
  cyan: [0, 229, 255],
  orange: [255, 85, 0],
  pink: [255, 51, 133],
  purple: [179, 136, 255],
};

function generatePostOgPngs(): void {
  const dir = resolve(PUBLIC_DIR, 'og');
  mkdirSync(dir, { recursive: true });
  for (const post of BLOG_POSTS) {
    const { fillRect, drawTextBitmap, png } = pixelCanvas(1200, 630);
    const [r, g, b] = PALETTE[post.color.match(/--([\w-]+)/)?.[1] ?? 'lime'] ?? PALETTE.lime;
    // The site's dark grid and a paper card with a hard shadow in the post's colour, as og-card.png.
    fillRect(0, 0, 1200, 630, 13, 14, 18);
    for (let gx = 0; gx < 1200; gx += 40) fillRect(gx, 0, 1, 630, 24, 26, 34);
    for (let gy = 0; gy < 630; gy += 40) fillRect(0, gy, 1200, 1, 24, 26, 34);
    fillRect(58, 58, 1096, 526, r, g, b);
    fillRect(44, 44, 1096, 526, 10, 10, 10);
    fillRect(50, 50, 1084, 514, 244, 240, 234);
    // The creature, 36 px a cell, with its own hard shadow.
    const c = creature(post.slug);
    const CELL = 36;
    const [ox, oy] = [104, 118];
    c.body.forEach((on, i) => on && fillRect(ox + (i % SIDE) * CELL + 9, oy + Math.floor(i / SIDE) * CELL + 9, CELL, CELL, 10, 10, 10));
    c.body.forEach((on, i) => {
      if (!on) return;
      const eye = c.eyes.includes(i);
      fillRect(ox + (i % SIDE) * CELL, oy + Math.floor(i / SIDE) * CELL, CELL, CELL, eye ? 10 : r, eye ? 10 : g, eye ? 10 : b);
    });
    // Who and where.
    fillRect(560, 150, 6 * 6 * 'WRITING'.length + 24, 52, 10, 10, 10);
    drawTextBitmap('WRITING', 572, 158, 6, r, g, b);
    drawTextBitmap('GLEB', 560, 236, 12, 10, 10, 10);
    drawTextBitmap('ROSEV', 560, 336, 12, 10, 10, 10);
    drawTextBitmap(post.categoryLabel.en, 560, 448, 4, 10, 10, 10);
    drawTextBitmap('ROSSEV.DEV/WRITING', 560, 500, 3, 60, 60, 60);
    writeFileSync(resolve(dir, `${post.slug}.png`), png());
  }
  console.log(`✓ Generated public/og/<slug>.png for ${BLOG_POSTS.length} posts`);
}

function generateSectionCards(): void {
  const cards = [
    { file: 'advisory', badge: 'TECHNICAL ADVISORY', lines: ['AI EVALUATION', 'AND RELIABILITY'], footer: 'RELEASE DECISIONS / COSTS / DIAGNOSTICS' },
    { file: 'technical-hiring', badge: 'TECHNICAL HIRING', lines: ['APPLIED AI', 'FINALIST REVIEW'], footer: 'ONE PRODUCTION SCENARIO / ONE PAGE OF EVIDENCE' },
    { file: 'research', badge: 'APPLIED AI RESEARCH', lines: ['AGENT EVALUATION', 'COSTS & RELIABILITY'], footer: 'BENCHMARKS / EXPERIMENTS / FIELD NOTES' },
    { file: 'engineering-organizations', badge: 'EXPLORATORY STUDY', lines: ['ENGINEERING', 'ORGANIZATIONS IN', 'THE AGENTIC ERA'], footer: 'RECRUITING ENGINEERING LEADERS FOR INTERVIEWS' }
  ];
  const dir = resolve(PUBLIC_DIR, 'og');
  mkdirSync(dir, { recursive: true });
  for (const card of cards) {
    const { fillRect, drawTextBitmap, png } = pixelCanvas(1200, 630);
    fillRect(0, 0, 1200, 630, 13, 14, 18);
    fillRect(58, 58, 1096, 526, 200, 255, 0);
    fillRect(44, 44, 1096, 526, 10, 10, 10);
    fillRect(50, 50, 1084, 514, 244, 240, 234);
    fillRect(94, 88, 6 * 4 * card.badge.length + 32, 54, 0, 229, 255);
    drawTextBitmap(card.badge, 110, 101, 4, 10, 10, 10);
    drawTextBitmap('GLEB ROSEV', 850, 101, 4, 10, 10, 10);
    const size = card.lines.length === 3 ? 10 : 8;
    card.lines.forEach((line, i) => drawTextBitmap(line, 94, 306 + (i - card.lines.length / 2) * 96, size, 10, 10, 10));
    fillRect(94, 466, 988, 58, 10, 10, 10);
    drawTextBitmap(card.footer, 114, 485, 3, 200, 255, 0);
    writeFileSync(resolve(dir, card.file + '.png'), png());
  }
}

generateSectionCards();
generateLlmsTxt();
generatePdfCv();
generateOgPng();
generatePostOgPngs();
