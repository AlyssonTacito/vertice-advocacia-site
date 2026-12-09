/**
 * ÁREAS DE ATUAÇÃO
 * ------------------------------------------------------------------
 * Os textos abaixo são institucionais e genéricos. Antes da publicação,
 * confirme com o escritório os temas efetivamente atendidos e remova
 * o que não fizer parte da atuação real.
 */
import type { ImageMetadata } from 'astro';
import civil from '../assets/images/area-civil.jpg';
import trabalhista from '../assets/images/area-trabalhista.jpg';
import empresarial from '../assets/images/area-empresarial.jpg';
import familia from '../assets/images/area-familia.jpg';
import imobiliario from '../assets/images/area-imobiliario.jpg';

export type IconName =
  | 'document' | 'briefcase' | 'building' | 'family' | 'key'
  | 'compass' | 'person' | 'shield' | 'diamond';

export interface Area {
  slug: string;
  number: string;
  title: string;
  icon: IconName;
  image: ImageMetadata;
  imageAlt: string;
  summary: string;
  intro: string;
  topics: string[];
  services: { title: string; text: string }[];
  audience: string;
}

export const areas: Area[] = [
  {
    slug: 'direito-civil',
    number: '01',
    title: 'Direito Civil',
    icon: 'document',
    image: civil,
    imageAlt: 'Mãos assinando um documento sobre uma mesa de trabalho',
    summary:
      'Atuação em questões relacionadas às relações civis, contratos, responsabilidade civil, obrigações e direitos patrimoniais.',
    intro:
      'O Direito Civil disciplina as relações cotidianas entre pessoas e entre pessoas e empresas: contratos, obrigações, responsabilidade por danos e direitos sobre bens. Nossa atuação busca compreender cada relação em seu contexto, oferecendo orientação clara tanto na prevenção quanto na condução de eventuais conflitos.',
    topics: [
      'Elaboração e revisão de contratos civis',
      'Obrigações e inadimplemento contratual',
      'Responsabilidade civil e reparação de danos',
      'Direitos patrimoniais e relações de propriedade',
      'Notificações extrajudiciais',
      'Acompanhamento de demandas cíveis',
    ],
    services: [
      { title: 'Consultoria preventiva', text: 'Análise de documentos e situações antes da tomada de decisão, para reduzir riscos e esclarecer direitos e deveres.' },
      { title: 'Atuação extrajudicial', text: 'Condução de tratativas, notificações e tentativas de composição, quando adequadas ao caso.' },
      { title: 'Atuação contenciosa', text: 'Representação em processos judiciais cíveis, com acompanhamento e comunicação transparente sobre cada etapa.' },
    ],
    audience: 'Pessoas físicas e empresas.',
  },
  {
    slug: 'direito-trabalhista',
    number: '02',
    title: 'Direito Trabalhista',
    icon: 'briefcase',
    image: trabalhista,
    imageAlt: 'Ambiente de escritório contemporâneo com mesa de trabalho e vista para a cidade',
    summary:
      'Orientação jurídica em questões relacionadas às relações de trabalho, contratos trabalhistas e direitos e obrigações de empregados e empregadores.',
    intro:
      'As relações de trabalho envolvem direitos e deveres recíprocos que exigem atenção técnica e equilíbrio. Prestamos orientação a empregados e empregadores, com foco na compreensão das normas aplicáveis e na condução responsável de cada situação.',
    topics: [
      'Contratos de trabalho e suas alterações',
      'Verbas rescisórias e encerramento do vínculo',
      'Jornada, horas extras e intervalos',
      'Orientação preventiva a empregadores',
      'Acordos e negociações trabalhistas',
      'Acompanhamento de reclamações trabalhistas',
    ],
    services: [
      { title: 'Orientação a empregados', text: 'Esclarecimento sobre direitos e deveres decorrentes do contrato de trabalho e análise de documentos.' },
      { title: 'Assessoria a empregadores', text: 'Apoio na elaboração de contratos, políticas internas e procedimentos alinhados à legislação trabalhista.' },
      { title: 'Atuação contenciosa', text: 'Representação em demandas na Justiça do Trabalho, com acompanhamento de todas as fases do processo.' },
    ],
    audience: 'Empregados, empregadores e empresas.',
  },
  {
    slug: 'direito-empresarial',
    number: '03',
    title: 'Direito Empresarial',
    icon: 'building',
    image: empresarial,
    imageAlt: 'Edifícios corporativos de vidro vistos de baixo para cima',
    summary:
      'Assessoria jurídica voltada às atividades empresariais, contratos comerciais, organização societária e prevenção de riscos jurídicos.',
    intro:
      'A atividade empresarial demanda decisões seguras e bem fundamentadas. Atuamos ao lado de empresas e empreendedores na estruturação de negócios, na formalização de relações comerciais e na identificação antecipada de riscos jurídicos.',
    topics: [
      'Contratos comerciais e de prestação de serviços',
      'Constituição e alteração de sociedades',
      'Acordos de sócios',
      'Prevenção e gestão de riscos jurídicos',
      'Negociações empresariais',
      'Acompanhamento de demandas empresariais',
    ],
    services: [
      { title: 'Assessoria contínua', text: 'Acompanhamento jurídico recorrente das atividades da empresa, conforme o escopo ajustado.' },
      { title: 'Estruturação societária', text: 'Orientação na constituição, organização e alteração de sociedades e de seus instrumentos.' },
      { title: 'Contratos empresariais', text: 'Elaboração, revisão e negociação de contratos com clientes, fornecedores e parceiros.' },
    ],
    audience: 'Empresas, sócios e empreendedores.',
  },
  {
    slug: 'direito-de-familia',
    number: '04',
    title: 'Direito de Família',
    icon: 'family',
    image: familia,
    imageAlt: 'Silhuetas de uma família reunida à beira-mar ao entardecer',
    summary:
      'Orientação jurídica em questões familiares, incluindo divórcio, guarda, pensão alimentícia, inventário e planejamento familiar.',
    intro:
      'Questões familiares exigem sensibilidade, discrição e técnica. Conduzimos cada situação com respeito às particularidades de cada família, buscando, sempre que possível, soluções consensuais e orientação clara sobre os caminhos jurídicos disponíveis.',
    topics: [
      'Divórcio consensual e litigioso',
      'Guarda e regime de convivência',
      'Pensão alimentícia',
      'União estável',
      'Inventário e partilha de bens',
      'Planejamento familiar e patrimonial',
    ],
    services: [
      { title: 'Orientação e mediação', text: 'Esclarecimento de direitos e apoio na construção de acordos, quando houver possibilidade de consenso.' },
      { title: 'Procedimentos extrajudiciais', text: 'Condução de divórcios e inventários em cartório, nas hipóteses admitidas pela legislação.' },
      { title: 'Atuação judicial', text: 'Representação em ações de família, com atenção à confidencialidade e ao interesse das pessoas envolvidas.' },
    ],
    audience: 'Pessoas físicas e famílias.',
  },
  {
    slug: 'direito-imobiliario',
    number: '05',
    title: 'Direito Imobiliário',
    icon: 'key',
    image: imobiliario,
    imageAlt: 'Residência contemporânea com fachada de vidro iluminada ao anoitecer',
    summary:
      'Atuação em questões relacionadas a contratos imobiliários, compra e venda, locação, regularização de imóveis e relações patrimoniais.',
    intro:
      'Negócios imobiliários envolvem patrimônio relevante e exigem cuidados documentais específicos. Atuamos na análise de documentos, na elaboração de contratos e na orientação sobre a regularização de imóveis, com atenção à segurança jurídica de cada operação.',
    topics: [
      'Compra e venda de imóveis',
      'Análise documental e diligências',
      'Contratos de locação',
      'Regularização de imóveis',
      'Relações condominiais',
      'Demandas possessórias e de propriedade',
    ],
    services: [
      { title: 'Análise de operações', text: 'Verificação de documentos do imóvel e das partes envolvidas antes da formalização do negócio.' },
      { title: 'Contratos imobiliários', text: 'Elaboração e revisão de contratos de compra e venda, promessa, locação e instrumentos correlatos.' },
      { title: 'Regularização e litígios', text: 'Orientação em procedimentos de regularização e representação em demandas relacionadas a imóveis.' },
    ],
    audience: 'Pessoas físicas, investidores e empresas.',
  },
];

export const getArea = (slug: string) => areas.find((a) => a.slug === slug);
