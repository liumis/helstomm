import fs from 'fs';
import nodemailer from 'nodemailer';
import { Resend } from 'resend';

export type MailAttachment = {
  filename: string;
  path: string;
};

export type OutboundMail = {
  to: string[];
  cc?: string[];
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
  fromName: string;
  fromEmail: string;
  attachments?: MailAttachment[];
};

function env(name: string) {
  return String(process.env[name] || '').trim();
}

export function resendConfigured() {
  return Boolean(env('RESEND_API_KEY'));
}

export function smtpConfigured() {
  return Boolean(env('SMTP_HOST'));
}

export function mailConfigured() {
  return resendConfigured() || smtpConfigured();
}

export function mailFromFallback() {
  return env('MAIL_FROM') || env('SMTP_FROM') || 'noreply@helstomm.lt';
}

function fromHeader(input: OutboundMail) {
  return `${input.fromName} <${input.fromEmail}>`;
}

async function sendWithResend(input: OutboundMail) {
  const resend = new Resend(env('RESEND_API_KEY'));
  const attachments = (input.attachments || []).map((file) => ({
    filename: file.filename,
    content: fs.readFileSync(file.path),
  }));

  const { data, error } = await resend.emails.send({
    from: fromHeader(input),
    to: input.to,
    cc: input.cc?.length ? input.cc : undefined,
    replyTo: input.replyTo || undefined,
    subject: input.subject,
    html: input.html,
    text: input.text,
    attachments: attachments.length ? attachments : undefined,
  });

  if (error) {
    throw new Error(`Resend: ${error.message}`);
  }

  return data?.id || '';
}

async function sendWithSmtp(input: OutboundMail) {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth:
      process.env.SMTP_USER && process.env.SMTP_PASS
        ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
        : undefined,
  });

  await transporter.sendMail({
    from: fromHeader(input),
    to: input.to.join(', '),
    cc: input.cc?.length ? input.cc.join(', ') : undefined,
    replyTo: input.replyTo || undefined,
    subject: input.subject,
    text: input.text,
    html: input.html,
    attachments: input.attachments,
  });
}

export async function deliverMail(input: OutboundMail) {
  if (resendConfigured()) {
    const id = await sendWithResend(input);
    return { provider: 'resend' as const, id };
  }

  if (!smtpConfigured()) {
    return { provider: 'none' as const, id: '' };
  }

  await sendWithSmtp(input);
  return { provider: 'smtp' as const, id: '' };
}
