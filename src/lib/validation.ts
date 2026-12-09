/**
 * Validação do formulário de contato — compartilhada entre cliente e servidor.
 * O servidor SEMPRE revalida: a validação no navegador é apenas conveniência.
 */
// Mantenha em sincronia com os títulos de src/config/areas.ts
// (lista literal para não incluir imagens no JavaScript do navegador).
export const SUBJECTS = [
  'Direito Civil',
  'Direito Trabalhista',
  'Direito Empresarial',
  'Direito de Família',
  'Direito Imobiliário',
  'Informações gerais sobre o escritório',
];

export const LIMITS = { name: 120, email: 160, phone: 20, message: 1500 } as const;

export interface ContactInput {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  consent: boolean;
}

export type FieldErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;

/** Remove caracteres de controle e espaços excessivos. */
export const clean = (v: unknown, max: number) =>
  String(v ?? '')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, max);

export function validateContact(raw: Record<string, unknown>): { data: ContactInput; errors: FieldErrors } {
  const data: ContactInput = {
    name: clean(raw.name, LIMITS.name).replace(/\s+/g, ' '),
    email: clean(raw.email, LIMITS.email).toLowerCase(),
    phone: clean(raw.phone, LIMITS.phone),
    subject: clean(raw.subject, 80),
    message: clean(raw.message, LIMITS.message + 1),
    consent: raw.consent === true || raw.consent === 'on' || raw.consent === 'true',
  };
  const errors: FieldErrors = {};

  if (data.name.length < 3) errors.name = 'Informe seu nome completo.';
  else if (/[<>{}]|https?:\/\//i.test(data.name)) errors.name = 'O nome contém caracteres não permitidos.';

  if (!data.email) errors.email = 'Informe seu e-mail.';
  else if (!EMAIL_RE.test(data.email)) errors.email = 'Informe um e-mail válido, por exemplo: nome@dominio.com.br.';

  if (data.phone) {
    const digits = data.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) errors.phone = 'Informe um telefone com DDD, por exemplo: (11) 90000-0000.';
  }

  if (!SUBJECTS.includes(data.subject)) errors.subject = 'Selecione um assunto.';

  if (data.message.length < 20) errors.message = 'Escreva uma mensagem com pelo menos 20 caracteres.';
  else if (data.message.length > LIMITS.message) errors.message = `A mensagem deve ter no máximo ${LIMITS.message} caracteres.`;
  else if ((data.message.match(/https?:\/\//gi) || []).length > 2) errors.message = 'A mensagem contém links demais.';

  if (!data.consent) errors.consent = 'É necessário concordar com o tratamento dos dados para enviar a mensagem.';

  return { data, errors };
}

export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
