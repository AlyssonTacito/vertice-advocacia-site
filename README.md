# Vértice Advocacia — Site Institucional

Site institucional premium para escritório de advocacia brasileiro.
Direção de arte: *Luxury Law Firm — Contemporary Editorial Design*.

> **Status:** endereço, telefone/WhatsApp e horário são reais. A **equipe é fictícia** (nomes
> inventados, fotos de banco de imagens, OAB 000.000) e os artigos são **demonstrativos**.
> Substitua antes de publicar (veja o checklist ao final).

---

## 1. Tecnologias

| Tecnologia | Por quê |
|---|---|
| **Astro 7** | Gera HTML estático por página (SEO e Core Web Vitals excelentes), envia quase zero JavaScript, tem coleções de conteúdo em Markdown para o blog e otimização de imagens nativa (AVIF/WebP, `srcset`). |
| **@astrojs/node** | Executa apenas a rota `/api/contato` no servidor (validação, antispam e envio). Todo o resto é estático. |
| **CSS próprio com design tokens** | Identidade exclusiva, sem framework de UI e sem dependências desnecessárias. |
| **@fontsource** (Cormorant Garamond + Manrope) | Fontes hospedadas no próprio site: mais rápido e sem enviar dados ao Google (LGPD). |
| **TypeScript + JS nativo** | Menu, animações (IntersectionObserver), busca e formulário sem bibliotecas. |
| **View Transitions nativas** | Transições suaves entre páginas, sem JavaScript. |

Referências de UI: padrão *Editorial service list* (21st.dev), adaptado em Astro para a seção de
diferenciais; diretrizes de acessibilidade/UX da skill *ui-ux-pro-max*.

## 2. Instalação e execução

Requisitos: **Node.js 22.23 ou superior** (testado no Node 26).

```bash
npm install
npm run dev       # desenvolvimento em http://localhost:4321
npm run build     # gera dist/ (estático + servidor)
npm start         # executa a versão de produção (node dist/server/entry.mjs)
```

## 3. Estrutura do projeto

```
├─ public/                     Arquivos servidos como estão
│  ├─ brand/                   Logotipos SVG (escuro, claro, mono) e símbolo
│  ├─ favicon.svg, *.png       Favicon e ícones de app
│  └─ og-default.jpg           Imagem padrão de compartilhamento
├─ src/
│  ├─ config/                  ★ DADOS EDITÁVEIS
│  │  ├─ site.ts               Nome, contatos, endereço, redes, horários
│  │  ├─ areas.ts              Áreas de atuação (textos, temas, serviços, imagens)
│  │  └─ team.ts               Advogados (nome, OAB, formação, foto)
│  ├─ content/artigos/         Artigos do blog em Markdown
│  ├─ content.config.ts        Esquema (campos obrigatórios) dos artigos
│  ├─ assets/images/           Fotografias (otimizadas automaticamente no build)
│  ├─ components/              Componentes reutilizáveis (Header, Footer, Logo, cards…)
│  ├─ layouts/BaseLayout.astro SEO, Open Graph, JSON-LD, fontes, estrutura
│  ├─ lib/                     Validação do formulário, schema.org, formatação
│  ├─ pages/                   Rotas (cada arquivo = uma URL)
│  │  ├─ api/contato.ts        Endpoint do formulário (servidor)
│  │  ├─ sitemap.xml.ts        Sitemap gerado automaticamente
│  │  └─ robots.txt.ts
│  ├─ scripts/main.ts          Interações globais
│  └─ styles/global.css        Design system (tokens, componentes, animações)
├─ .env.example                Variáveis de ambiente
└─ astro.config.mjs
```

### Páginas

| URL | Conteúdo |
|---|---|
| `/` | Home: hero, sobre, áreas, diferenciais, equipe, conteúdos, CTA, localização |
| `/o-escritorio` | Apresentação, missão, visão, valores, princípios, equipe |
| `/areas-de-atuacao` | Visão geral das 5 áreas |
| `/areas-de-atuacao/<area>` | Página individual de cada área |
| `/equipe` | Perfis completos dos advogados |
| `/conteudos` | Blog com busca e filtro por categoria |
| `/conteudos/<artigo>` | Leitura, compartilhamento e navegação entre artigos |
| `/contato` | Contatos, formulário, WhatsApp e mapa |
| `/politica-de-privacidade` | Política (modelo para revisão jurídica) |

