import { getClientMeta } from './form-intake';

const hits = new Map<string, number[]>();
const HOUR_MS = 60 * 60 * 1000;

function prune(ip: string, now: number, windowMs: number) {
  const list = (hits.get(ip) || []).filter((at) => now - at < windowMs);
  hits.set(ip, list);
  return list;
}

export function allowRate(ip: string, limit = 10, windowMs = HOUR_MS) {
  const now = Date.now();
  const key = ip || 'unknown';
  const list = prune(key, now, windowMs);
  if (list.length >= limit) return false;
  list.push(now);
  hits.set(key, list);
  return true;
}

export function normalizeEmail(value: unknown) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '');
}

export function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function asBool(value: unknown) {
  return value === true || value === 'true' || value === '1' || value === 'on';
}

function bodyOf(ctx: { request: any }): Record<string, unknown> {
  const raw = ctx.request?.body;
  if (!raw || typeof raw !== 'object') return {};
  const record = raw as Record<string, unknown>;
  if (record.data && typeof record.data === 'object' && !Array.isArray(record.data)) {
    return { ...record, ...(record.data as Record<string, unknown>) };
  }
  return record;
}

export function honeypotFilled(body: Record<string, unknown>) {
  const bait = String(body.website || body.hp_website || body.fax || body.url || '').trim();
  return bait.length > 0;
}

export async function rejectIfGuarded(ctx: {
  request: any;
  badRequest: (msg: string) => unknown;
  tooManyRequests?: (msg: string) => unknown;
  body?: unknown;
}) {
  const body = bodyOf(ctx);
  if (honeypotFilled(body)) {
    ctx.body = { ok: true };
    return true;
  }

  const meta = getClientMeta(ctx);
  if (!allowRate(meta.ipAddress, 10, HOUR_MS)) {
    if (typeof ctx.tooManyRequests === 'function') {
      ctx.tooManyRequests('Per daug užklausų. Bandykite vėliau.');
    } else {
      ctx.badRequest('Per daug užklausų. Bandykite vėliau.');
    }
    return true;
  }
  return false;
}
