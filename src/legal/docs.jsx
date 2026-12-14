import { COMPANY, show } from '../lib/company'
import { CONTACT } from '../lib/content'
import { openPrivacyNotice } from '../lib/consent'

const Contato = () => (
  <>
    pelo e-mail <b>{show(COMPANY.email)}</b> ou pelo{' '}
    <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp<span className="sr-only"> (abre em nova aba)</span></a>
  </>
)

const Controlador = () => (
  <ul>
    <li>Marca: <b>{COMPANY.marca}</b></li>
    <li>Razão social: <b>{show(COMPANY.razaoSocial)}</b></li>
    <li>CNPJ: <b>{show(COMPANY.cnpj)}</b></li>
    <li>Endereço: <b>{show(COMPANY.endereco)}</b></li>
    <li>E-mail: <b>{show(COMPANY.email)}</b></li>
  </ul>
)

export const DOCS = {
  privacidade: {
    title: 'Política de privacidade',
    intro: 'Como a Fablee trata os dados pessoais de quem visita este site ou entra em contato com a gente, de acordo com a Lei Geral de Proteção de Dados (Lei 13.709/2018, LGPD).',
    sections: [
      ['Quem é o controlador', <>
        <p>O controlador dos dados tratados neste site é:</p>
        <Controlador />
        <p>Encarregado pelo tratamento de dados pessoais (art. 41 da LGPD): <b>{show(COMPANY.encarregado)}</b>, que pode ser contatado <Contato />.</p>
      </>],
      ['A quem esta política se aplica', <>
        <p>A quem visita este site institucional e a quem fala com a Fablee pelos canais indicados aqui (formulário de contato, WhatsApp, Instagram e Linktree).</p>
        <p>Ela não trata dos dados processados dentro do TappUP pelos estabelecimentos que usam o sistema. Nesses casos, cada estabelecimento é o controlador dos dados dos seus clientes, e a Fablee atua como operadora, conforme o contrato firmado com o estabelecimento.</p>
      </>],
      ['Quais dados tratamos', <>
        <h3>Ao navegar</h3>
        <p>Este site não usa cookies, ferramentas de analytics, pixels de anúncio nem scripts de terceiros. As fontes e imagens são carregadas do próprio site.</p>
        <p>Como qualquer site, o servidor de hospedagem registra dados técnicos de acesso (endereço IP, data e hora, página acessada e tipo de navegador). Esses registros são mantidos por 6 meses, como exige o art. 15 do Marco Civil da Internet (Lei 12.965/2014).</p>
        <h3>No seu navegador</h3>
        <p>Guardamos no armazenamento local do seu navegador só a preferência de tema (versão preta ou branca) e o registro de que você viu o aviso de cookies. Nada disso é enviado para nós. Detalhes na <a href="/cookies/">política de cookies</a>.</p>
        <h3>Ao entrar em contato</h3>
        <p>O formulário (em <a href="/comecar/">Começar um projeto</a>) pede apenas o seu nome e algumas respostas sobre a ideia: o que você quer criar, em que ponto ela está ou o tipo de negócio, o prazo e uma breve descrição. Ele não envia nada para servidores da Fablee: ao enviar, o WhatsApp abre com a mensagem pronta, e a conversa só começa se você confirmar o envio por lá. Ao falar com a gente pelo WhatsApp ou Instagram, tratamos o seu nome, número ou perfil e o conteúdo da conversa.</p>
        <p>Não pedimos dados sensíveis. Por favor, não envie esse tipo de informação nas mensagens.</p>
      </>],
      ['Para que usamos e com qual base legal', <>
        <ul>
          <li><b>Responder ao seu contato e preparar propostas:</b> procedimentos preliminares a um contrato, a seu pedido (art. 7º, V) e o seu consentimento, dado no formulário (art. 7º, I).</li>
          <li><b>Guardar os registros de acesso:</b> cumprimento de obrigação legal (art. 7º, II, e Marco Civil da Internet).</li>
          <li><b>Manter a sua preferência de tema:</b> necessário para o funcionamento que você escolheu, sem identificação pessoal.</li>
        </ul>
        <p>Não usamos seus dados para criar perfis, nem para publicidade, e não os vendemos.</p>
      </>],
      ['Com quem compartilhamos', <>
        <ul>
          <li><b>WhatsApp e Instagram (Meta) e Linktree:</b> quando você escolhe falar com a gente ou visitar esses serviços. Eles tratam os dados conforme as próprias políticas de privacidade.</li>
          <li><b>Provedor de hospedagem:</b> para manter o site no ar e guardar os registros de acesso.</li>
          <li><b>Autoridades:</b> quando houver obrigação legal ou ordem judicial.</li>
        </ul>
        <p>Alguns desses serviços podem armazenar dados fora do Brasil. Nesses casos, a transferência segue o art. 33 da LGPD.</p>
      </>],
      ['Por quanto tempo guardamos', <>
        <p>As conversas de contato ficam guardadas pelo tempo necessário para atender ao seu pedido. Se o contato virar um contrato, pelo prazo do contrato e pelos prazos exigidos por lei. Os registros de acesso ficam guardados por 6 meses. Depois disso, os dados são apagados ou anonimizados.</p>
      </>],
      ['Seus direitos', <>
        <p>Pelo art. 18 da LGPD, você pode pedir a qualquer momento:</p>
        <ul>
          <li>confirmação de que tratamos seus dados e acesso a eles;</li>
          <li>correção de dados incompletos, inexatos ou desatualizados;</li>
          <li>anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade com a lei;</li>
          <li>portabilidade a outro fornecedor;</li>
          <li>eliminação dos dados tratados com base no seu consentimento, e informação sobre a possibilidade de não consentir;</li>
          <li>informação sobre com quem compartilhamos os dados;</li>
          <li>revogação do consentimento.</li>
        </ul>
        <p>Para exercer esses direitos, fale com a gente <Contato />. Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).</p>
      </>],
      ['Segurança', <>
        <p>O site é servido por conexão segura (HTTPS), com cabeçalhos de segurança que limitam o que a página pode carregar. Não guardamos senhas nem dados de pagamento neste site. Ainda assim, nenhum sistema é totalmente imune a incidentes. Se algum ocorrer e puder gerar risco a você, avisaremos você e a ANPD, como manda o art. 48 da LGPD.</p>
      </>],
      ['Crianças e adolescentes', <>
        <p>Este site é voltado a empresas e profissionais e não se destina a menores de 18 anos.</p>
      </>],
      ['Mudanças nesta política', <>
        <p>Podemos atualizar esta política. A data da última atualização fica no topo da página. Mudanças relevantes serão destacadas aqui.</p>
      </>],
    ],
  },

  termos: {
    title: 'Termos de uso',
    intro: 'Regras para usar o site institucional da Fablee. Ao navegar por aqui, você concorda com estes termos.',
    sections: [
      ['Quem somos', <>
        <Controlador />
      </>],
      ['O que é este site', <>
        <p>Este é um site institucional. Ele apresenta a Fablee, os serviços que oferecemos (sistemas, aplicativos e sites sob medida) e os nossos produtos, como o TappUP.</p>
        <p>Nenhuma contratação é feita diretamente pelo site. Propostas, preços, prazos e condições são definidos por escrito, em proposta ou contrato próprio, que prevalece sobre qualquer informação geral desta página.</p>
      </>],
      ['Conteúdo ilustrativo', <>
        <p>As telas do TappUP mostradas no site são ilustrações feitas a partir do sistema real, com dados fictícios (nomes de pessoas, lojas, valores e pedidos). Funcionalidades podem mudar com a evolução do produto, e a disponibilidade de cada recurso é confirmada na proposta.</p>
      </>],
      ['Uso permitido', <>
        <p>Você pode navegar, ler e compartilhar links deste site. Não é permitido:</p>
        <ul>
          <li>copiar, reproduzir ou adaptar textos, telas, marcas e elementos visuais sem autorização;</li>
          <li>tentar acessar áreas restritas, sobrecarregar ou interferir no funcionamento do site;</li>
          <li>usar o site para fins ilegais ou para enviar conteúdo ofensivo, spam ou malicioso pelos canais de contato.</li>
        </ul>
      </>],
      ['Propriedade intelectual', <>
        <p>A marca Fablee, o símbolo, os textos, o layout, o código e as telas do TappUP pertencem à Fablee ou são usados com licença, e são protegidos pela Lei de Direitos Autorais (Lei 9.610/1998), pela Lei de Software (Lei 9.609/1998) e pela Lei de Propriedade Industrial (Lei 9.279/1996). Fontes e ícones de terceiros são usados conforme as respectivas licenças abertas.</p>
      </>],
      ['Links para outros sites', <>
        <p>O site tem links para WhatsApp, Instagram e Linktree. Esses serviços têm termos e políticas próprios, e a Fablee não responde pelo conteúdo ou pelas práticas deles.</p>
      </>],
      ['Responsabilidade', <>
        <p>Buscamos manter o site correto, atualizado e no ar, mas ele pode passar por interrupções para manutenção ou por falhas de terceiros (como hospedagem e internet). Nada nestes termos afasta direitos garantidos por lei, inclusive pelo Código de Defesa do Consumidor, quando aplicável.</p>
      </>],
      ['Privacidade', <>
        <p>O tratamento de dados pessoais segue a <a href="/privacidade/">política de privacidade</a> e a <a href="/cookies/">política de cookies</a>.</p>
      </>],
      ['Mudanças e legislação', <>
        <p>Estes termos podem ser atualizados, e a data da última versão fica no topo da página. Eles seguem as leis brasileiras. Fica eleito o foro de <b>{show(COMPANY.foro)}</b>, ressalvado o direito do consumidor de propor ação no foro do seu domicílio (art. 101 do Código de Defesa do Consumidor).</p>
        <p>Dúvidas? Fale com a gente <Contato />.</p>
      </>],
    ],
  },

  cookies: {
    title: 'Política de cookies',
    intro: 'O que este site guarda no seu navegador, e o que ele não guarda.',
    sections: [
      ['Resumo', <>
        <p><b>Este site não usa cookies.</b> Também não usa analytics, pixels de anúncio, mapas, vídeos incorporados nem outros scripts de terceiros. As fontes são hospedadas no próprio site, então carregar a página não envia dados para o Google ou para outras empresas.</p>
      </>],
      ['O que guardamos no seu navegador', <>
        <p>Usamos o armazenamento do próprio navegador (localStorage e sessionStorage) para três informações. Elas ficam só no seu aparelho e não são enviadas para nós:</p>
        <div className="lg-table" role="region" aria-label="Itens guardados no navegador" tabIndex={0}>
          <table>
            <thead>
              <tr><th scope="col">Nome</th><th scope="col">Para que serve</th><th scope="col">Tipo</th><th scope="col">Duração</th></tr>
            </thead>
            <tbody>
              <tr><td><code>fablee-theme</code></td><td>Lembrar se você escolheu a versão preta ou branca do site</td><td>Funcional</td><td>Até você limpar os dados do site</td></tr>
              <tr><td><code>fablee-privacidade</code></td><td>Lembrar que você já viu o aviso de cookies</td><td>Necessário</td><td>Até você limpar os dados do site</td></tr>
              <tr><td><code>fablee-abertura</code></td><td>Lembrar que a animação de abertura já foi exibida, para a página abrir direto</td><td>Funcional</td><td>Até fechar a aba (sessionStorage)</td></tr>
            </tbody>
          </table>
        </div>
      </>],
      ['Sites de terceiros', <>
        <p>Quando você clica nos links de WhatsApp, Instagram ou Linktree, sai deste site. Esses serviços podem usar cookies próprios, conforme as políticas deles.</p>
      </>],
      ['Como gerenciar', <>
        <p>Você pode apagar esses itens a qualquer momento nas configurações do seu navegador, em "limpar dados do site". Para ver o aviso de novo:</p>
        <p><button type="button" className="btn o lg-btn" onClick={openPrivacyNotice}>Rever aviso de cookies</button></p>
        <p>Se um dia passarmos a usar cookies ou ferramentas de medição, esta política será atualizada, e elas só serão ativadas com o seu consentimento.</p>
      </>],
    ],
  },

  reembolso: {
    title: 'Política de reembolso e cancelamento',
    intro: 'Como funcionam cancelamentos e reembolsos dos serviços e produtos da Fablee. As condições específicas de cada contratação ficam na proposta e no contrato, que prevalecem sobre este resumo.',
    sections: [
      ['Direito de arrependimento', <>
        <p>Quando a contratação é feita fora de um estabelecimento comercial (por internet, WhatsApp ou telefone) e se enquadra como relação de consumo, você pode desistir em até <b>7 dias</b>, contados da contratação ou do recebimento do produto, sem precisar justificar (art. 49 do Código de Defesa do Consumidor e Decreto 7.962/2013). Nesse caso, devolvemos os valores pagos pelo mesmo meio de pagamento usado.</p>
      </>],
      ['Projetos sob medida', <>
        <ul>
          <li>Sistemas, aplicativos e sites sob medida são feitos em etapas, descritas na proposta.</li>
          <li>Você pode cancelar o projeto a qualquer momento, avisando por escrito.</li>
          <li>Fora do prazo de arrependimento, as etapas já entregues ou em execução são devidas. Valores pagos por etapas ainda não iniciadas são devolvidos, conforme o contrato.</li>
          <li>O que já tiver sido entregue e pago fica com você, conforme as regras de propriedade previstas no contrato.</li>
        </ul>
      </>],
      ['TappUP: assinatura e implantação', <>
        <ul>
          <li>O TappUP é contratado por assinatura mensal, com prazo mínimo e condições definidos em contrato.</li>
          <li>Depois do prazo mínimo, o cancelamento pode ser pedido a qualquer momento e vale a partir do próximo ciclo de cobrança. O acesso continua até o fim do período já pago.</li>
          <li>A implantação (configuração, cadastro do cardápio e treinamento) é um serviço prestado uma vez. Depois de realizada, não é reembolsada, exceto no direito de arrependimento.</li>
          <li>Ao cancelar, você pode pedir a exportação dos seus dados antes do encerramento da conta.</li>
        </ul>
      </>],
      ['Plaquinhas e produtos físicos', <>
        <p>Plaquinhas com defeito de fabricação podem ser trocadas, nos prazos do Código de Defesa do Consumidor (art. 26). Danos por mau uso não são cobertos.</p>
      </>],
      ['Como pedir', <>
        <p>Fale com a gente <Contato />, informando o nome ou a empresa contratante e o que deseja cancelar. Confirmamos o pedido por escrito.</p>
      </>],
    ],
  },
}

export const ORDER = [
  ['privacidade', 'Privacidade'],
  ['termos', 'Termos de uso'],
  ['cookies', 'Cookies'],
  ['reembolso', 'Reembolso e cancelamento'],
]
