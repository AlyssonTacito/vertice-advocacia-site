/**
 * Dados estruturados (schema.org / JSON-LD).
 * Campos com [PLACEHOLDER] são omitidos automaticamente, para que o Google
 * nunca receba dados fictícios. Ao preencher src/config/site.ts com dados
 * reais, endereço e telefone passam a ser publicados.
 */
import { site, fullAddress } from '../config/site';
import type { Lawyer } from '../config/team';

export const isPlaceholder = (v?: string) =>
  !v || /PLACEHOLDER|\[|0000|seudominio|seuperfil/i.test(v);

export function organizationSchema(base: URL) {
  const a = site.contact.address;
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    '@id': new URL('/#organizacao', base).href,
    name: site.name,
    description: site.description,
    url: base.href,
    logo: new URL('/brand/vertice-simbolo.svg', base).href,
    image: new URL('/og-default.jpg', base).href,
    areaServed: 'BR',
    knowsLanguage: 'pt-BR',
  };
  if (!isPlaceholder(a.street)) {
    data.address = {
      '@type': 'PostalAddress',
      streetAddress: a.street,
      addressLocality: a.city,
      addressRegion: a.state,
      postalCode: a.zip,
      addressCountry: 'BR',
    };
  }
  if (!isPlaceholder(site.contact.phoneHref)) data.telephone = site.contact.phoneHref;
  data.openingHours = site.contact.openingHours;
  data.hasMap = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.contact.mapQuery)}`;
  const sameAs = [site.social.linkedin].filter(
    (u) => !/\.com\/?$/.test(u),
  );
  if (sameAs.length) data.sameAs = sameAs;
  return data;
}

export function breadcrumbSchema(base: URL, items: { name: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: new URL(it.href, base).href,
    })),
  };
}

/** Somente perfis reais (demo: false) geram dados estruturados de pessoa. */
export function lawyersSchema(base: URL, lawyers: Lawyer[]) {
  return lawyers
    .filter((l) => !l.demo)
    .map((l) => ({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: l.name,
      jobTitle: l.role,
      worksFor: { '@id': new URL('/#organizacao', base).href },
      knowsAbout: l.areas,
      identifier: l.oab,
    }));
}

export { fullAddress };