## 4. Variáveis de ambiente

Copie `.env.example` para `.env` (local) ou configure no painel da hospedagem:

| Variável | Uso |
|---|---|
| `SITE_URL` | Domínio final (canonical, Open Graph, sitemap). **Obrigatória no build de produção.** |
| `RESEND_API_KEY` | Chave da [Resend](https://resend.com) para envio de e-mail |
| `CONTACT_TO_EMAIL` | E-mail(s) que recebem as mensagens (separe por vírgula) |
| `CONTACT_FROM_EMAIL` | Remetente, com domínio verificado na Resend |
| `CONTACT_WEBHOOK_URL` | Alternativa: URL que recebe o JSON do formulário (Make, Zapier, n8n, CRM) |

**Formulário de contato:** configure pelo menos uma opção (Resend **ou** webhook; as duas podem
coexistir). Sem configuração, a API responde `503` e o site exibe uma mensagem de erro com o
WhatsApp/e-mail como alternativa — **o site nunca exibe "mensagem enviada" sem entrega real.**
As chaves ficam apenas no servidor; nunca são expostas ao navegador.

Proteções implementadas: validação no cliente **e** no servidor, saneamento de entradas e escape
de HTML no e-mail, campo-armadilha (honeypot), tempo mínimo de preenchimento, limite de 5 envios
por IP a cada 10 minutos, verificação de origem, limite de tamanho, nenhum armazenamento em banco.

> Ao receber dados por webhook, trate o conteúdo como texto não confiável (escape antes de exibir em HTML).

## 5. Como atualizar os dados do escritório

Tudo em **`src/config/site.ts`**:

- `name`, `shortName`, `tagline` — nome e assinatura (trocam logotipo, títulos e SEO de uma vez)
- `contact.address`, `phoneDisplay`/`phoneHref`, `whatsappNumber` (só dígitos com 55 + DDD), `hours`, `openingHours` (formato schema.org)
- `contact.mapQuery` — endereço usado no Google Maps
- `social.linkedin` (o site não exibe e-mail nem Instagram, por decisão do escritório)
- `registration` — registro da sociedade na OAB e CNPJ
- `showDemoNotices: false` — remove os avisos de "conteúdo demonstrativo" quando tudo for real

Os dados estruturados (JSON-LD) **omitem automaticamente** qualquer campo que ainda seja placeholder.

### Equipe — `src/config/team.ts`
Preencha nome, `oab` (ex.: `OAB/SP 123.456`), formação, áreas e apresentação, e mude `demo: false`.
Perfis com `demo: false` passam a gerar dados estruturados `Person`.
Foto: coloque o arquivo em `src/assets/team/` e importe:
```ts
import fotoAna from '../assets/team/ana.jpg';
// …
photo: fotoAna, photoAlt: 'Retrato de Ana …',
```

### Áreas — `src/config/areas.ts`
Edite títulos, resumos, temas e serviços. Confirme com o escritório os temas efetivamente atendidos.
Se renomear uma área, atualize também a lista `SUBJECTS` em `src/lib/validation.ts`.

### Artigos — `src/content/artigos/*.md`
Crie um arquivo `.md` (o nome vira a URL) com o cabeçalho:
```yaml
---
title: Título do artigo
excerpt: Resumo de até 240 caracteres.
category: Direito Civil   # uma das 5 áreas
date: 2027-01-15
author: Nome do(a) autor(a)
cover: ../../assets/images/minha-capa.jpg
coverAlt: Descrição da imagem
tags: [tema 1, tema 2]
demo: false
---
Texto em Markdown…
```
Os 3 artigos atuais são **demonstrativos** (`demo: true`) e devem ser revisados ou removidos.
Use `draft: true` para ocultar um artigo. O sitemap é atualizado automaticamente.

## 6. Como substituir imagens e marca

- Fotos: substitua os arquivos em `src/assets/images/` mantendo o mesmo nome (ou altere o import).
  Use JPG de até ~2400 px de largura; o build gera AVIF/WebP em vários tamanhos.
- Logotipo: o símbolo está em `src/components/Logo.astro` (SVG inline) e em `public/brand/`.
  Para um logotipo oficial, substitua o SVG do componente e os arquivos de `public/brand/`.
- Favicon: `public/favicon.svg` + PNGs (`favicon-32.png`, `apple-touch-icon.png`, `icon-192/512.png`).
- Imagem de compartilhamento: `public/og-default.jpg` (1200×630). Cada página já gera a sua a partir da imagem do topo.

**Créditos e licença das fotos:** fotografias do [Unsplash](https://unsplash.com), sob a
[Licença Unsplash](https://unsplash.com/license) (uso comercial gratuito, sem atribuição obrigatória).
Recomenda-se substituí-las por fotografias próprias do escritório. Arquivos de origem: veja
`src/assets/images/CREDITOS.md`.

## 7. Deploy

### Opção A — Vercel (recomendado)
O projeto detecta a Vercel automaticamente (variável `VERCEL`) e usa o adaptador `@astrojs/vercel`;
fora dela, usa o servidor Node. Não é preciso alterar nada no código.
1. Importe o repositório na Vercel (Framework Preset: **Astro**, comandos padrão).
2. Em *Settings → Environment Variables*, defina `SITE_URL` (domínio final) e as variáveis do formulário.
   Sem `SITE_URL`, o site usa o domínio `*.vercel.app` do projeto.
3. Faça um novo deploy após alterar variáveis. HTTPS é automático.

### Opção B — Servidor Node / VPS
```bash
npm ci && SITE_URL=https://www.seudominio.com.br npm run build
PORT=4321 HOST=0.0.0.0 node dist/server/entry.mjs
```
Coloque atrás de um proxy reverso (Nginx/Caddy) com **HTTPS**. Use PM2 ou systemd para manter o processo.

### Opção C — Netlify
Troque o adaptador por `@astrojs/netlify` e configure as variáveis no painel.

## 8. Acessibilidade, SEO e desempenho

- HTML semântico, um `h1` por página, `skip link`, foco visível, navegação completa por teclado,
  menu móvel como diálogo com foco preso e `Esc` para fechar, `aria-expanded`/`aria-controls`.
- Contraste verificado (WCAG AA): textos ≥ 4.5:1 em todas as combinações da paleta.
- `prefers-reduced-motion` respeitado em todas as animações.
- Title/description individuais, canonical, Open Graph/Twitter, JSON-LD (`LegalService`,
  `BreadcrumbList`, `Service`, `Article`, `Blog`), `sitemap.xml`, `robots.txt`, URLs amigáveis.
- Imagens responsivas AVIF/WebP com `width/height` (sem CLS), `lazy` abaixo da dobra,
  imagem do hero com `fetchpriority="high"`.
- Mapa do Google carregado **somente após clique** (privacidade), sem chave de API.

## 9. Conformidade com a publicidade da advocacia

O conteúdo foi escrito em tom informativo e sóbrio, conforme o Código de Ética e Disciplina da OAB
e o Provimento 205/2021: sem promessas de resultado, comparações, preços, depoimentos ou casos
concretos; o contato é apresentado como canal institucional; há aviso de caráter informativo em
todo o site. **Recomenda-se revisão final por um(a) advogado(a) do escritório.**

Pontos sinalizados para decisão conservadora:
- O botão flutuante de WhatsApp é discreto e informativo; mantenha a mensagem padrão neutra.
- Não publique fotos de clientes, números de processos ou "cases".
- O formulário pede expressamente que não sejam enviados dados sigilosos.

## 10. Checklist antes de publicar

- [ ] Definir nome definitivo e logotipo oficial
- [x] Endereço, telefone/WhatsApp e horário preenchidos
- [ ] Preencher registro da sociedade na OAB, CNPJ e LinkedIn em `src/config/site.ts`
- [ ] Substituir a equipe fictícia por dados reais e fotos autorizadas, `demo: false`
- [ ] Revisar/remover artigos demonstrativos
- [ ] Revisar a Política de Privacidade (fornecedores, prazo de retenção, encarregado)
- [ ] Configurar `SITE_URL` e o envio do formulário (Resend ou webhook) e testar um envio real
- [ ] `showDemoNotices: false`
- [ ] Revisão de conformidade com o Provimento 205/2021
