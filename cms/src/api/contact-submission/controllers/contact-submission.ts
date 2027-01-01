import { factories } from '@strapi/strapi';
import {
  attributionFromBody,
  getClientMeta,
  getMailSettings,
  notifyEmailsFor,
  sendFormNotification,
  uploadFormFile,
} from '../../../utils/form-intake';
import { asBool, isValidEmail, normalizeEmail, rejectIfGuarded } from '../../../utils/form-guard';
import { syncWebsiteEventOrQueue } from '../../../utils/notion-queue';
import { withProjectCopy } from '../../../utils/mail-templates';

export default factories.createCoreController(
  'api::contact-submission.contact-submission',
  ({ strapi }) => ({
    async submit(ctx) {
      if (await rejectIfGuarded(ctx)) return;
      const body = (ctx.request.body || {}) as Record<string, string>;
      const name = String(body.name || '').trim();
      const email = normalizeEmail(body.email);
      const newsConsent = asBool(body.newsConsent ?? body.consent ?? body.naujienos);

      if (!name || !email) {
        return ctx.badRequest('Vardas ir el. paštas yra privalomi.');
      }
      if (!isValidEmail(email)) {
        return ctx.badRequest('El. paštas neteisingas.');
      }

      const meta = getClientMeta(ctx);
      const attribution = attributionFromBody(body);
      const pageUrl = String(body.pageUrl || '').trim().slice(0, 500);
      const mail = await getMailSettings(strapi);
      // Kontaktų forma – į projektai@helstomm.lt (ne info@)
      const recipients = withProjectCopy(notifyEmailsFor('contact', mail)).filter(
        (item) => item !== 'info@helstomm.lt'
      );
      const uploadedFile = await uploadFormFile(
        strapi,
        ctx,
        'contact',
        `Kontaktų forma: ${name}`
      );
      if ('aborted' in uploadedFile && uploadedFile.aborted) return;

      const entry = await strapi.documents('api::contact-submission.contact-submission').create({
        data: {
          name,
          email,
          targetEmail: recipients[0],
          notifyEmails: recipients.join(', '),
          ipAddress: meta.ipAddress,
          userAgent: meta.userAgent,
          deviceType: meta.deviceType,
          submittedAt: meta.submittedAt,
          ...(uploadedFile.attachmentId ? { attachment: uploadedFile.attachmentId } : {}),
        },
      });

      const notion = await syncWebsiteEventOrQueue(strapi, {
        action: 'contact',
        code: 'KONTAKTAI',
        title: 'Kontaktų užklausa',
        name,
        email,
        pageUrl,
        consent: newsConsent,
        summary: uploadedFile.attachmentName
          ? `Prisegtas failas: ${uploadedFile.attachmentName}`
          : '',
        ...attribution,
      });

      try {
        await sendFormNotification(strapi, {
          kind: 'contact',
          replyTo: email,
          recipients,
          fromName: mail.fromName,
          fromEmail: mail.fromEmail,
          meta,
          uploaded: uploadedFile.uploaded,
          attachmentName: uploadedFile.attachmentName,
          fields: [
            { label: 'Vardas', value: name },
            { label: 'El. paštas', value: email },
          ],
        });
      } catch (error) {
        strapi.log.error(`Contact form email failed: ${error}`);
      }

      ctx.body = {
        ok: true,
        kontaktoId: (notion && 'personId' in notion && notion.personId) || '',
        data: {
          id: entry.documentId || entry.id,
          targetEmail: recipients[0],
          kontaktoId: (notion && 'personId' in notion && notion.personId) || '',
        },
      };
    },
  })
);
