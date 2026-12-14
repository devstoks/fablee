import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Check, Pencil, Send, Home, X } from 'lucide-react'
import { CONTACT } from '../lib/content'
import { prefersReduced } from '../lib/gsap'
import Symbol from './Symbol'

const WA_NUMBER = CONTACT.whatsapp.replace(/\D/g, '')
const MAX = { nome: 80, ideia: 800 }

// Limpa o texto: remove caracteres de controle e espaços extras.
// eslint-disable-next-line no-control-regex
const clean = (s, max) => String(s || '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').replace(/\s+\n/g, '\n').trim().slice(0, max)

const TIPOS = [
  ['sistema', 'Um sistema', 'Painel, gestão, área de cliente'],
  ['aplicativo', 'Um aplicativo', 'Android, iOS ou web'],
  ['site', 'Um site', 'Institucional ou de produto'],
  ['tappup', 'O TappUP no meu negócio', 'Restaurante, bar ou cafeteria'],
  ['outro', 'Ainda não sei', 'Quero conversar sobre a ideia'],
]
const label = (list, v) => list.find((o) => o[0] === v)?.[1] || v

// As perguntas, uma por tela. "when" mostra a pergunta só em alguns caminhos.
const STEPS = [
  { id: 'nome', type: 'text', q: () => 'Para começar, como podemos te chamar?', hint: 'Só o primeiro nome já ajuda.', ph: 'Seu nome' },
  { id: 'tipo', type: 'choice', q: (a) => `Prazer, ${a.nome}. O que você quer criar?`, options: TIPOS },
  {
    id: 'casa',
    when: (a) => a.tipo === 'tappup',
    type: 'choice',
    q: () => 'Que tipo de casa você tem?',
    options: [['restaurante', 'Restaurante'], ['bar', 'Bar'], ['cafeteria', 'Cafeteria'], ['padaria', 'Padaria'], ['outra', 'Outro tipo']],
  },
  {
    id: 'estagio',
    when: (a) => a.tipo !== 'tappup',
    type: 'choice',
    q: () => 'Em que ponto está a ideia?',
    options: [['ideia', 'Só a ideia', 'Ainda no papel'], ['rascunho', 'Tenho um rascunho', 'Esboço, referência ou protótipo'], ['existe', 'Já existe', 'Quero melhorar ou refazer']],
  },
  {
    id: 'ideia',
    type: 'textarea',
    q: (a) => (a.tipo === 'tappup' ? 'Conte um pouco sobre a sua casa e o que quer melhorar.' : 'Conte em poucas palavras o que você imagina.'),
    hint: 'Não envie dados sensíveis, como documentos, senhas ou dados de saúde.',
    ph: 'Escreva aqui…',
  },
  {
    id: 'prazo',
    type: 'choice',
    q: () => 'Para quando você precisa?',
    options: [['sem-pressa', 'Sem pressa'], ['3-meses', 'Nos próximos 3 meses'], ['logo', 'O quanto antes'], ['nao-sei', 'Ainda não sei']],
  },
  { id: 'revisao', type: 'review', q: () => 'Tudo certo? Confira antes de enviar.' },
]

const ERRORS = {
  nome: (v) => (clean(v, MAX.nome).length < 2 ? 'Escreva o seu nome.' : ''),
  ideia: (v) => (clean(v, MAX.ideia).length < 10 ? 'Conte um pouco mais (pelo menos 10 caracteres).' : ''),
}

