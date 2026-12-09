/**
 * CONFIGURAÇÃO CENTRAL DO ESCRITÓRIO
 * ------------------------------------------------------------------
 * Todos os dados institucionais editáveis ficam aqui.
 * Itens marcados com [PLACEHOLDER] DEVEM ser substituídos por dados
 * reais e verificados antes da publicação.
 */

export const site = {
  /** Nome do escritório (conceitual). Altere aqui para trocar em todo o site. */
  name: 'Vértice Advocacia',
  /** Nome curto usado no logotipo tipográfico. */
  shortName: 'Vértice',
  /** Assinatura institucional. */
  tagline: 'Advocacia e Consultoria Jurídica',
  /** Assinatura reduzida (cabeçalho). */
  taglineShort: 'Advocacia e Consultoria',
  /** Descrição padrão (SEO / Open Graph). */
  description:
    'Atuação jurídica estratégica, pautada pela ética, responsabilidade e compromisso com os interesses de nossos clientes. Direito Civil, Trabalhista, Empresarial, de Família e Imobiliário.',
  locale: 'pt_BR',
  lang: 'pt-BR',

  /** Responsável técnico / registro da sociedade na OAB — [PLACEHOLDER] */
  registration: {
    /** Ex.: "Sociedade de Advogados inscrita na OAB/SP sob o nº 00.000" */
    text: '[PLACEHOLDER] Registro da sociedade na OAB/UF nº 00.000',
    cnpj: '[PLACEHOLDER] 00.000.000/0000-00',
  },

  contact: {
    /** Endereço do escritório */
    address: {
      street: 'Rua Andréa Paulinetti, 406',
      district: 'Jardim das Acácias',
      city: 'São Paulo',
      state: 'SP',
      zip: '04707-051',
    },
    /** Telefone exibido e link (com DDI). */
    phoneDisplay: '(11) 94137-6232',
    phoneHref: '+5511941376232',
    /** WhatsApp: somente dígitos com DDI 55 + DDD + número */
    whatsappNumber: '5511941376232',
    whatsappDisplay: '(11) 94137-6232',
    whatsappMessage: 'Olá! Gostaria de obter informações sobre a atuação do escritório.',
    hours: [
      { days: 'Segunda a sexta-feira', time: '09h às 18h' },
      { days: 'Sábado e domingo', time: 'Fechado' },
    ],
    /** Horário no formato schema.org (SEO local). */
    openingHours: ['Mo-Fr 09:00-18:00'],
    /**
     * Consulta usada no mapa do Google (endereço completo ou nome no Google Maps).
     */
    mapQuery: 'Rua Andréa Paulinetti, 406 - Jardim das Acácias, São Paulo - SP, 04707-051',
  },

  social: {
    linkedin: 'https://www.linkedin.com/', // [PLACEHOLDER] página oficial
  },

  /**
   * Exibe faixas de aviso "conteúdo demonstrativo" em equipe e artigos.
   * Mude para false somente após substituir todos os dados fictícios.
   */
  showDemoNotices: true,
} as const;

export const nav = [
  { label: 'Início', href: '/' },
  { label: 'O Escritório', href: '/o-escritorio' },
  { label: 'Áreas de Atuação', href: '/areas-de-atuacao', hasAreasSubmenu: true },
  { label: 'Nossa Equipe', href: '/equipe' },
  { label: 'Conteúdos', href: '/conteudos' },
  { label: 'Contato', href: '/contato' },
] as const;

export const legalDisclaimer =
  'As informações disponibilizadas neste site possuem caráter exclusivamente informativo e não substituem a análise jurídica individualizada de cada situação por profissional habilitado.';

export function whatsappUrl(message: string = site.contact.whatsappMessage) {
  return `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function fullAddress() {
  const a = site.contact.address;
  return `${a.street}, ${a.district}, ${a.city} — ${a.state}, CEP ${a.zip}`;
}
