/**
 * EQUIPE
 * ------------------------------------------------------------------
 * ATENÇÃO: os perfis abaixo são FICTÍCIOS, criados apenas para demonstração.
 * Nomes e apresentações são inventados, as fotos são de banco de imagens
 * (Unsplash, retratos de modelos sem relação com advocacia) e o número
 * da OAB é propositalmente 000.000. Substitua por dados reais e
 * verificáveis e mude `demo` para false antes de publicar.
 *
 * Para adicionar a fotografia, coloque o arquivo em src/assets/team/
 * e importe-o aqui, atribuindo ao campo `photo`.
 */
import type { ImageMetadata } from 'astro';

export interface Lawyer {
  id: string;
  name: string;
  role: string;
  /** Ex.: "OAB/SP 000.000" */
  oab: string;
  education: string[];
  areas: string[];
  bio: string;
  photo?: ImageMetadata;
  photoAlt?: string;
  /** true enquanto o perfil não tiver dados reais. */
  demo: boolean;
}

import ricardo from '../assets/team/ricardo.jpg';
import henrique from '../assets/team/henrique.jpg';
import beatriz from '../assets/team/beatriz.jpg';

export const team: Lawyer[] = [
  {
    id: 'ricardo-almeida-torres',
    name: 'Ricardo Almeida Torres',
    role: 'Sócio',
    oab: 'OAB/SP 000.000 (demonstrativo)',
    education: ['Graduação em Direito', 'Especialização em Direito Civil'],
    areas: ['Direito Civil', 'Direito Imobiliário'],
    bio: 'Atua em questões contratuais, obrigacionais e patrimoniais, com foco na orientação preventiva e na condução técnica de demandas cíveis e imobiliárias.',
    photo: ricardo,
    photoAlt: 'Retrato de Ricardo Almeida Torres, de óculos e blazer escuro',
    demo: true,
  },
  {
    id: 'henrique-valente-duarte',
    name: 'Henrique Valente Duarte',
    role: 'Sócio',
    oab: 'OAB/SP 000.000 (demonstrativo)',
    education: ['Graduação em Direito', 'Especialização em Direito do Trabalho'],
    areas: ['Direito Trabalhista', 'Direito Empresarial'],
    bio: 'Assessora empresas e profissionais em relações de trabalho, rotinas trabalhistas e prevenção de riscos, além de acompanhar demandas na Justiça do Trabalho.',
    photo: henrique,
    photoAlt: 'Retrato de Henrique Valente Duarte, de terno escuro e gravata',
    demo: true,
  },
  {
    id: 'beatriz-moreira-lins',
    name: 'Beatriz Moreira Lins',
    role: 'Advogada associada',
    oab: 'OAB/SP 000.000 (demonstrativo)',
    education: ['Graduação em Direito', 'Especialização em Direito de Família e Sucessões'],
    areas: ['Direito de Família'],
    bio: 'Atua em divórcios, guarda, pensão alimentícia, inventários e planejamento sucessório, com atendimento cuidadoso e prioridade às soluções consensuais.',
    photo: beatriz,
    photoAlt: 'Retrato de Beatriz Moreira Lins, de blazer cinza',
    demo: true,
  },
];
