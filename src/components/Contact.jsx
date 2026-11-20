import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'
import SocialLinks from './SocialLinks.jsx'
import { profile, socials, contactMessage } from '../data.js'

export default function Contact({ onEmail }) {
  const whatsapp = socials.find(s => s.label === 'WhatsApp')
  const subject = 'Project enquiry from your portfolio'
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(contactMessage)}`
  const waLink = whatsapp && `${whatsapp.href}?text=${encodeURIComponent(contactMessage)}`

  return (
    <Reveal className="card alt contact" id="contact">
      <div className="hand"><Icon name="hand" /></div>
      <h2>Tell me about your next project</h2>
      <p className="sub">Open to full stack roles, freelance work and collaborations. Email or WhatsApp me for any enquiries.</p>
      <div className="btns">
        {/* Opens the visitor's mail app and also copies the address, so it still works without one. */}
        <a className="btn" href={mailto} onClick={onEmail}><Icon name="mail" />Email Me</a>
        {waLink && <a className="btn ghost" href={waLink} target="_blank" rel="noopener noreferrer"><Icon name="chat" />WhatsApp</a>}
      </div>
      <div className="foot">
        <span>© {new Date().getFullYear()} {profile.fullName}. All rights reserved.</span>
        <span><SocialLinks /></span>
      </div>
    </Reveal>
  )
}