// Formulário em passos (uma pergunta por tela), em conformidade com a LGPD:
// pede só o necessário, consentimento explícito e desmarcado, nada vai para servidores da Fablee
// (abre o WhatsApp com a mensagem pronta) e tem proteção contra spam (campo-isca, tempo mínimo e limite de envios).
export default function Wizard() {
  const id = useId()
  const [a, setA] = useState({ nome: '', tipo: '', casa: '', estagio: '', ideia: '', prazo: '', aceite: false, site: '' })
  const [i, setI] = useState(0)
  const [dir, setDir] = useState(1)
  const [err, setErr] = useState('')
  const [sent, setSent] = useState(false)
  const started = useRef(0)
  const sends = useRef([])
  const box = useRef(null)
  const byPointer = useRef(false)
  const reduced = typeof window !== 'undefined' && prefersReduced()

  const steps = useMemo(() => STEPS.filter((s) => !s.when || s.when(a)), [a])
  const step = steps[Math.min(i, steps.length - 1)]

  useEffect(() => {
    started.current = Date.now()
    // ?tipo=tappup (ou sistema, aplicativo, site) já deixa a resposta marcada
    const t = new URLSearchParams(window.location.search).get('tipo')
    if (TIPOS.some((o) => o[0] === t)) setA((s) => ({ ...s, tipo: t }))
  }, [])

  // foco no campo da pergunta quando a tela nova termina de entrar
  const focusStep = () => {
    const q = (sel) => box.current?.querySelector(sel)
    const el = q('[data-autofocus]') || q('.wz-step input:checked') || q('.wz-step input') || q('.wz-step h2')
    el?.focus({ preventScroll: true })
  }
  const entered = (def) => def === 'center' && focusStep()
  // cada pergunta começa no topo da tela (importante no celular)
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [i, sent])
  // primeira pergunta: foco no campo assim que a tela abre
  useEffect(() => {
    focusStep()
  }, [])

  const set = (k, v) => {
    setA((s) => ({ ...s, [k]: v }))
    setErr('')
  }

  const go = (n) => {
    setDir(n > i ? 1 : -1)
    setErr('')
    setI(Math.max(0, Math.min(n, steps.length - 1)))
  }

  const next = () => {
    const check = ERRORS[step.id]
    const e = check ? check(a[step.id]) : step.type === 'choice' && !a[step.id] ? 'Escolha uma opção para continuar.' : ''
    if (e) {
      setErr(e)
      return
    }
    go(i + 1)
  }

  const choose = (k, v) => {
    set(k, v)
    setDir(1)
    setTimeout(() => setI((n) => n + 1), reduced ? 0 : 220)
  }

  const send = () => {
    if (!a.aceite) {
      setErr('Para enviar, aceite o uso dos dados para responder ao seu contato.')
      return
    }
    const now = Date.now()
    sends.current = sends.current.filter((t) => now - t < 60_000)
    if (a.site || now - started.current < 3000 || sends.current.length >= 3) {
      setErr('Não foi possível enviar agora. Tente de novo em instantes.')
      return
    }
    sends.current.push(now)
    const lines = [`Olá, Fablee! Sou ${clean(a.nome, MAX.nome)}.`, `Quero criar: ${label(TIPOS, a.tipo)}`]
    if (a.tipo === 'tappup') lines.push(`Tipo de casa: ${label(STEPS[2].options, a.casa)}`)
    else lines.push(`Ponto da ideia: ${label(STEPS[3].options, a.estagio)}`)
    lines.push(`Prazo: ${label(STEPS[5].options, a.prazo)}`, '', clean(a.ideia, MAX.ideia))
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`
    // abre em nova aba; com "noopener" o navegador sempre devolve null, então cortamos o vínculo à mão
    const win = window.open(url, '_blank')
    if (win) win.opener = null
    else window.location.href = url
    setDir(1)
    setSent(true)
  }

  const onKey = (e) => {
    if (step.type === 'text' && e.key === 'Enter') {
      e.preventDefault()
      next()
    }
    if (step.type === 'textarea' && e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault()
      next()
    }
    if (step.type === 'choice' && e.key === 'Enter') {
      e.preventDefault()
      next()
    }
    if (step.type === 'choice' && /^[1-9]$/.test(e.key) && !e.metaKey && !e.ctrlKey) {
      const o = step.options[Number(e.key) - 1]
      if (o) choose(step.id, o[0])
    }
  }

  const total = steps.length
  const progress = sent ? 1 : (i + 1) / total
  const T = { duration: 0.5, ease: [0.16, 1, 0.3, 1], exit: { duration: 0.3 } }
  const variants = {
    enter: (d) => (reduced ? { opacity: 0 } : { opacity: 0, y: d * 60, filter: 'blur(8px)' }),
    center: { opacity: 1, y: 0, filter: 'blur(0px)' },
    exit: (d) => (reduced ? { opacity: 0, transition: { duration: 0.15 } } : { opacity: 0, y: d * -60, filter: 'blur(8px)', transition: { duration: 0.3, ease: [0.7, 0, 0.84, 0] } }),
  }
  const item = (k) => ({
    initial: reduced ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.12 + k * 0.06 },
  })

  const answers = steps.filter((s) => s.type !== 'review')
  const show = (s) => (s.type === 'choice' ? label(s.options, a[s.id]) : a[s.id])

  return (
    <div className="wz">
      <header className="wz-top">
        <a href="/" className="logo" aria-label="Fablee, página inicial">
          <Symbol className="logo-sym" />
          <span>Fablee</span>
        </a>
        <p className="wz-count" aria-hidden="true">
          {sent ? 'Enviado' : `${String(i + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`}
        </p>
        <div className="wz-acts">
          <a href="/" className="pill wz-exit">
            <Home size={16} aria-hidden="true" /> Início
          </a>
          <a href="/contato/" className="pill wz-exit">
            <X size={16} aria-hidden="true" /> Sair
          </a>
        </div>
      </header>
      <div className="wz-bar" aria-hidden="true">
        <motion.i animate={{ scaleX: progress }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} />
      </div>

      <main id="conteudo" className="wz-main" ref={box} onKeyDown={onKey} tabIndex={-1}>
        <h1 className="sr-only">Começar um projeto com a Fablee</h1>
        <p className="sr-only" aria-live="polite">
          {sent ? 'Mensagem pronta no WhatsApp.' : `Pergunta ${i + 1} de ${total}`}
        </p>
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          {sent ? (
            <motion.section key="fim" className="wz-step wz-done" custom={dir} variants={variants} initial="enter" animate="center" exit="exit" transition={T} onAnimationComplete={entered}>
              <motion.span className="wz-ok" {...item(0)}><Check size={28} aria-hidden="true" /></motion.span>
              <motion.h2 tabIndex={-1} data-autofocus {...item(1)}>Pronto, {clean(a.nome, MAX.nome)}.</motion.h2>
              <motion.p className="mu wz-hint" {...item(2)}>Abrimos o WhatsApp com a sua mensagem. É só confirmar o envio por lá. Respondemos com os próximos passos.</motion.p>
              <motion.div className="wz-nav" {...item(3)}>
                <button type="button" className="btn o" onClick={() => setSent(false)}>Não abriu? Tentar de novo</button>
                <a className="btn" href="/">Voltar ao site</a>
              </motion.div>
            </motion.section>
          ) : (
            <motion.section
              key={step.id}
              className="wz-step"
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={T}
              onAnimationComplete={entered}
              aria-labelledby={`${id}-q`}
            >
              <motion.p className="wz-n" {...item(0)} aria-hidden="true">
                {String(i + 1).padStart(2, '0')} <ArrowRight size={16} />
              </motion.p>
              <motion.h2 id={`${id}-q`} className="wz-q" tabIndex={-1} {...item(1)}>
                {step.q(a)}
              </motion.h2>

              {step.type === 'text' && (
                <motion.div className="wz-field" {...item(2)}>
                  <input
                    id={`${id}-${step.id}`}
                    aria-labelledby={`${id}-q`}
                    aria-describedby={`${id}-hint ${id}-err`}
                    aria-invalid={!!err}
                    className="wz-input"
                    type="text"
                    autoComplete="given-name"
                    maxLength={MAX.nome}
                    placeholder={step.ph}
                    value={a[step.id]}
                    onChange={(e) => set(step.id, e.target.value)}
                    data-autofocus
                  />
                  <p id={`${id}-hint`} className="mu wz-hint">{step.hint} <span className="hide-s">Pressione Enter para continuar.</span></p>
                </motion.div>
              )}

              {step.type === 'textarea' && (
                <motion.div className="wz-field" {...item(2)}>
                  <textarea
                    aria-labelledby={`${id}-q`}
                    aria-describedby={`${id}-hint ${id}-err`}
                    aria-invalid={!!err}
                    className="wz-input wz-area"
                    rows={4}
                    maxLength={MAX.ideia}
                    placeholder={step.ph}
                    value={a.ideia}
                    onChange={(e) => set('ideia', e.target.value)}
                    data-autofocus
                  />
                  <p id={`${id}-hint`} className="mu wz-hint">
                    {a.ideia.length}/{MAX.ideia} caracteres. {step.hint}
                  </p>
                </motion.div>
              )}

              {step.type === 'choice' && (
                <fieldset className="wz-opts" aria-labelledby={`${id}-q`} aria-describedby={`${id}-err`}>
                  {step.options.map(([v, t, d], k) => (
                    <motion.label key={v} className={`wz-opt ${a[step.id] === v ? 'is-on' : ''}`} {...item(2 + k * 0.6)} onPointerDown={() => (byPointer.current = true)}>
                      <input
                        type="radio"
                        name={`${id}-${step.id}`}
                        value={v}
                        checked={a[step.id] === v}
                        onChange={() => {
                          // com toque/clique avança sozinho; pelo teclado (setas) só marca, e Enter continua
                          if (byPointer.current) choose(step.id, v)
                          else set(step.id, v)
                          byPointer.current = false
                        }}
                        onClick={() => {
                          // clicar de novo na opção já marcada também avança
                          if (byPointer.current && a[step.id] === v) {
                            byPointer.current = false
                            choose(step.id, v)
                          }
                        }}
                      />
                      <span className="wz-key" aria-hidden="true">{k + 1}</span>
                      <span className="wz-opt-t">
                        <b>{t}</b>
                        {d && <small className="mu">{d}</small>}
                      </span>
                      <Check className="wz-tick" size={18} aria-hidden="true" />
                    </motion.label>
                  ))}
                </fieldset>
              )}

              {step.type === 'review' && (
                <motion.div className="wz-review" {...item(2)}>
                  <dl>
                    {answers.map((s) => (
                      <div key={s.id}>
                        <dt className="mu">{s.q(a).replace(/^Prazer, [^.]+\. /, '')}</dt>
                        <dd>
                          <span>{show(s)}</span>
                          <button type="button" className="wz-edit" onClick={() => go(steps.indexOf(s))}>
                            <Pencil size={14} aria-hidden="true" /> Alterar<span className="sr-only">: {s.q(a)}</span>
                          </button>
                        </dd>
                      </div>
                    ))}
                  </dl>
                  {/* campo-isca contra robôs: invisível para pessoas e leitores de tela */}
                  <div className="cf-hp" aria-hidden="true">
                    <label>
                      Site <input type="text" tabIndex={-1} autoComplete="off" value={a.site} onChange={(e) => set('site', e.target.value)} />
                    </label>
                  </div>
                  <label className="wz-consent">
                    <input type="checkbox" checked={a.aceite} onChange={(e) => set('aceite', e.target.checked)} aria-invalid={!!err && !a.aceite} aria-describedby={`${id}-err`} />
                    <span>
                      Li a <a href="/privacidade/" target="_blank" rel="noopener noreferrer">política de privacidade<span className="sr-only"> (abre em nova aba)</span></a> e autorizo a Fablee a usar estas respostas só para responder ao meu contato.
                    </span>
                  </label>
                  <p className="mu wz-hint">Nada fica guardado neste site: ao enviar, o WhatsApp abre com a mensagem pronta e você confirma o envio por lá.</p>
                </motion.div>
              )}

              <p id={`${id}-err`} className="wz-err" role="alert">{err}</p>

              <motion.div className="wz-nav" {...item(4)}>
                {i > 0 && (
                  <button type="button" className="btn o" onClick={() => go(i - 1)}>
                    <ArrowLeft size={18} aria-hidden="true" /> Voltar
                  </button>
                )}
                {step.type === 'review' ? (
                  <button type="button" className="btn" onClick={send}>
                    <Send size={18} aria-hidden="true" /> Enviar pelo WhatsApp
                  </button>
                ) : (
                  <button type="button" className="btn" onClick={next}>
                    Continuar <ArrowRight size={18} aria-hidden="true" />
                  </button>
                )}
              </motion.div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>
      <div className="wz-glow" aria-hidden="true" />
    </div>
  )
}
