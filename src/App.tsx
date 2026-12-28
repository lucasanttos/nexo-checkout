import { useRef, useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Check, CheckCircle2, ChevronDown, CircleAlert, Clock3, FileText, LoaderCircle, XCircle, Zap } from 'lucide-react'
import { formatPrice, product, simulatePayment, validateDetails, type Details, type Errors, type Method, type Outcome } from './checkout'
import { ProductArt } from './ProductArt'

const results = {
  approved: { title: 'Simulação aprovada', text: 'O cenário de aprovação foi exibido com sucesso.', icon: CheckCircle2 },
  pending: { title: 'Pagamento pendente', text: 'A confirmação ainda está em andamento na simulação.', icon: Clock3 },
  declined: { title: 'Pagamento recusado', text: 'A simulação recusou o pagamento. Você pode tentar novamente.', icon: CircleAlert },
  failed: { title: 'Falha no pagamento', text: 'Ocorreu uma falha na simulação. Tente novamente.', icon: CircleAlert },
  canceled: { title: 'Pagamento cancelado', text: 'O pagamento foi cancelado na simulação. Você pode voltar ao checkout.', icon: XCircle },
}

function Brand() {
  return <div className="brand" aria-label="Nexo Studio">
    <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>
    <span className="brand-name">nexo<span className="brand-dot">.</span></span>
    <span className="brand-divider" /><span className="brand-studio">STUDIO</span>
  </div>
}

