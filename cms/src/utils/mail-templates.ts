import fs from 'fs';
import path from 'path';
import { escapeHtml } from './form-intake';

export type TrainingProgramCode = 'PROJEKTAVIMAS' | 'MONTUOTOJAS' | 'SPECIALISTAS';

const TEMPLATE_DIR_CANDIDATES = [
  path.join(process.cwd(), 'email-templates'),
  path.join(process.cwd(), 'cms', 'email-templates'),
];

const TRAINING_TEMPLATES: Record<
  TrainingProgramCode,
  { file: string; subject: string }
> = {
  PROJEKTAVIMAS: {
    file: '01_patvirtinimas_PROJEKTAVIMAS.html',
    subject: 'Gavome jūsų registraciją – „Projektavimas su Filigran“',
  },
  MONTUOTOJAS: {
    file: '01_patvirtinimas_MONTUOTOJAS.html',
    subject: 'Gavome jūsų registraciją – „Sertifikuotas montuotojas“',
  },
  SPECIALISTAS: {
    file: '01_patvirtinimas_SPECIALISTAS.html',
    subject: 'Gavome jūsų užklausą – montavimo specialistas objekte',
  },
};

function resolveTemplateDir() {
  return TEMPLATE_DIR_CANDIDATES.find((dir) => fs.existsSync(dir)) || TEMPLATE_DIR_CANDIDATES[0];
}

function readTemplate(file: string) {
  const filePath = path.join(resolveTemplateDir(), file);
  return fs.readFileSync(filePath, 'utf8');
}

function htmlToText(html: string) {
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+\n/g, '\n')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

export function trainingTemplateFor(program?: string) {
  const code = String(program || '').toUpperCase() as TrainingProgramCode;
  return TRAINING_TEMPLATES[code] || TRAINING_TEMPLATES.PROJEKTAVIMAS;
}

export function renderTrainingConfirmation(program?: string) {
  const meta = trainingTemplateFor(program);
  const html = readTemplate(meta.file);
  return { subject: meta.subject, html, text: htmlToText(html) };
}

export function renderDownloadWelcome(documentTitle: string) {
  const html = readTemplate('06_sveikinimas_atsisiuntus.html').replace(
    /\{\{\s*params\.DOKUMENTAS\s*\}\}/g,
    escapeHtml(documentTitle || 'Helstomm medžiaga')
  );
  return {
    subject: 'Ačiū, kad naudojatės Helstomm medžiaga',
    html,
    text: htmlToText(html),
  };
}

export function withProjectCopy(recipients: string[]) {
  const copy = 'projektai@helstomm.lt';
  const emails = recipients.map((item) => item.trim().toLowerCase()).filter(Boolean);
  return emails.includes(copy) ? emails : [...emails, copy];
}
