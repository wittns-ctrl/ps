import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'
import SocialLinks from './SocialLinks.jsx'
import { profile, socials, contactMessage } from '../data.js'

const subject = 'Project enquiry from your portfolio'
const enc = encodeURIComponent

const emailOptions = [
  {
    label: 'Gmail',
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(profile.email)}&su=${enc(subject)}&body=${enc(contactMessage)}`,
  },
  {
    label: 'Outlook',
    href: `https://outlook.live.com/mail/0/deeplink/compose?to=${enc(profile.email)}&subject=${enc(subject)}&body=${enc(contactMessage)}`,
  },
]

export default function Contact({ onCopy, notify }) {
  const whatsapp = socials.find(s => s.label === 'WhatsApp')
  const waLink = whatsapp && `${whatsapp.href}?text=${enc(contactMessage)}`
  const [open, setOpen] = useState(false)
  const menuRef = useRef()

  // Close the menu on outside click or Escape.
  useEffect(() => {
    if (!open) return
    const onDown = e => { if (!menuRef.current?.contains(e.target)) setOpen(false) }
    const onKey = e => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey) }
  }, [open])

  function openWebMail(label) {
    setOpen(false)
    notify(`Opening ${label} in a new tab…`)
  }

  function copy() {
    setOpen(false)
    onCopy()
  }

  return (
    <Reveal className="card alt contact" id="contact">
      <div className="hand"><Icon name="send" /></div>
      <h2>Tell me about your next project</h2>
      <p className="sub">Open to full stack roles, freelance work and collaborations. Email or WhatsApp me for any enquiries.</p>
      <div className="btns">
        <div className="menu-wrap" ref={menuRef}>
          <button type="button" className="btn" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>
            <Icon name="mail" />Email Me<Icon name="chevron" className={`chev${open ? ' up' : ''}`} />
          </button>
          {open && (
            <div className="menu" role="menu" aria-label="Choose how to email">
              {emailOptions.map(o => (
                <a key={o.label} role="menuitem" href={o.href} target="_blank" rel="noopener noreferrer" onClick={() => openWebMail(o.label)}>
                  <Icon name="arrow" />{o.label}
                </a>
              ))}
              <button type="button" role="menuitem" onClick={copy}><Icon name="copy" />Copy address</button>
            </div>
          )}
        </div>
        {waLink && <a className="btn ghost wa" href={waLink} target="_blank" rel="noopener noreferrer"><Icon name="chat" />WhatsApp</a>}
      </div>
      <div className="foot">
        <span>© {new Date().getFullYear()} {profile.fullName}. All rights reserved.</span>
        <span><SocialLinks /></span>
      </div>
    </Reveal>
  )
}
