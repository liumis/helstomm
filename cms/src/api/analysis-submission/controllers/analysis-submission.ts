import { factories } from '@strapi/strapi';
import {
  attributionFromBody,
  getClientMeta,
  getMailSettings,
  notifyEmailsFor,
  sendFormNotification,
  uploadFormFiles,
} from '../../../utils/form-intake';
import { asBool, isValidEmail, normalizeEmail, rejectIfGuarded } from '../../../utils/form-guard';
import { syncWebsiteEventOrQueue } from '../../../utils/notion-queue';
import { withProjectCopy } from '../../../utils/mail-templates';

export default factories.createCoreController(
  'api::analysis-submission.analysis-submission',
  ({ strapi }) => ({
    async submit(ctx) {
      if (await rejectIfGuarded(ctx)) return;
      const body = (ctx.request.body || {}) as Record<string, string>;
      const name = String(body.name || '').trim();
      const email = normalizeEmail(body.email);
      const phone = String(body.phone || '').trim();
      const company = String(body.company || '').trim();
      const details = String(body.details || '').trim();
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
      const recipients = withProjectCopy(notifyEmailsFor('analysis', mail));
      const uploadedFiles = await uploadFormFiles(
        strapi,
        ctx,
        'analysis',
        `Analizės forma: ${name}`
      );
      if ('aborted' in uploadedFiles && uploadedFiles.aborted) return;

      const entry = await strapi.documents('api::analysis-submission.analysis-submission').create({
        data: {
          name,
          email,
          phone,
          company,
          details,
          notifyEmails: recipients.join(', '),
          ipAddress: meta.ipAddress,
          userAgent: meta.userAgent,
          deviceType: meta.deviceType,
          submittedAt: meta.submittedAt,
          ...(uploadedFiles.attachmentIds.length > 0 ? { attachment: uploadedFiles.attachmentIds } : {}),
        },
      });

      const notion = await syncWebsiteEventOrQueue(strapi, {
        action: 'analysis',
        code: 'ANALIZE',
        title: 'Projekto analizė',
        name,
        email,
        company,
        phone,
        projectName: company,
        pageUrl,
        consent: newsConsent,
        summary: [
          details,
          uploadedFiles.attachmentNames.length > 0
            ? `Prisegti failai: ${uploadedFiles.attachmentNames.join(', ')}`
            : '',
        ]
          .filter(Boolean)
          .join('\n'),
        ...attribution,
      });

      try {
        await sendFormNotification(strapi, {
          kind: 'analysis',
          replyTo: email,
          recipients,
          fromName: mail.fromName,
          fromEmail: mail.fromEmail,
          meta,
          uploaded: uploadedFiles.uploaded,
          attachmentName: uploadedFiles.attachmentNames.join(', '),
          fields: [
            { label: 'Vardas', value: name },
            { label: 'El. paštas', value: email },
            { label: 'Telefonas', value: phone },
            { label: 'Įmonė / projektas', value: company },
            { label: 'Aprašymas', value: details },
          ],
        });
      } catch (error) {
        strapi.log.error(`Analysis form email failed: ${error}`);
      }

      ctx.body = {
        ok: true,
        kontaktoId: (notion && 'personId' in notion && notion.personId) || '',
        data: {
          id: entry.documentId || entry.id,
          kontaktoId: (notion && 'personId' in notion && notion.personId) || '',
        },
      };
    },
  })
);
