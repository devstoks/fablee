// Cada página é carregada só quando é aberta (o navegador já recebe o aviso para baixar antes, via modulepreload)
export const PAGE_LOADERS = {
  home: () => import('./Home'),
  sobre: () => import('./Sobre'),
  solucoes: () => import('./Solucoes'),
  projetos: () => import('./Projetos'),
  tappup: () => import('./Tappup'),
  contato: () => import('./Contato'),
  comecar: () => import('./Comecar'),
  privacidade: () => import('./Legal'),
  termos: () => import('./Legal'),
  cookies: () => import('./Legal'),
  reembolso: () => import('./Legal'),
  404: () => import('./NotFound'),
}

export const PAGE_FILES = {
  home: 'src/pages/Home.jsx',
  sobre: 'src/pages/Sobre.jsx',
  solucoes: 'src/pages/Solucoes.jsx',
  projetos: 'src/pages/Projetos.jsx',
  tappup: 'src/pages/Tappup.jsx',
  contato: 'src/pages/Contato.jsx',
  comecar: 'src/pages/Comecar.jsx',
  privacidade: 'src/pages/Legal.jsx',
  termos: 'src/pages/Legal.jsx',
  cookies: 'src/pages/Legal.jsx',
  reembolso: 'src/pages/Legal.jsx',
  404: 'src/pages/NotFound.jsx',
}
