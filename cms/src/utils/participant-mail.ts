import type { Core } from '@strapi/strapi';
import { brevoMokymaiListId, brevoNewsListId, brevoWwwListId, upsertBrevoContact } from './brevo';
import { getMailSettings, mailConfigured, sendHtmlMail } from './form-intake';
import { renderDownloadWelcome, renderTrainingConfirmation } from './mail-templates';
import {
  markTrainingConfirmationFailed,
  markTrainingConfirmationSent,
  markWelcomeEmailSent,
  welcomeEmailAlreadySent,
} from './notion-crm';

const REPLY_TO = 'info@helstomm.lt';
const PROJECT_CC = 'projektai@helstomm.lt';

function fromEmail(fallback?: string) {
  return process.env.MAIL_FROM || process.env.SMTP_FROM || fallback || REPLY_TO;
}

async function addBrevoLists(
  strapi: Core.Strapi,
  input: {
    email: string;
    name?: string;
    company?: string;
    program?: string;
    notionId?: string;
    consent?: boolean;
    training?: boolean;
    www?: boolean;
  }
) {
  try {
    if (input.training && brevoMokymaiListId()) {
      await upsertBrevoContact({
        email: input.email,
        name: input.name,
        company: input.company,
        program: input.program,
        notionId: input.notionId,
        listId: String(brevoMokymaiListId()),
      });
    }
    if (input.www && input.consent && brevoWwwListId()) {
      await upsertBrevoContact({
        email: input.email,
        name: input.name,
        company: input.company,
        notionId: input.notionId,
        listId: String(brevoWwwListId()),
      });
    }
    if (input.consent && brevoNewsListId()) {
      await upsertBrevoContact({
        email: input.email,
        name: input.name,
        company: input.company,
        program: input.program,
        notionId: input.notionId,
        listId: String(brevoNewsListId()),
      });
    }
  } catch (error) {
    strapi.log.warn(`Brevo contact skipped: ${String(error).slice(0, 300)}`);
  }
}

export async function sendTrainingConfirmation(
  strapi: Core.Strapi,
  input: {
    email: string;
    name: string;
    company?: string;
    program?: string;
    consent?: boolean;
    isNew: boolean;
    trainingPageId?: string;
  }
) {
  if (!input.isNew) return { sent: false, reason: 'repeat' as const };
  if (!mailConfigured()) {
    strapi.log.warn('Training confirmation skipped: RESEND_API_KEY and SMTP_HOST are not set.');
    return { sent: false, reason: 'smtp-missing' as const };
  }

  const mail = await getMailSettings(strapi);
  try {
    const rendered = renderTrainingConfirmation(input.program);
    const result = await sendHtmlMail(strapi, {
      to: [input.email],
      cc: [PROJECT_CC],
      replyTo: REPLY_TO,
      subject: rendered.subject,
      html: rendered.html,
      text: rendered.text,
      fromName: mail.fromName || 'UAB Helstomm Group',
      fromEmail: fromEmail(mail.fromEmail),
    });
    if (result.sent) {
      await markTrainingConfirmationSent(input.trainingPageId);
      await addBrevoLists(strapi, {
        email: input.email,
        name: input.name,
        company: input.company,
        program: input.program,
        notionId: input.trainingPageId,
        consent: input.consent,
        training: true,
      });
    }
    return result;
  } catch (error) {
    await markTrainingConfirmationFailed(input.trainingPageId, String(error));
    strapi.log.error(`Training confirmation failed: ${String(error).slice(0, 300)}`);
    return { sent: false, reason: 'error' as const };
  }
}

async function localWelcomeAlreadySent(strapi: Core.Strapi, email: string) {
  const [docs, calcs] = await Promise.all([
    strapi.documents('api::document-activity.document-activity').findMany({
      filters: { email },
      limit: 3,
    } as any),
    strapi.documents('api::calculator-submission.calculator-submission').findMany({
      filters: { email },
      limit: 3,
    } as any),
  ]);
  const count = (Array.isArray(docs) ? docs.length : 0) + (Array.isArray(calcs) ? calcs.length : 0);
  return count > 1;
}

export async function sendDownloadWelcome(
  strapi: Core.Strapi,
  input: {
    email: string;
    name?: string;
    company?: string;
    documentTitle: string;
    usagePageId?: string;
    consent?: boolean;
  }
) {
  try {
    await addBrevoLists(strapi, {
      email: input.email,
      name: input.name,
      company: input.company,
      notionId: input.usagePageId,
      consent: input.consent,
      www: true,
    });

    if (!mailConfigured()) {
      strapi.log.warn('Welcome email skipped: RESEND_API_KEY and SMTP_HOST are not set.');
      return { sent: false, reason: 'smtp-missing' as const };
    }

    const notionReady = Boolean(String(process.env.NOTION_TOKEN || '').trim());
    if (notionReady) {
      try {
        if (await welcomeEmailAlreadySent(input.email)) {
          return { sent: false, reason: 'already-sent' as const };
        }
      } catch {
        if (await localWelcomeAlreadySent(strapi, input.email)) {
          return { sent: false, reason: 'already-sent' as const };
        }
      }
    } else if (await localWelcomeAlreadySent(strapi, input.email)) {
      return { sent: false, reason: 'already-sent' as const };
    }

    const mail = await getMailSettings(strapi);
    const rendered = renderDownloadWelcome(input.documentTitle);
    const result = await sendHtmlMail(strapi, {
      to: [input.email],
      replyTo: REPLY_TO,
      subject: rendered.subject,
      html: rendered.html,
      text: rendered.text,
      fromName: mail.fromName || 'UAB Helstomm Group',
      fromEmail: fromEmail(mail.fromEmail),
    });
    if (result.sent) {
      await markWelcomeEmailSent(input.usagePageId);
    }
    return result;
  } catch (error) {
    strapi.log.error(`Welcome email failed: ${String(error).slice(0, 300)}`);
    return { sent: false, reason: 'error' as const };
  }
}
