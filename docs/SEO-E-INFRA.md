# SEO, estrutura de páginas e infraestrutura: site da Fablee

Situação em 14/12/2026. Este documento mostra o que já está pronto no código para os blocos 7, 8 e 9 do checklist e o passo a passo do que só dá para fazer quando o site estiver no ar com o domínio.

Legenda: ✅ pronto no código · 🟡 depende do domínio ou da hospedagem (passo a passo abaixo)

## O que mudou na estrutura

O site deixou de ser uma página só. Agora cada assunto tem o seu próprio endereço, título e descrição, o que ajuda o Google a mostrar a página certa para cada busca. A página inicial continua com o resumo animado de tudo e leva para as páginas internas.

| Endereço | Página |
|---|---|
| `/` | Início (com a abertura animada na primeira visita da sessão) |
| `/sobre/` | Sobre a Fablee: quem somos, princípios e como trabalhamos |
| `/solucoes/` | Soluções: sistemas, aplicativos e sites, com o que entra em cada um |
| `/projetos/` | Projetos e produtos |
| `/projetos/tappup/` | TappUP: o sistema, como funciona na mesa, os aparelhos, cada pessoa da casa e as telas |
| `/contato/` | Contato: WhatsApp, Instagram, formulário e onde nos encontrar |
| `/privacidade/`, `/termos/`, `/cookies/`, `/reembolso/` | Políticas |
| `/404.html` | Página de "não encontrada" (qualquer endereço que não existe) |

Todas as páginas saem do build com o HTML já pronto (pré-renderizado). O Google, o Bing e as prévias do WhatsApp e do LinkedIn leem o conteúdo sem precisar rodar JavaScript, e a página aparece mais rápido.

## 7. SEO, Google e mecanismos de busca

| Item | Situação |
|---|---|
| robots.txt | ✅ Gerado no build. Libera o site inteiro e aponta o sitemap quando o domínio estiver definido. |
| sitemap.xml | ✅ Gerado no build com as 10 páginas públicas. 🟡 Só sai quando o domínio estiver em `src/lib/company.js`. |
| Google Search Console | 🟡 Depende do domínio no ar. O site já aceita o código de verificação em `company.js` (ver passo a passo). |
| Indexação | ✅ Páginas públicas com `index, follow`, HTML pré-renderizado e links internos no rodapé e entre páginas. |
| Meta title | ✅ Um título único por página, com até 60 caracteres. |
| Meta description | ✅ Uma descrição única por página, entre 70 e 160 caracteres. |
| Canonical | ✅ Gerado em cada página. 🟡 Precisa do domínio. |
| Open Graph | ✅ Título, descrição e imagem (1200×630) por página, mais Twitter Card. 🟡 Com o domínio, a imagem e o `og:url` ficam com endereço completo, que o WhatsApp e o LinkedIn exigem. |
| Dados estruturados | ✅ Organization, WebSite e WebPage em todas as páginas, BreadcrumbList nas internas, os serviços na página de Soluções e o TappUP como SoftwareApplication. |
| Hierarquia de headings | ✅ Um H1 por página, sem pular níveis. As telas ilustrativas do TappUP deixaram de usar títulos H1 a H5, que competiam com os títulos reais. |
| URLs amigáveis | ✅ Endereços curtos em português e com barra no fim (`/projetos/tappup/`). |
| Página 404 | ✅ Personalizada, com caminhos de volta e marcada como `noindex`. |
| Redirecionamentos 301 | ✅ Endereços comuns (`/about`, `/servicos`, `/portfolio`, `/tappup`, `/contact`, `/privacy`…) levam para a página certa. 🟡 Se o site antigo tinha outros endereços indexados, me passe a lista. |
| Imagens | ✅ Nomes descritivos, texto alternativo e WebP. Ícones e imagem de compartilhamento gerados. Nenhuma imagem passa de 100 KB. |
| Core Web Vitals | ✅ Medido com Lighthouse (veja abaixo). |
| Mobile | ✅ Lighthouse SEO 100 no celular, layout pensado primeiro para o celular. |
| Bing Webmaster Tools | 🟡 Depois do Search Console, dá para importar o site direto de lá. |
| Verificação de noindex | ✅ `npm run check` falha se uma página pública estiver com `noindex` ou se a 404 estiver sem ele. |

### Medição (Lighthouse, build local, sem compressão do servidor)

| Página | Aparelho | Desempenho | Acessibilidade | Boas práticas | SEO | LCP | CLS |
|---|---|---|---|---|---|---|---|
| Início | Celular | 81 | 96 | 100 | 100 | 4,1 s | 0,007 |
| Início | Computador | 100 | 96 | 100 | 100 | 0,3 s | 0,021 |
| TappUP | Celular | 97 | 96 | 100 | 100 | 1,1 s | 0,001 |
| TappUP | Computador | 100 | 96 | 100 | 100 | 0,3 s | 0,001 |

