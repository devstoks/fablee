// Conteúdo do site em um só lugar. Edite aqui.

export const CONTACT = {
  whatsapp: 'https://wa.me/5521984947929',
  instagram: 'https://www.instagram.com/fablee.co/',
  instagramHandle: '@fablee.co',
  linktree: 'https://linktr.ee/fablee.co',
}

export const NAV = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#criamos', label: 'O que criamos' },
  { href: '#tappup', label: 'TappUP' },
  { href: '#contato', label: 'Contato' },
]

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
    'A Fablee é um estúdio de produto digital. Desenhamos e desenvolvemos sistemas, aplicativos e sites sob medida, do primeiro rascunho ao produto no ar.',
    'O nome vem de fable, fábula. Toda boa ideia tem uma história, e o nosso trabalho é escrever o próximo capítulo: um produto real, usado todos os dias.',
    'Também criamos os nossos próprios produtos. O TappUP nasceu assim: de uma ideia simples a um sistema completo, testado no dia a dia de quem usa.',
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
