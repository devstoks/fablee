# Conformidade e segurança: site da Fablee

Situação em 14/12/2026. Este relatório mostra o que foi implementado no site para cada item do checklist, o que depende de você e os riscos que vale levar a um advogado.

> Este é um trabalho técnico, não um parecer jurídico. Antes de publicar, peça a um advogado para revisar as políticas e os termos, principalmente os de reembolso e o contrato do TappUP.

## Antes de publicar (pendências suas)

Preencha `src/lib/company.js`. Enquanto esses campos estiverem vazios, o site mostra "A INFORMAR" e as páginas legais exibem um aviso de "documento em revisão".

| Campo | Por que é necessário |
|---|---|
| Razão social e CNPJ | Decreto 7.962/2013 (art. 2º) e identificação do controlador na LGPD |
| Endereço físico | Decreto 7.962/2013 exige o endereço no site. Pode ser o endereço fiscal da empresa. Isso traz de volta uma localização, que hoje não aparece no restante do site. |
| E-mail de contato | Canal para os direitos do titular (LGPD, art. 18) e endereço eletrônico exigido pelo decreto |
| Encarregado de dados (DPO) | LGPD, art. 41. Microempresas e empresas de pequeno porte têm regras simplificadas (Resolução CD/ANPD nº 2/2022), mas ainda precisam de um canal de comunicação. |
| Foro | Cláusula de foro dos termos de uso |
| Domínio | Para a `og:image` com URL absoluta, o `canonical` e o `sitemap.xml` |

Outras pendências:
- **Fotos de comida** (`public/tappup/foto-*.webp`): vieram das capturas do TappUP. Confirme se as fotos são próprias ou têm licença de uso. Se não tiverem, troque por fotos próprias ou de banco com licença comercial.
- **Hospedagem:** os cabeçalhos de segurança estão em `vercel.json` (Vercel) e em `dist/_headers` (Netlify ou Cloudflare Pages), gerados no build. Em outro provedor, copie as mesmas regras. Garanta HTTPS e mantenha os registros de acesso por 6 meses (Marco Civil, art. 15).

## Checklist

Legenda: ✅ feito no site · 🟡 depende de você · ➖ não se aplica hoje

### 1. Privacidade e proteção de dados

| # | Item | Situação |
|---|---|---|
| 1 | Política de privacidade | ✅ `/privacidade/`: controlador, dados tratados, finalidades e bases legais (art. 7º), compartilhamento, transferência internacional, retenção, direitos (art. 18), segurança e ANPD. 🟡 Faltam os dados da empresa. |
| 2 | Termos de uso | ✅ `/termos/`: natureza institucional, conteúdo ilustrativo, uso permitido, propriedade intelectual, links de terceiros, foro com a ressalva do CDC. |
| 3 | Aviso de cookies | ✅ Aviso discreto informando que não há cookies de rastreamento, com link para a política. Pode ser reaberto pelo rodapé. |
| 4 | Política de cookies | ✅ `/cookies/`: tabela com os 3 itens guardados no navegador (tema, aviso e abertura já vista) e o botão "Rever aviso". |
| 5 | Reembolso e cancelamento | ✅ `/reembolso/`: arrependimento de 7 dias (CDC, art. 49), projetos sob medida, assinatura e implantação do TappUP, plaquinhas. Sem valores nem prazos inventados: remete ao contrato. 🟡 Alinhe com o contrato real do TappUP (prazo mínimo e multa, se houver). |
| 6 | Formulários conforme a LGPD | ✅ Formulário de contato novo, que pede só nome, assunto e mensagem. Nada vai para um servidor: ele abre o WhatsApp com a mensagem pronta. |
| 7 | Consentimento | ✅ Caixa de consentimento obrigatória, desmarcada por padrão, com link para a política. |
| 8 | Só os dados necessários | ✅ Sem e-mail, telefone ou CPF no formulário. Aviso para não enviar dados sensíveis. |
| 9 | Tracking e analytics | ✅ Nenhum. `src/lib/consent.js` deixa pronto o bloqueio: qualquer analytics futuro só pode carregar com consentimento. |
| 10 | Embeds e terceiros | ✅ As fontes agora ficam no próprio site (antes vinham do Google Fonts, que recebia o IP do visitante). Sem mapas, vídeos ou pixels. A CSP bloqueia scripts externos. |
| 11 | LGPD em geral | ✅ no site. 🟡 Registro das operações de tratamento (art. 37) e o TappUP: veja os riscos abaixo. |

### 2. Acessibilidade (Lei Brasileira de Inclusão, art. 63; WCAG 2.1 AA)

| # | Item | Situação |
|---|---|---|
| 12 | Acessibilidade geral | ✅ Auditoria automática (axe-core, WCAG 2.1 AA) sem violações na home (temas preto e branco) e nas páginas legais. Movimento reduzido é respeitado. |
| 13 | Textos alternativos | ✅ Cada tela do TappUP tem descrição (`role="img"` + `aria-label`). Imagens decorativas são ocultadas dos leitores de tela. |
| 14 | Contraste | ✅ Textos do site passam AA nos dois temas. Escureci o cinza e o verde das telas ilustrativas. |
| 15 | Navegação por teclado | ✅ Link "Pular para o conteúdo", foco visível, menu com foco preso enquanto está aberto, Esc fecha e devolve o foco ao botão. |
| 16 | Formulários por teclado | ✅ Rótulos ligados aos campos, erros anunciados e ligados por `aria-describedby`, foco vai para o primeiro campo com erro, status com `aria-live`. |
| 17 | Botões claros | ✅ Todos os botões e links têm nome. Links que abrem nova aba avisam isso aos leitores de tela. |

