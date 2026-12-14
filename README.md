# fablee.co · site

Site da fablee.co em React (Vite), com animações em GSAP + ScrollTrigger, rolagem suave com Lenis e microinterações com Motion.

## Rodar

```bash
npm install
npm run dev      # desenvolvimento em http://localhost:5173
npm run build    # gera a pasta dist/ para publicar
npm run preview  # testa o build
```

## Onde editar

- **Textos, links e projetos:** `src/lib/content.js`. Para adicionar um projeto, copie o objeto do TappUP em `PROJECTS`.
- **Símbolo:** `src/components/Symbol.jsx` (versão vetorial aproximada; troque pelo SVG oficial).
- **Telas do TappUP:** recriadas em código em `src/components/tappup/` (painel, salão, balcão, cozinha, app do cliente e maquininha). Os dados de demonstração ficam em `data.js` e em cada tela. As fotos dos produtos estão em `public/tappup/`.
- **Cores e layout:** `src/styles.css`. A paleta é a mesma do HTML de origem: preto, branco, rosé `#d9a3b9` e bordô `#5a1b36`, nas versões preta e branca.

## Seções

1. Abertura com contador e símbolo
2. Hero: "fablee.co" ao centro, linha fina e "MAIS QUE UM NOME."
3. Faixa do que criamos
4. Sobre: frase que acende com a rolagem, quem somos e três princípios
5. O que criamos: Sistemas, Aplicativos, Sites
6. TappUP: painel no navegador com o app do cliente ao lado
7. 1 sistema, vários aparelhos (computador, tablet, cozinha, celular e maquininha)
8. TappUP por dentro: galeria horizontal com as telas
9. Como trabalhamos
10. Contato (WhatsApp e Instagram)

No celular: hero centralizada com botões em largura total, menu em tela cheia, barra fixa "Fale com a gente" e rolagem nativa (Lenis só no desktop).
