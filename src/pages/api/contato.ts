/**
 * POST /api/contato — recebe o formulário de contato.
 *
 * Executa no servidor (não é pré-renderizado). Fluxo:
 *   1. Limites de tamanho e verificação de origem
 *   2. Antispam: honeypot, tempo mínimo de preenchimento e limite por IP
 *   3. Revalidação e saneamento de todos os campos
 *   4. Entrega por Resend (e-mail) e/ou webhook
 *
 * Se nenhum meio de entrega estiver configurado, responde 503: o site
 * NUNCA informa sucesso sem que a mensagem tenha sido efetivamente entregue.
 *
 * Variáveis de ambiente (veja .env.example):
 *   RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL, CONTACT_WEBHOOK_URL
 */
import type { APIRoute } from 'astro';
import { validateContact, escapeHtml, type ContactInput } from '../../lib/validation';
import { site } from '../../config/site';

export const prerender = false;

const MAX_BODY = 12_000; // bytes
const MIN_FILL_MS = 3_000;
const RATE_WINDOW_MS = 10 * 60_000;
const RATE_MAX = 5;
const hits = new Map<string, number[]>();

const env = (k: string) => (typeof process !== 'undefined' ? process.env[k] : undefined)?.trim() || '';

function json(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
  });
}

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // proteção de memória
  return recent.length > RATE_MAX;
}

async function sendWithResend(d: ContactInput) {
  const key = env('RESEND_API_KEY');
  const to = env('CONTACT_TO_EMAIL');
  const from = env('CONTACT_FROM_EMAIL');
  if (!key || !to || !from) return null; // não configurado
  const rows = [
    ['Nome', d.name], ['E-mail', d.email], ['Telefone', d.phone || '—'], ['Assunto', d.subject],
  ].map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#5e5b56">${k}</td><td style="padding:6px 0">${escapeHtml(v)}</td></tr>`).join('');
  const html = `<div style="font-family:Arial,sans-serif;color:#343434;max-width:600px">
    <h2 style="font-weight:normal">Nova mensagem pelo site — ${escapeHtml(site.name)}</h2>
    <table>${rows}</table>
    <p style="margin-top:16px;color:#5e5b56">Mensagem:</p>
    <p style="white-space:pre-wrap;border-left:2px solid #b69a70;padding-left:12px">${escapeHtml(d.message)}</p>
    <p style="font-size:12px;color:#8a867f;margin-top:24px">Consentimento LGPD registrado em ${new Date().toISOString()}.</p></div>`;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from, to: to.split(',').map((s) => s.trim()), reply_to: d.email,
      subject: `[Site] ${d.subject} — ${d.name}`,
      html,
      text: `Nome: ${d.name}\nE-mail: ${d.email}\nTelefone: ${d.phone || '—'}\nAssunto: ${d.subject}\n\n${d.message}`,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Resend respondeu ${res.status}`);
  return true;
}

async function sendWithWebhook(d: ContactInput) {
  const url = env('CONTACT_WEBHOOK_URL');
  if (!url) return null;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...d, source: 'site', receivedAt: new Date().toISOString() }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Webhook respondeu ${res.status}`);
  return true;
}

function htmlFallback(ok: boolean, message: string) {
  // Resposta para navegadores sem JavaScript (envio tradicional do formulário).
  return new Response(
    `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${ok ? 'Mensagem recebida' : 'Não foi possível enviar'}</title><body style="font-family:system-ui;max-width:40rem;margin:4rem auto;padding:0 1rem;color:#343434"><h1 style="font-weight:400">${ok ? 'Mensagem recebida.' : 'Não foi possível enviar a mensagem.'}</h1><p>${escapeHtml(message)}</p><p><a href="/contato">Voltar à página de contato</a></p></body></html>`,
    { status: ok ? 200 : 400, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } },
  );
}

export const POST: APIRoute = async ({ request, clientAddress, url }) => {
  const isJson = (request.headers.get('content-type') || '').includes('application/json');
  const fail = (status: number, message: string, extra: Record<string, unknown> = {}) =>
    isJson ? json(status, { ok: false, message, ...extra }) : htmlFallback(false, message);

  // 1. Origem e tamanho
  const origin = request.headers.get('origin');
  if (origin && new URL(origin).host !== url.host) return fail(403, 'Origem não autorizada.');
  const length = Number(request.headers.get('content-length') || 0);
  if (length > MAX_BODY) return fail(413, 'Mensagem muito longa.');

  let raw: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY) return fail(413, 'Mensagem muito longa.');
    raw = isJson ? JSON.parse(text) : Object.fromEntries(new URLSearchParams(text));
    if (!raw || typeof raw !== 'object') throw new Error();
  } catch {
    return fail(400, 'Requisição inválida.');
  }

  // 2. Antispam
  let ip = 'desconhecido';
  try { ip = clientAddress; } catch { /* sem IP disponível */ }
  if (rateLimited(ip)) return fail(429, 'Muitas tentativas em pouco tempo. Aguarde alguns minutos e tente novamente.');
  if (String(raw.website ?? '').length > 0) return fail(400, 'Não foi possível processar o envio.');
  const startedAt = Number(raw._t);
  if (startedAt && Date.now() - startedAt < MIN_FILL_MS) return fail(400, 'O envio foi muito rápido. Revise os dados e tente novamente.');

  // 3. Validação no servidor
  const { data, errors } = validateContact(raw);
  if (Object.keys(errors).length) return fail(422, 'Revise os campos indicados.', { errors });

  // 4. Entrega
  try {
    const results = await Promise.all([sendWithResend(data), sendWithWebhook(data)]);
    if (results.every((r) => r === null)) {
      console.error('[contato] Nenhum meio de entrega configurado (RESEND_API_KEY/CONTACT_* ou CONTACT_WEBHOOK_URL).');
      return fail(503, 'O envio por formulário ainda não está disponível.');
    }
  } catch (err) {
    console.error('[contato] Falha na entrega:', (err as Error).message);
    return fail(502, 'Ocorreu uma falha temporária no envio.');
  }

  return isJson ? json(200, { ok: true }) : htmlFallback(true, 'Obrigado pelo contato. Nossa equipe retornará pelos dados informados.');
};

export const ALL: APIRoute = () => json(405, { ok: false, message: 'Método não permitido.' });
