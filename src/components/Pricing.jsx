import { useRef, useState } from 'react'
import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'
import { pricing, profile } from '../data.js'
import { whatsappLink, gmailLink, outlookLink } from '../contactLinks.js'

const usd = n => `$${Number(n).toLocaleString('en-US')}`

export default function Pricing() {
  const dialogRef = useRef()
  const [plan, setPlan] = useState(null)
  const [mode, setMode] = useState('negotiate') // 'negotiate' asks for a price; 'start' does not
  const [form, setForm] = useState({ name: '', offer: '', details: '' })
  const [errors, setErrors] = useState({})
  const [copied, setCopied] = useState(false)
  const [manual, setManual] = useState('')

  function open(p, m) {
    setPlan(p)
    setMode(m)
    setErrors({})
    setCopied(false)
    setManual('')
    setForm(f => ({ ...f, offer: '' }))
    dialogRef.current.showModal()
  }

  const close = () => dialogRef.current.close()

  const update = key => e => {
    setForm(f => ({ ...f, [key]: e.target.value }))
    setErrors(er => ({ ...er, [key]: undefined }))
    setCopied(false)
    setManual('')
  }

  function validate() {
    const er = {}
    if (!form.name.trim()) er.name = 'Enter your name.'
    if (mode === 'negotiate') {
      const n = Number(form.offer)
      if (!form.offer.trim()) er.offer = 'Enter the price you would like to pay.'
      else if (!Number.isFinite(n) || n <= 0) er.offer = 'Enter a price above $0.'
    }
    setErrors(er)
    return Object.keys(er).length === 0
  }

  function message() {
    const lines = [`Hi Witness, I'm ${form.name.trim()}.`]
    if (mode === 'negotiate') {
      lines.push(`I'm interested in your ${plan.name} package (listed from ${usd(plan.price)}) and I'd like to propose ${usd(form.offer)}.`)
    } else {
      lines.push(`I'd like to get started with your ${plan.name} package (from ${usd(plan.price)}).`)
    }
    if (form.details.trim()) lines.push(`Project details: ${form.details.trim()}`)
    return lines.join('\n\n')
  }

  const subject = () => mode === 'negotiate'
    ? `Price proposal: ${plan.name} package (${usd(form.offer)})`
    : `Enquiry: ${plan.name} package`

  // Copies the whole email (address, subject and message) so it can be pasted into any
  // mail app. If the browser blocks clipboard access, show the text to copy by hand.
  async function copyMessage() {
    if (!validate()) return
    const text = `To: ${profile.email}\nSubject: ${subject()}\n\n${message()}`
    setManual('')
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      setCopied(false)
      setManual(text)
    }
  }

  // Each send button is a real link; validation blocks it until the form is complete.
  function send(e, build) {
    if (!validate()) { e.preventDefault(); return }
    e.currentTarget.href = build()
    setTimeout(close, 300)
  }

  return (
    <Reveal className="card sec" id="pricing">
      <h2>Simple, transparent pricing <span>for every stage of your idea.</span></h2>
      <div className="eyebrow"><span className="pill">Pricing</span></div>
      <div className="pricing">
        {pricing.map(p => (
          <article className={`tier${p.popular ? ' dark' : ''}`} key={p.name}>
            <div className="tier-name">{p.name.toUpperCase()}{p.popular && <span> · MOST POPULAR</span>}</div>
            <div className="price">{usd(p.price)} <small>starting from</small></div>
            <ul>{p.features.map(f => <li key={f}><Icon name="check" />{f}</li>)}</ul>
            <div className="tier-btns">
              <button type="button" className="btn" onClick={() => open(p, 'start')}>Get started</button>
              <button type="button" className="btn ghost" onClick={() => open(p, 'negotiate')}>Negotiate</button>
            </div>
          </article>
        ))}
      </div>
      <p className="pricing-note">Prices are in US dollars. Every project is quoted after a short chat about scope.</p>

      <dialog ref={dialogRef} className="nego" aria-labelledby="nego-title" onClick={e => { if (e.target === e.currentTarget) close() }}>
        {plan && (
          <form method="dialog" noValidate onSubmit={e => e.preventDefault()}>
            <div className="nego-head">
              <div>
                <h3 id="nego-title">{mode === 'negotiate' ? 'Propose your price' : 'Get started'}</h3>
                <p>{plan.name} package · listed from {usd(plan.price)}</p>
              </div>
              <button type="button" className="x" aria-label="Close" onClick={close}><Icon name="close" /></button>
            </div>

            <label>Your name
              <input value={form.name} onChange={update('name')} autoComplete="name" aria-invalid={!!errors.name} />
              {errors.name && <span className="err">{errors.name}</span>}
            </label>

            {mode === 'negotiate' && (
              <label>Your proposed price (USD)
                <div className="money"><span>$</span><input inputMode="decimal" value={form.offer} onChange={update('offer')} placeholder={String(plan.price)} aria-invalid={!!errors.offer} /></div>
                {errors.offer && <span className="err">{errors.offer}</span>}
              </label>
            )}

            <label><span>Project details <em>(optional)</em></span>
              <textarea rows="3" value={form.details} onChange={update('details')} placeholder="What do you want to build, and by when?" />
            </label>

            <div className="nego-send">
              <a className="btn wa" href="#" target="_blank" rel="noopener noreferrer" onClick={e => send(e, () => whatsappLink(message()))}><Icon name="chat" />Send on WhatsApp</a>
              <a className="btn ghost" href="#" target="_blank" rel="noopener noreferrer" onClick={e => send(e, () => gmailLink(subject(), message()))}><Icon name="mail" />Send by Gmail</a>
            </div>
            <div className="alt-mail">
              <span>Prefer another app?</span>
              <a href="#" target="_blank" rel="noopener noreferrer" onClick={e => send(e, () => outlookLink(subject(), message()))}>Send with Outlook</a>
              <span aria-hidden="true">·</span>
              <button type="button" onClick={copyMessage}>Copy message</button>
            </div>
            {copied && (
              <p className="copied" role="status">
                <Icon name="check" /><span>Copied. Paste it into any email app and send it to <b>{profile.email}</b>.</span>
              </p>
            )}
            {manual && (
              <label>Copy this message and send it to {profile.email}
                <textarea rows="6" readOnly value={manual} onFocus={e => e.target.select()} />
              </label>
            )}
          </form>
        )}
      </dialog>
    </Reveal>
  )
}
