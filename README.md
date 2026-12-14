# fablee.co · site

Site da fablee.co em React (Vite), com animações em GSAP + ScrollTrigger, rolagem suave com Lenis e microinterações com Motion.

## Rodar

```bash
npm install
npm run dev      # desenvolvimento em http://localhost:5173
npm run build    # gera a pasta dist/ para publicar (HTML pronto de cada página, sitemap, robots e redirecionamentos)
npm run check    # confere títulos, descrições, H1, canonical, noindex, links quebrados e dados estruturados
npm run preview  # testa o build
npm run audit    # verifica vulnerabilidades nas dependências
```

## Páginas

O site tem uma página para cada assunto: `/`, `/sobre/`, `/solucoes/`, `/projetos/`, `/projetos/tappup/`, `/contato/`, as quatro políticas e a `404.html`.

- **Endereços, títulos e descrições (Google e redes sociais):** `src/site/pages.js`. Os HTML da raiz e das pastas (`sobre/index.html` etc.) são gerados a partir dele por `scripts/html.mjs`: não edite esses HTML à mão.
- **Conteúdo de cada página:** `src/pages/` (cada página junta as seções de `src/components/`).
- **Estrutura comum (cabeçalho, rodapé, aviso de cookies):** `src/Shell.jsx`.
- **Redirecionamentos 301 de endereços antigos:** `REDIRECTS` em `src/site/pages.js`.
- **SEO, domínio e publicação:** veja `docs/SEO-E-INFRA.md`.

## Onde editar

- **Textos, links e projetos:** `src/lib/content.js`. Para adicionar um projeto, copie o objeto do TappUP em `PROJECTS`.
- **Símbolo:** `src/components/Symbol.jsx` (versão vetorial aproximada; troque pelo SVG oficial).
- **Telas do TappUP:** recriadas em código em `src/components/tappup/` (painel, salão, balcão, cozinha, app do cliente e maquininha). Os dados de demonstração ficam em `data.js` e em cada tela. As fotos dos produtos estão em `public/tappup/`.
- **Cores e layout:** `src/styles.css`. A paleta é a mesma do HTML de origem: preto, branco, rosé `#d9a3b9` e bordô `#5a1b36`, nas versões preta e branca.

## Seções da página inicial

1. Abertura em Motion (anel de texto 3D e faixa metálica)
2. Hero: "Fablee" ao centro, linha fina e "MAIS QUE UM NOME."
3. Faixa do que criamos
4. Sobre: frase que acende com a rolagem, quem somos e três princípios
5. O que criamos: Sistemas, Aplicativos, Sites
6. TappUP: painel no navegador com o app do cliente ao lado
7. 1 sistema, vários aparelhos (computador, tablet, cozinha, celular e maquininha)
8. TappUP por dentro: galeria horizontal com as telas
9. Como trabalhamos
10. Contato (WhatsApp, Instagram e formulário que abre o WhatsApp)
11. Onde nos encontrar (Instagram, WhatsApp e Linktree)

No celular: hero centralizada com botões em largura total, menu em tela cheia, barra fixa "Fale com a gente" e rolagem nativa (Lenis só no desktop).

## Conformidade, privacidade e segurança

O relatório completo, item por item, está em `docs/CONFORMIDADE.md`.

- **Antes de publicar:** preencha `src/lib/company.js` (razão social, CNPJ, endereço, e-mail, encarregado de dados, foro e domínio). Enquanto estiver vazio, o site mostra "A INFORMAR".
- **Páginas legais:** `/privacidade/`, `/termos/`, `/cookies/` e `/reembolso/`. Os textos ficam em `src/legal/docs.jsx`.
- **Aviso de cookies e consentimento:** `src/components/CookieNotice.jsx` e `src/lib/consent.js`. Se um dia entrar analytics, carregue só quando `hasConsent('medicao')` for verdadeiro e atualize a política de cookies.
- **Formulário:** `src/components/ContactForm.jsx`. Não envia nada para servidor, abre o WhatsApp com a mensagem pronta.
- **Fontes:** servidas pelo próprio site (`src/lib/fonts.js`, pacotes `@fontsource`). Não use Google Fonts por link.
- **Cabeçalhos de segurança, cache e redirecionamentos:** gerados por `scripts/hosting.mjs` em `vercel.json` (Vercel) e em `dist/_headers` e `dist/_redirects` (Netlify ou Cloudflare Pages). A CSP fica em `scripts/seo.mjs` e vale para tudo. Se adicionar um serviço externo, libere o domínio dele ali.
- **Imagem de compartilhamento:** `public/og.png`. Com o domínio preenchido em `src/lib/company.js`, o build gera `og:image` absoluta, `canonical` e `sitemap.xml` sozinho.
