type BrevoContact = {
  email: string;
  name?: string;
  company?: string;
  program?: string;
  notionId?: string;
  listId?: string;
};

function apiKey() {
  return String(process.env.BREVO_API_KEY || '').trim();
}

function listId(name: 'BREVO_LIST_MOKYMAI' | 'BREVO_LIST_WWW' | 'BREVO_LIST_NEWS') {
  const raw = String(process.env[name] || '').trim();
  const id = Number(raw);
  return Number.isFinite(id) && id > 0 ? id : 0;
}

export async function upsertBrevoContact(input: BrevoContact) {
  const key = apiKey();
  const list = Number(input.listId || 0);
  if (!key || !input.email || !list) return { skipped: true as const };

  const [firstName, ...rest] = String(input.name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  const res = await fetch('https://api.brevo.com/v3/contacts', {
    method: 'POST',
    headers: {
      'api-key': key,
      'content-type': 'application/json',
      accept: 'application/json',
    },
    body: JSON.stringify({
      email: input.email.toLowerCase(),
      attributes: {
        VARDAS: input.name || firstName || '',
        FIRSTNAME: firstName || '',
        LASTNAME: rest.join(' '),
        PROGRAMA: input.program || '',
        IMONE: input.company || '',
        NOTION_ID: input.notionId || '',
      },
      listIds: [list],
      updateEnabled: true,
    }),
  });

  if (!res.ok && res.status !== 204) {
    const text = await res.text();
    throw new Error(`Brevo contact ${res.status}: ${text.slice(0, 300)}`);
  }
  return { skipped: false as const };
}

export function brevoMokymaiListId() {
  return listId('BREVO_LIST_MOKYMAI');
}

export function brevoWwwListId() {
  return listId('BREVO_LIST_WWW');
}

export function brevoNewsListId() {
  return listId('BREVO_LIST_NEWS');
}
