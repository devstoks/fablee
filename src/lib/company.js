// Dados oficiais da empresa. Usados no rodapé e nas páginas legais.
// IMPORTANTE: preencha os campos vazios com os dados reais antes de publicar.
// Campos vazios aparecem como "A INFORMAR" no site.
export const COMPANY = {
  marca: 'Fablee',
  razaoSocial: '', // ex.: Fulano Tecnologia Ltda.
  cnpj: '', // ex.: 00.000.000/0001-00
  endereco: '', // endereço completo (exigido pelo Decreto 7.962/2013 em contratações online)
  email: '', // e-mail de contato e de privacidade, ex.: contato@seudominio.com
  encarregado: '', // nome do encarregado de dados (DPO), art. 41 da LGPD
  foro: '', // comarca escolhida para o foro dos termos, ex.: Rio de Janeiro/RJ
  // Domínio oficial, sem barra no fim, ex.: https://fablee.co
  // Com ele preenchido, o build gera canonical, sitemap.xml, links absolutos do Open Graph e dados estruturados completos.
  // Também pode vir da variável de ambiente SITE_URL no momento do build.
  site: '',
  // Códigos de verificação (só o valor do content="..."). Prefira verificar pelo DNS; use estes se escolher a meta tag.
  verificacao: {
    google: '', // Google Search Console
    bing: '', // Bing Webmaster Tools
  },
  atualizadoEm: '14 de dezembro de 2026',
}

export const missing = (v) => !v || !String(v).trim()
export const show = (v) => (missing(v) ? 'A INFORMAR' : v)
