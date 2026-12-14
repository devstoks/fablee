// Conteúdo do site em um só lugar. Edite aqui.

export const CONTACT = {
  whatsapp: 'https://wa.me/5521984947929',
  instagram: 'https://www.instagram.com/fablee.co/',
  instagramHandle: '@fablee.co',
  linktree: 'https://linktr.ee/fablee.co',
}

export const CAPABILITIES = [
  {
    n: '01',
    title: 'Sistemas',
    text: 'Plataformas e painéis feitos para o jeito que o seu negócio funciona.',
    tag: 'Web',
  },
  {
    n: '02',
    title: 'Aplicativos',
    text: 'Apps para Android e iOS, do primeiro protótipo à publicação nas lojas.',
    tag: 'Android e iOS',
  },
  {
    n: '03',
    title: 'Sites',
    text: 'Rápidos, bonitos e pensados para transformar visita em contato.',
    tag: 'Presença',
  },
]

export const MARQUEE = ['Sistemas', 'Aplicativos', 'Sites', 'Produtos próprios', 'Feito para durar']

// Projetos. Por enquanto, só o TappUP. Para adicionar outro, copie o objeto.
export const PROJECTS = [
  {
    id: 'tappup',
    name: 'TappUP',
    status: 'Em lançamento',
    // Instagram do TappUP: preencha o link e o @ para aparecer na seção do TappUP, na página dele e no projeto
    instagram: '', // ex.: https://www.instagram.com/tappup/
    instagramHandle: '', // ex.: @tappup
    year: '2026',
    text: 'Sistema para restaurantes, bares e cafeterias. O cliente aproxima o celular da plaquinha da mesa, vê o cardápio, pede e pede a conta, sem baixar app.',
    points: [
      'Cardápio na mesa por NFC ou QR Code',
      'Pedidos ao vivo para cozinha, balcão e garçom',
      'Caixa, estoque, fidelidade e relatórios',
    ],
    meta: [
      ['Para', 'Restaurantes, bares e cafeterias'],
      ['Projeto', 'Produto próprio'],
    ],
  },
]

export const ABOUT = {
  paragraphs: [
    'A Fablee é um estúdio de produto digital. Pegamos uma ideia, entendemos quem vai usar e transformamos em um sistema, um aplicativo ou um site.',
    'O nome vem de fable, fábula. Toda boa ideia tem uma história, e o nosso trabalho é escrever o próximo capítulo: um produto real, usado todos os dias.',
    'Também criamos os nossos próprios produtos. O TappUP nasceu assim: de uma ideia simples a um sistema completo, pensado para o dia a dia de quem usa.',
  ],
  principles: [
    ['Menos ruído.', 'Mais produto.', 'Cortamos o que não ajuda quem usa. Cada tela tem um motivo para existir.'],
    ['Feito', 'para durar.', 'Código limpo, base sólida e cuidado com os detalhes que ninguém vê.'],
    ['Um time', 'só.', 'Estratégia, design e desenvolvimento juntos, falando a mesma língua com você.'],
  ],
}

export const STEPS = [
  ['Descobrir', 'Entendemos o negócio, quem vai usar e o objetivo antes de qualquer tela.'],
  ['Desenhar', 'Protótipos navegáveis para validar a experiência com você.'],
  ['Desenvolver', 'Construímos em etapas, com versões para testar ao longo do caminho.'],
  ['Evoluir', 'Publicamos, medimos e seguimos melhorando depois do lançamento.'],
]

export const DEVICES = [
  ['Dono', 'Computador', 'Caixa, relatórios e o dia inteiro numa tela.'],
  ['Garçom', 'Tablet', 'Mapa do salão, pedidos e pagamento na mão.'],
  ['Cozinha', 'Tela da cozinha', 'Pedidos chegando com som, do preparo ao pronto.'],
  ['Cliente', 'Celular na mesa', 'Cardápio, pedido e conta sem baixar app.'],
  ['Caixa', 'Maquininha', 'A cobrança vai direto para a maquininha.'],
]

// Telas do TappUP na galeria (recriadas em código em src/components/tappup)
export const TAPPUP_SCREENS = [
  { kind: 'salao', title: 'Salão', text: 'O mapa das mesas ao vivo: livre, aberta, pediu a conta, em pagamento.' },
  { kind: 'balcao', title: 'Balcão', text: 'Confira o pedido e envie para a cozinha com um toque.' },
  { kind: 'cozinha', title: 'Cozinha', text: 'Pedidos chegando com som, do preparo ao pronto.' },
  { kind: 'phones', title: 'App do cliente', text: 'Início, cardápio e comanda, direto da plaquinha da mesa.' },
]