### 3. Credibilidade e transparência

| # | Item | Situação |
|---|---|---|
| 18 | Sem avaliações falsas | ✅ Não há depoimentos nem notas no site. |
| 19 | Sem promessas falsas | ✅ Textos revisados: troquei "testado no dia a dia", "responde rápido" e "no mesmo segundo" por frases verificáveis. As telas do TappUP têm o aviso "Telas ilustrativas com dados fictícios". |
| 20 | Dados verdadeiros da empresa | 🟡 O rodapé e as políticas já têm o bloco de identificação. Falta preencher (veja acima). |

### 4. Direitos autorais

| # | Item | Situação |
|---|---|---|
| 21 | Imagens | 🟡 Telas do TappUP recriadas em código (próprias). Fotos de comida: confirmar origem. Símbolo: próprio. |
| 22 | Fontes, ícones e bibliotecas | ✅ Veja a tabela de licenças abaixo. Todas permitem uso comercial. |

| Recurso | Licença |
|---|---|
| Manrope, Instrument Serif, DM Sans (via Fontsource) | SIL Open Font License 1.1 |
| Ícones Lucide | ISC |
| React, Lenis, Motion, Vite | MIT |
| GSAP e @gsap/react | GreenSock Standard "no charge" license (uso comercial gratuito desde 2025) |
| Ícone do Instagram | Desenhado no projeto (sem cópia do logotipo oficial) |

### 5. Jurídico e legislação

**Leis aplicáveis ao site e à operação:**
- LGPD (Lei 13.709/2018) e resoluções da ANPD
- Marco Civil da Internet (Lei 12.965/2014): guarda de registros de acesso por 6 meses
- Código de Defesa do Consumidor (Lei 8.078/1990) e Decreto do Comércio Eletrônico (7.962/2013)
- Lei Brasileira de Inclusão (Lei 13.146/2015), art. 63: acessibilidade em sites
- Lei de Direitos Autorais (9.610/1998), Lei de Software (9.609/1998), Lei de Propriedade Industrial (9.279/1996)
- Código Civil, para os contratos de prestação de serviço

**Riscos identificados:**
1. **Dados da empresa ausentes:** descumpre o Decreto 7.962/2013 e enfraquece as políticas. Risco alto e fácil de resolver.
2. **TappUP e LGPD:** o sistema guarda dados de clientes dos estabelecimentos (nome, WhatsApp para fidelidade, pedidos, avaliações). A Fablee é operadora e o estabelecimento é o controlador. Recomendo: um acordo de tratamento de dados (DPA) nos contratos, uma política de privacidade dentro do app do cliente, registro das operações e um plano de resposta a incidentes (art. 48).
3. **Marca "Fablee" e "TappUP":** verificar a disponibilidade e fazer o pedido de registro no INPI nas classes 9 e 42, para evitar conflito com marcas existentes.
4. **Contratos:** o contrato do TappUP deve trazer prazo mínimo, reajuste (IPCA), SLA, suspensão por falta de pagamento, exportação de dados e responsabilidade sobre pagamentos na maquininha.
5. **Fotos de terceiros** sem licença (item 21).
6. **Telas com dados fictícios:** sinalizadas no site, o que evita parecer depoimento ou resultado real.

### 6. Itens adicionais

| # | Item | Situação |
|---|---|---|
| 26 | Segurança dos formulários | ✅ Validação, limite de tamanho, limpeza de caracteres de controle, `encodeURIComponent` na URL, sem envio para servidor, CSP com `form-action 'none'`. |
| 27 | Spam | ✅ Campo-isca invisível, tempo mínimo de preenchimento (3 s) e no máximo 3 envios por minuto. Como o envio passa pelo WhatsApp, o risco já é baixo. |
| 28 | Links externos | ✅ Todos os `target="_blank"` com `rel="noopener noreferrer"`. A `Referrer-Policy` limita o que é enviado. |
| 29 | Responsividade | ✅ Testado em 1440px e 390px, incluindo as páginas legais. |
| 30 | SEO técnico | ✅ Detalhado em `docs/SEO-E-INFRA.md`: páginas próprias, HTML pré-renderizado, título e descrição únicos, Open Graph, dados estruturados, sitemap, robots, 404 e redirecionamentos. 🟡 Com o domínio: `canonical`, `sitemap.xml` e `og:image` absoluta saem sozinhos no build. |
| 31 | Dependências | ✅ `npm audit` sem vulnerabilidades. Versões travadas no `package-lock.json`. Use `npm ci` no deploy e rode `npm run audit` periodicamente. |

## Cabeçalhos de segurança configurados

Gerados por `scripts/hosting.mjs`. `Content-Security-Policy` (só recursos do próprio site, sem scripts inline, sem iframes), `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (câmera, microfone, localização e pagamento desligados) e `Cross-Origin-Opener-Policy`. A CSP também vai numa meta tag do HTML, para valer mesmo em hospedagens sem configuração de cabeçalhos.
