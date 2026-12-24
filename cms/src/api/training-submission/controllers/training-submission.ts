import { factories } from '@strapi/strapi';
import {
  attributionFromBody,
  getClientMeta,
  getMailSettings,
  notifyEmailsFor,
  sendFormNotification,
} from '../../../utils/form-intake';
import { asBool, isValidEmail, normalizeEmail, rejectIfGuarded } from '../../../utils/form-guard';
import { syncWebsiteEventOrQueue } from '../../../utils/notion-queue';
import { listAcademyGroups, programCodeFromTopic } from '../../../utils/notion-crm';
import { sendTrainingConfirmation } from '../../../utils/participant-mail';

function asText(value: unknown) {
  return String(value || '').trim();
}

export default factories.createCoreController(
  'api::training-submission.training-submission',
  ({ strapi }) => ({
    async groups(ctx) {
      const program = programCodeFromTopic(asText(ctx.query.programa || ctx.query.program));
      try {
        ctx.body = { data: await listAcademyGroups(program) };
      } catch {
        ctx.body = { data: [] };
      }
    },

    async submit(ctx) {
      if (await rejectIfGuarded(ctx)) return;

      const raw = (ctx.request.body || {}) as Record<string, unknown>;
      const body = (raw.data && typeof raw.data === 'object' ? raw.data : raw) as Record<string, unknown>;
      const firstName = asText(body.firstName);
      const lastName = asText(body.lastName);
      const name = asText(body.name) || [firstName, lastName].filter(Boolean).join(' ').trim();
      const email = normalizeEmail(body.email);
      const phone = asText(body.phone);
      const company = asText(body.company);
      const participantsCount = asText(body.participantsCount);
      const topic = asText(body.topic);
      const program = programCodeFromTopic(asText(body.program) || topic);
      const position = asText(body.position);
      const groupDate = asText(body.groupDate);
      const preferredDate = asText(body.preferredDate);
      const location = asText(body.location);
      const objectAddress = asText(body.objectAddress);
      const daysCount = asText(body.daysCount);
      const question = asText(body.question).slice(0, 4000);
      const newsConsent = asBool(body.newsConsent ?? body.consent ?? body.naujienos);

      if (!name || !email || !phone) {
        return ctx.badRequest('Vardas, el. paštas ir telefonas yra privalomi.');
      }
      if (!isValidEmail(email)) {
        return ctx.badRequest('El. paštas neteisingas.');
      }

      const meta = getClientMeta(ctx);
      const attribution = attributionFromBody(body);
      const pageUrl = asText(body.pageUrl).slice(0, 500);
      const mail = await getMailSettings(strapi);
      const recipients = notifyEmailsFor('training', mail);

      const entry = await strapi.documents('api::training-submission.training-submission').create({
        data: {
          name,
          firstName,
          lastName,
          email,
          phone,
          company,
          participantsCount,
          topic,
          program,
          position,
          groupDate,
          preferredDate,
          location,
          objectAddress,
          daysCount,
          question,
          newsConsent,
          pageUrl,
          notifyEmails: recipients.join(', '),
          ipAddress: meta.ipAddress,
          userAgent: meta.userAgent,
          deviceType: meta.deviceType,
          submittedAt: meta.submittedAt,
          ...attribution,
        } as any,
      });

      const notion = await syncWebsiteEventOrQueue(strapi, {
        action: 'training',
        code: program || 'MOKYMAI',
        title: topic || program || 'Mokymų registracija',
        name,
        firstName,
        lastName,
        email,
        company,
        phone,
        role: position,
        position,
        program,
        groupDate,
        preferredDate,
        location,
        participantsCount,
        objectAddress,
        daysCount,
        question,
        projectName: topic || program,
        pageUrl,
        consent: newsConsent,
        personId: asText(body.kontaktoId || body.personId),
        summary: [
          program && `Programa: ${program}`,
          groupDate && `Grupė: ${groupDate}`,
          preferredDate && `Pageidaujama data: ${preferredDate}`,
          location && `Vieta: ${location}`,
          participantsCount && `Dalyvių skaičius: ${participantsCount}`,
          objectAddress && `Objektas: ${objectAddress}`,
          daysCount && `Dienų sk.: ${daysCount}`,
          question,
        ]
          .filter(Boolean)
          .join('. '),
        ...attribution,
      });

      try {
        await sendFormNotification(strapi, {
          kind: 'training',
          replyTo: email,
          recipients,
          fromName: mail.fromName,
          fromEmail: mail.fromEmail,
          meta,
          fields: [
            { label: 'Vardas', value: name },
            { label: 'El. paštas', value: email },
            { label: 'Telefonas', value: phone },
            { label: 'Įmonė', value: company },
            { label: 'Pareigos', value: position },
            { label: 'Programa', value: program || topic },
            { label: 'Grupė / data', value: groupDate || preferredDate },
            { label: 'Vieta', value: location },
            { label: 'Dalyvių skaičius', value: participantsCount },
            { label: 'Objektas', value: objectAddress },
            { label: 'Dienų sk.', value: daysCount },
            { label: 'Klausimas', value: question },
          ],
        });
      } catch (error) {
        strapi.log.error(`Training form email failed: ${error}`);
      }

      const trainingPageId =
        (notion && 'trainingPageId' in notion && notion.trainingPageId) || '';
      let isNew = Boolean(notion && 'trainingCreated' in notion && notion.trainingCreated);
      if (!trainingPageId) {
        const prior = await strapi.documents('api::training-submission.training-submission').findMany({
          filters: { email, program },
          limit: 5,
        } as any);
        isNew = (Array.isArray(prior) ? prior.length : 0) <= 1;
      }
      try {
        await sendTrainingConfirmation(strapi, {
          email,
          name,
          company,
          program,
          consent: newsConsent,
          isNew,
          trainingPageId,
        });
      } catch (error) {
        strapi.log.error(`Training confirmation failed: ${error}`);
      }

      const kontaktoId = (notion && 'personId' in notion && notion.personId) || '';
      ctx.body = {
        ok: true,
        kontaktoId,
        data: {
          id: entry.documentId || entry.id,
          kontaktoId,
        },
      };
    },
  })
);
