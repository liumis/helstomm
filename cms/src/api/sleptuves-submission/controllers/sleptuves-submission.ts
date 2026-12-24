import { factories } from '@strapi/strapi';
import {
  attributionFromBody,
  getClientMeta,
  getMailSettings,
  sendFormNotification,
  sendHtmlMail,
} from '../../../utils/form-intake';
import { isValidEmail, normalizeEmail, rejectIfGuarded } from '../../../utils/form-guard';
import { syncWebsiteEventOrQueue } from '../../../utils/notion-queue';

function asText(value: unknown) {
  return String(value || '').trim();
}

export default factories.createCoreController(
  'api::sleptuves-submission.sleptuves-submission',
  ({ strapi }) => ({
    async submit(ctx) {
      if (await rejectIfGuarded(ctx)) return;

      const raw = (ctx.request.body || {}) as Record<string, unknown>;
      const body = (raw.data && typeof raw.data === 'object' ? raw.data : raw) as Record<
        string,
        unknown
      >;
      const name = asText(body.vardas || body.name);
      const email = normalizeEmail(body.elPastas || body.email);
      const company = asText(body.organizacija || body.company);
      const topic = asText(body.tema || body.topic);
      const details = asText(body.objektas || body.details).slice(0, 4000);
      const selector = asText(body.parinkiklis || body.selector).slice(0, 1000);

      if (!name || !email) {
        return ctx.badRequest('Vardas ir el. paštas yra privalomi.');
      }
      if (!isValidEmail(email)) {
        return ctx.badRequest('El. paštas neteisingas.');
      }

      const meta = getClientMeta(ctx);
      const attribution = attributionFromBody(body);
      const pageUrl = asText(body.pageUrl).slice(0, 500);
      const mail = await getMailSettings(strapi);
      const recipients = ['projektai@helstomm.lt'];

      const entry = await strapi.documents('api::sleptuves-submission.sleptuves-submission').create({
        data: {
          name,
          email,
          company,
          topic,
          details,
          selector,
          notifyEmails: recipients.join(', '),
          ipAddress: meta.ipAddress,
          userAgent: meta.userAgent,
          deviceType: meta.deviceType,
          submittedAt: meta.submittedAt,
        },
      });

      const notion = await syncWebsiteEventOrQueue(strapi, {
        action: 'shelter',
        code: 'SLEPTUVES',
        title: 'Slėptuvių užklausa',
        name,
        email,
        company,
        pageUrl,
        summary: [
          topic ? `Domina: ${topic}` : '',
          details ? `Objektas: ${details}` : '',
          selector ? `Parinkiklis: ${selector}` : '',
        ]
          .filter(Boolean)
          .join('\n'),
        ...attribution,
      });

      try {
        await sendFormNotification(strapi, {
          kind: 'shelter',
          replyTo: email,
          recipients,
          fromName: mail.fromName,
          fromEmail: mail.fromEmail,
          meta,
          fields: [
            { label: 'Vardas', value: name },
            { label: 'El. paštas', value: email },
            { label: 'Organizacija', value: company },
            { label: 'Domina', value: topic },
            { label: 'Objektas', value: details },
            { label: 'Parinkiklis', value: selector },
          ],
        });
      } catch (error) {
        strapi.log.error(`Shelter form email failed: ${error}`);
      }

      try {
        await sendHtmlMail(strapi, {
          to: [email],
          replyTo: 'projektai@helstomm.lt',
          subject: 'Gavome jūsų užklausą – Safe Shelter by Helstomm',
          fromName: mail.fromName,
          fromEmail: mail.fromEmail,
          text: [
            `Sveiki, ${name},`,
            '',
            'Gavome jūsų užklausą dėl priedangos, KAS ar slėptuvės. Susisieksime el. paštu.',
            '',
            'Mindaugas Dagys',
            '+370 686 15499',
            'projektai@helstomm.lt',
            'https://helstomm.lt/sleptuves/',
          ].join('\n'),
          html: `<!DOCTYPE html><html lang="lt"><body style="margin:0;padding:0;background:#F6F7F9;font-family:Poppins,Arial,sans-serif;color:#262B33;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#F6F7F9;padding:28px 12px;"><tr><td align="center"><table role="presentation" width="640" cellspacing="0" cellpadding="0" style="max-width:640px;width:100%;background:#ffffff;border:1px solid #E4E7EC;border-radius:16px;overflow:hidden;"><tr><td style="background:#0F1A2E;padding:22px 28px;"><div style="font-size:12px;letter-spacing:.14em;font-weight:700;color:#B7CC34;text-transform:uppercase;">Safe Shelter by Helstomm</div><h1 style="margin:8px 0 0;font-size:22px;line-height:1.3;color:#ffffff;">Gavome jūsų užklausą</h1></td></tr><tr><td style="padding:22px 28px;color:#3B475C;font-size:15px;line-height:1.6;"><p style="margin:0 0 12px;">Sveiki, ${name.replace(/[<>&]/g, '')},</p><p style="margin:0 0 12px;">Gavome jūsų užklausą dėl priedangos, KAS ar slėptuvės. Susisieksime el. paštu.</p><p style="margin:0;">Mindaugas Dagys<br>+370 686 15499<br><a href="mailto:projektai@helstomm.lt" style="color:#5F6F0E;">projektai@helstomm.lt</a></p></td></tr></table></td></tr></table></body></html>`,
        });
      } catch (error) {
        strapi.log.error(`Shelter auto-reply failed: ${error}`);
      }

      ctx.body = {
        ok: true,
        data: {
          id: entry.documentId || entry.id,
          kontaktoId: (notion && 'personId' in notion && notion.personId) || '',
        },
      };
    },
  })
);
