// Mapa do site: cada página, o endereço, o título e a descrição para o Google e as redes.
// Usado para gerar os HTML (scripts/html.mjs), o sitemap.xml e os dados estruturados.
// Mantenha os títulos com até ~60 caracteres e as descrições com até ~155.

export const PAGES = [
  {
    id: 'home',
    path: '/',
    title: 'Fablee · Sistemas, aplicativos e sites sob medida',
    description: 'A Fablee cria sistemas, aplicativos e sites sob medida, do rascunho ao produto no ar. Conheça o TappUP, nosso sistema para restaurantes, bares e cafeterias.',
    priority: '1.0',
  },
  {
    id: 'sobre',
    path: '/sobre/',
    name: 'Sobre',
    title: 'Sobre a Fablee · Estúdio de produto digital',
    description: 'Quem somos, no que acreditamos e como trabalhamos: estratégia, design e desenvolvimento no mesmo time, do primeiro rascunho ao produto no ar.',
    priority: '0.8',
    type: 'AboutPage',
  },
  {
    id: 'solucoes',
    path: '/solucoes/',
    name: 'Soluções',
    title: 'Soluções: sistemas, aplicativos e sites · Fablee',
    description: 'Sistemas web, aplicativos para Android e iOS e sites rápidos e acessíveis, desenhados e desenvolvidos sob medida para o seu negócio.',
    priority: '0.9',
  },
  {
    id: 'projetos',
    path: '/projetos/',
    name: 'Projetos',
    title: 'Projetos · Fablee',
    description: 'Os produtos que a Fablee desenhou e desenvolveu. Conheça o TappUP, sistema para restaurantes, bares e cafeterias.',
    priority: '0.8',
    type: 'CollectionPage',
  },
  {
    id: 'tappup',
    path: '/projetos/tappup/',
    name: 'TappUP',
    parent: 'projetos',
    title: 'TappUP · Sistema para restaurantes, bares e cafeterias',
    description: 'Cardápio na mesa por NFC ou QR Code, pedidos ao vivo para cozinha, balcão e garçom, caixa, estoque e fidelidade. Um sistema, vários aparelhos.',
    priority: '0.9',
  },
  {
    id: 'contato',
    path: '/contato/',
    name: 'Contato',
    title: 'Contato · Fale com a Fablee',
    description: 'Tem uma ideia? Fale com a Fablee pelo WhatsApp, pelo Instagram ou pelo formulário do site. Respondemos com os próximos passos.',
    priority: '0.7',
    type: 'ContactPage',
  },
  {
    id: 'comecar',
    path: '/comecar/',
    name: 'Começar um projeto',
    parent: 'contato',
    title: 'Começar um projeto · Fablee',
    description: 'Responda algumas perguntas rápidas sobre a sua ideia e envie pelo WhatsApp. A Fablee responde com os próximos passos.',
    noindex: true,
  },
  {
    id: 'privacidade',
    path: '/privacidade/',
    name: 'Política de privacidade',
    title: 'Política de privacidade · Fablee',
    description: 'Como a Fablee trata dados pessoais neste site, com base na LGPD: dados coletados, finalidades, direitos do titular e contato.',
    priority: '0.3',
    legal: true,
  },
  {
    id: 'termos',
    path: '/termos/',
    name: 'Termos de uso',
    title: 'Termos de uso · Fablee',
    description: 'Regras de uso do site da Fablee: conteúdo, propriedade intelectual, links de terceiros e legislação aplicável.',
    priority: '0.3',
    legal: true,
  },
  {
    id: 'cookies',
    path: '/cookies/',
    name: 'Política de cookies',
    title: 'Política de cookies · Fablee',
    description: 'O site da Fablee não usa cookies de rastreamento. Veja o que fica guardado no seu navegador e como apagar.',
    priority: '0.3',
    legal: true,
  },
  {
    id: 'reembolso',
    path: '/reembolso/',
    name: 'Cancelamento e reembolso',
    title: 'Cancelamento e reembolso · Fablee',
    description: 'Como funcionam o direito de arrependimento, o cancelamento e o reembolso dos projetos e do TappUP.',
    priority: '0.3',
    legal: true,
  },
  {
    id: '404',
    path: '/404.html',
    name: 'Página não encontrada',
    title: 'Página não encontrada · Fablee',
    description: 'Este endereço não existe ou mudou de lugar. Volte ao início da Fablee, conheça o TappUP ou fale com a gente.',
    noindex: true,
  },
]

export const byId = Object.fromEntries(PAGES.map((p) => [p.id, p]))

// Links do menu principal
export const MENU = ['sobre', 'solucoes', 'projetos', 'contato'].map((id) => byId[id])

// Endereços antigos ou alternativos que devem levar (301) para a página certa
export const REDIRECTS = [
  ['/home', '/'],
  ['/inicio', '/'],
  ['/about', '/sobre/'],
  ['/quem-somos', '/sobre/'],
  ['/servicos', '/solucoes/'],
  ['/services', '/solucoes/'],
  ['/o-que-criamos', '/solucoes/'],
  ['/portfolio', '/projetos/'],
  ['/cases', '/projetos/'],
  ['/tappup', '/projetos/tappup/'],
  ['/tapp-up', '/projetos/tappup/'],
  ['/contact', '/contato/'],
  ['/fale-conosco', '/contato/'],
  ['/privacy', '/privacidade/'],
  ['/politica-de-privacidade', '/privacidade/'],
  ['/terms', '/termos/'],
  ['/termos-de-uso', '/termos/'],
  ['/politica-de-cookies', '/cookies/'],
]