// Página Soluções: o que entra em cada frente de trabalho
export const SOLUTIONS = [
  {
    id: 'sistemas',
    title: 'Sistemas',
    accent: 'sob medida',
    lead: 'Sistemas web feitos para o jeito que o seu negócio funciona. Rodam no navegador, no computador, no tablet ou no celular, sem instalar nada.',
    items: [
      'Painéis de gestão e controle da operação',
      'Áreas de cliente e portais',
      'Pedidos, estoque, caixa e relatórios',
      'Integração com pagamentos e outros serviços',
      'Acesso por cargo: cada pessoa vê só o que precisa',
    ],
    example: { text: 'Exemplo: o TappUP, que roda no computador, no tablet, no celular e na maquininha.', href: '/projetos/tappup/' },
  },
  {
    id: 'aplicativos',
    title: 'Aplicativos',
    accent: 'para usar todo dia',
    lead: 'Aplicativos para Android e iOS e aplicativos web que abrem direto no navegador. Começamos por um protótipo navegável para validar a ideia antes do código.',
    items: [
      'Protótipo navegável para testar a experiência',
      'Apps para Android e iOS',
      'Apps web que funcionam sem baixar nada',
      'Avisos no celular e atualização em tempo real',
      'Publicação nas lojas e evolução depois do lançamento',
    ],
    example: { text: 'Exemplo: o app do cliente do TappUP, que abre pela plaquinha da mesa.', href: '/projetos/tappup/' },
  },
  {
    id: 'sites',
    title: 'Sites',
    accent: 'que trabalham por você',
    lead: 'Sites institucionais e páginas de produto rápidos, bonitos e pensados para transformar visita em contato.',
    items: [
      'Design sob medida, pensado primeiro para o celular',
      'Animações leves e fluidas',
      'SEO técnico: títulos, descrições, sitemap e dados estruturados',
      'Acessibilidade e boas práticas de desempenho',
      'Políticas de privacidade e cookies alinhadas à LGPD',
    ],
  },
]

// Página do TappUP: como funciona na mesa
export const TAPPUP_FLOW = [
  ['Aproxima', 'O cliente aproxima o celular da plaquinha da mesa (NFC) ou lê o QR Code. O cardápio abre na hora, sem baixar app.'],
  ['Pede', 'Escolhe no cardápio, com fotos, opções e observações. Com mais gente na mesa, cada item fica com a pessoa certa.'],
  ['Acompanha', 'O pedido chega ao vivo na cozinha, no balcão e para o garçom. O cliente vê o andamento no celular.'],
  ['Paga', 'Pede a conta pelo celular, escolhe a forma de pagamento e pode pagar só a sua parte.'],
]

// Página do TappUP: o que cada pessoa da casa usa
export const TAPPUP_ROLES = [
  {
    who: 'Cliente',
    where: 'Celular na mesa',
    items: ['Cardápio com fotos e mais vendidos', 'Chamar o garçom e ver o Wi-Fi', 'Comanda por pessoa e conta dividida', 'Clube de fidelidade com carimbos', 'Avaliação depois de pagar'],
  },
  {
    who: 'Equipe',
    where: 'Tablet, celular ou computador',
    items: ['Mapa do salão ao vivo', 'Anotar pedido pela mesa', 'Cozinha e balcão com avisos sonoros', 'Receber pagamento e cobrar na maquininha', 'Entrada por PIN, cada cargo vê só a sua área'],
  },
  {
    who: 'Dono',
    where: 'Painel completo',
    items: ['Cardápio e vitrine do app do cliente', 'Caixa com fechamento de turno', 'Estoque por ficha técnica', 'Relatórios, clientes e exportação em planilha', 'Equipe, cargos e acessos'],
  },
]

// Seção "Quem está por trás". Para a foto, coloque o arquivo em public/equipe/ (ex.: matheus.webp, quadrada ou 4:5)
// e escreva o caminho em photo (ex.: '/equipe/matheus.webp'). Links vazios não aparecem.
export const TEAM = [
  {
    id: 'matheus',
    name: 'Matheus Camilo Borba',
    role: 'Software Development',
    bio: 'Software Developer & Founder',
    photo: '/equipe/matheus.webp',
    links: [
      { label: 'Instagram', href: 'https://www.instagram.com/theustoks.dev/' },
      { label: 'LinkedIn', href: '' },
      { label: 'Portfólio', href: '' },
    ],
  },
  {
    id: 'fit',
    name: 'Nicolas Wagner Morais Fitzner',
    role: 'Social Media',
    bio: 'Ilustrador & designer',
    photo: '/equipe/fit.webp',
    links: [
      { label: 'Instagram', href: '' },
      { label: 'LinkedIn', href: '' },
      { label: 'Portfólio', href: 'https://fitzner.carrd.co/' },
    ],
  },
]