- O LCP de 4,1 s no celular da página inicial vem da abertura animada: o conteúdo principal só aparece depois dela. Para reduzir, ela agora aparece só na primeira visita da sessão. Se quiser o número no verde também na primeira visita, dá para encurtar a abertura.
- Os 96 de acessibilidade vêm da frase do manifesto que "acende" com a rolagem. O Lighthouse mede as palavras ainda apagadas. Com a rolagem, o texto fica com contraste total.
- No ar, a hospedagem comprime os arquivos (gzip ou brotli), o que melhora esses números.

## 8. Estrutura de páginas

| Página | Situação |
|---|---|
| Página inicial | ✅ |
| Sobre a Fablee | ✅ `/sobre/` |
| Soluções e serviços | ✅ `/solucoes/` |
| Projetos e cases | ✅ `/projetos/` e `/projetos/tappup/`, com materiais reais do TappUP e telas sinalizadas como ilustrativas |
| Contato | ✅ `/contato/` |
| Política de privacidade | ✅ |
| Política de cookies | ✅ |
| Termos de uso | ✅ |
| Cancelamento e reembolso | ✅ |
| 404 personalizada | ✅ |

## 9. Infraestrutura e domínio

| Item | Situação |
|---|---|
| HTTPS e certificado SSL | 🟡 Automático e gratuito na Vercel, na Netlify e no Cloudflare Pages, assim que o domínio é ligado. |
| HTTP para HTTPS | 🟡 Automático nessas hospedagens. O site também envia HSTS e `upgrade-insecure-requests`. |
| Domínio principal (com ou sem www) | ✅ O build gera o redirecionamento 301 da outra versão para a principal (Vercel e Netlify). 🟡 Escolha qual será a principal. Recomendo **sem www**. |
| DNS | 🟡 Ver passo a passo. |
| Links quebrados | ✅ `npm run check` confere todos os links internos e âncoras. Hoje não há nenhum quebrado. |
| Erros 404 e 500 | ✅ 404 personalizada. O site é estático (sem servidor próprio), então não há erro 500 da aplicação. |
| Cabeçalhos de segurança | ✅ CSP, HSTS, nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy e COOP em `vercel.json` e `dist/_headers`. |
| Cache e compressão | ✅ Arquivos com nome versionado ficam 1 ano em cache, imagens 1 semana e o HTML sempre atualizado. A compressão é feita pela hospedagem. |
| Otimização de carregamento | ✅ HTML pré-renderizado, código dividido por página com download antecipado, fontes no próprio site, imagens em WebP. |

## Passo a passo para publicar

### 1. Definir o domínio no projeto
1. Em `src/lib/company.js`, preencha `site` com o endereço principal, sem barra no fim. Exemplo: `https://fablee.co`.
2. Rode `npm run build` e depois `npm run check`. O check deve terminar com "Nenhum erro encontrado".
3. Faça o commit, incluindo o `vercel.json`, que é regenerado com o redirecionamento do www.

### 2. Hospedagem (recomendado: Vercel)
1. Importe o repositório na Vercel. O `vercel.json` já define o comando de build e a pasta `dist`.
2. Em **Settings → Domains**, adicione o domínio com e sem www e marque a versão sem www como principal.
3. No registro do domínio (Registro.br ou outro), crie os registros DNS que a Vercel mostrar nessa tela. Normalmente são um registro A para o domínio sem www e um CNAME para o www.
4. Aguarde a propagação. A Vercel emite o certificado SSL sozinha.

Na Netlify ou no Cloudflare Pages: comando `npm run build`, pasta `dist`. Os arquivos `_headers` e `_redirects` já saem prontos dentro de `dist`.

### 3. Google Search Console
1. Acesse search.google.com/search-console e adicione uma propriedade do tipo **Domínio**.
2. Copie o registro TXT que o Google mostrar e crie esse registro no DNS do domínio. É a forma mais estável de verificar.
   - Alternativa: escolha "Prefixo do URL" e o método "Tag HTML", copie só o valor do `content` para `verificacao.google` em `company.js` e publique de novo.
3. Em **Sitemaps**, envie `sitemap.xml`.
4. Em **Inspeção de URL**, peça a indexação da página inicial e da página do TappUP.

### 4. Bing Webmaster Tools
1. Acesse bing.com/webmasters e escolha **Importar do Google Search Console**. O Bing traz o site e o sitemap já verificados.
2. Alternativa: verificar pela meta tag, colocando o código em `verificacao.bing` em `company.js`.

### 5. Conferir depois de publicar
- Abra `https://seu-dominio/sobre` e confira se ele vai para `/sobre/`. Faça o mesmo com o endereço `www` e com `http://`: os dois devem ir para `https://` sem www.
- Abra um endereço que não existe e confira a página 404.
- Cole o link do site numa conversa do WhatsApp e confira a prévia com imagem.
- Teste os dados estruturados em search.google.com/test/rich-results.
- Rode o PageSpeed Insights (pagespeed.web.dev) com o site no ar.

## Como manter

- **Nova página:** adicione em `src/site/pages.js` (endereço, título e descrição) e crie o componente em `src/pages/`, registrando-o em `src/pages/index.js` e em `src/entry-server.jsx`. O HTML, o sitemap e os dados estruturados saem sozinhos.
- **Mudou um endereço:** adicione o antigo em `REDIRECTS`, no mesmo arquivo.
- **Antes de publicar:** `npm run build && npm run check`.