export function App() {
  const [details, setDetails] = useState<Details>({ name: '', email: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [method, setMethod] = useState<Method>('pix')
  const [scenario, setScenario] = useState<Outcome>('approved')
  const [phase, setPhase] = useState<'form' | 'loading' | 'result'>('form')
  const [outcome, setOutcome] = useState<Outcome>('approved')
  const [started, setStarted] = useState(false)
  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const resultRef = useRef<HTMLHeadingElement>(null)

  // A validação acontece antes de iniciar a simulação e direciona o foco ao primeiro erro.
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (phase !== 'form') return
    const nextErrors = validateDetails(details)
    setErrors(nextErrors)
    if (nextErrors.name || nextErrors.email) {
      if (nextErrors.name) nameRef.current?.focus()
      else emailRef.current?.focus()
      return
    }
    setPhase('loading')
    setStarted(true)
    const result = await simulatePayment(method, scenario)
    setOutcome(result.outcome)
    setPhase('result')
    requestAnimationFrame(() => resultRef.current?.focus())
  }

  function update(field: keyof Details, value: string) {
    setDetails(previous => ({ ...previous, [field]: value }))
    setErrors(previous => ({ ...previous, [field]: undefined }))
  }

  function backToCheckout() {
    setPhase('form')
    setStarted(false)
    // Uma nova tentativa volta ao cenário padrão; o avaliador pode escolher outro.
    setScenario('approved')
    requestAnimationFrame(() => nameRef.current?.focus())
  }

  const ResultIcon = results[outcome].icon
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <span className="demo-badge"><span /> Simulação local</span>
        </div>
      </header>
      <main className="page">
        <nav className="breadcrumb" aria-label="Localização"><span>Nexo Studio</span><span aria-hidden="true">/</span><strong>Checkout</strong></nav>
        <div className="page-heading">
          <div><h1>Finalize sua compra</h1><p>Confira seu pedido e escolha como deseja pagar.</p></div>
        </div>
        <div className="steps" aria-label="Etapas do checkout">
          <div aria-current={phase !== 'result' ? 'step' : undefined} className={phase === 'result' ? 'step done' : 'step active'}><span>{phase === 'result' ? <Check size={15} /> : '1'}</span> Dados e pagamento</div>
          <div className="step-line" />
          <div aria-current={phase === 'result' ? 'step' : undefined} className={phase === 'result' ? 'step active' : 'step'}><span>2</span> Resultado</div>
        </div>
        <div className="checkout-grid">
          <section className="panel checkout-panel" aria-label="Checkout">
            {phase === 'result' ? (
              <div className="result" role="status">
                <div className={'result-icon ' + (outcome === 'approved' ? 'positive' : '')}><ResultIcon size={30} /></div>
                <h2 ref={resultRef} tabIndex={-1}>{results[outcome].title}</h2>
                <p>{results[outcome].text}</p>
                <p>Forma selecionada · {method === 'pix' ? 'Pix' : 'Boleto'}</p>
                <div className="result-note">Resultado simulado · Nenhum valor foi cobrado.</div>
                <button className="secondary-button" onClick={backToCheckout}><ArrowLeft size={17} /> Voltar ao checkout</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="section-title"><span className="section-icon"><BookOpen size={20} /></span><div><h2>Seus dados</h2><p>Informe seus dados para identificar o pedido.</p></div></div>
                <div className="fields">
                  <div className="field">
                    <label htmlFor="name">Nome completo</label>
                    <input ref={nameRef} id="name" required autoComplete="name" placeholder="Como podemos chamar você?" value={details.name}
                      onChange={e => update('name', e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} disabled={phase === 'loading'} />
                    {errors.name && <small id="name-error" className="error">{errors.name}</small>}
                  </div>
                  <div className="field">
                    <label htmlFor="email">E-mail</label>
                    <input ref={emailRef} id="email" type="email" required autoComplete="email" placeholder="voce@exemplo.com" value={details.email}
                      onChange={e => update('email', e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} disabled={phase === 'loading'} />
                    {errors.email && <small id="email-error" className="error">{errors.email}</small>}
                  </div>
                </div>
                <div className="divider" />
                <div className="section-title"><span className="section-icon"><Zap size={20} /></span><div><h2>Forma de pagamento</h2><p>Simulação do fluxo proposto para a PagSmile.</p></div></div>
                <fieldset className="methods" disabled={phase === 'loading'}>
                  <legend className="sr-only">Forma de pagamento</legend>
                  {([['pix', 'Pix', 'Transferência instantânea', Zap], ['boleto', 'Boleto', 'Pagamento por boleto', FileText]] as const).map(([value, label, description, Icon]) => (
                    <label key={value} className={'method ' + (method === value ? 'selected' : '')}>
                      <input type="radio" name="method" value={value} checked={method === value} onChange={() => setMethod(value)} />
                      <Icon size={20} aria-hidden="true" />
                      <span><strong>{label}</strong><small>{description}</small></span>
                    </label>
                  ))}
                </fieldset>
                <button className="primary-button" type="submit" disabled={phase === 'loading'}>
                  {phase === 'loading' ? <><LoaderCircle className="spin" size={19} /> Iniciando pagamento…</> : <>Iniciar pagamento <ArrowRight size={19} /></>}
                </button>
                <p className="form-note">{started && phase === 'loading' ? 'Pagamento iniciado. Aguarde o resultado.' : 'Esta é uma simulação. Nenhuma cobrança será realizada.'}</p>
              </form>
            )}
          </section>
          <aside className="panel summary" aria-label="Resumo do pedido">
            <ProductArt />
            <div className="summary-body">
              <div className="summary-label">Resumo do pedido</div>
              <h2>{product.name}</h2>
              <p>{product.subtitle} · Curso digital</p>
              <p className="product-description">{product.description}</p>
              <div className="divider" />
              <div className="price-row"><span>Subtotal</span><span>{formatPrice(product.price)}</span></div>
              <div className="price-row"><span>Taxas</span><span>{formatPrice(0)}</span></div>
              <div className="total-row"><strong>Total</strong><strong>{formatPrice(product.price)}</strong></div>
            </div>
          </aside>
        </div>
        <details className="demo-tools">
          <summary>Recursos de demonstração <ChevronDown size={16} /></summary>
          <label htmlFor="scenario">Resultado da próxima simulação</label>
          <select id="scenario" value={scenario} onChange={e => setScenario(e.target.value as Outcome)} disabled={phase !== 'form'}>
            <option value="approved">Aprovado</option><option value="pending">Pendente</option>
            <option value="declined">Recusado</option><option value="failed">Falha</option><option value="canceled">Cancelado</option>
          </select>
        </details>
      </main>
      <footer className="site-footer">Nexo Studio <span>·</span> Checkout de demonstração</footer>
    </>
  )
}
