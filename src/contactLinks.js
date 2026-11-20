import { profile, socials } from './data.js'

// Links that open a pre-written message to you. They need no server: the visitor
// sends the message from their own WhatsApp or email account.
const enc = encodeURIComponent
const whatsappBase = socials.find(s => s.label === 'WhatsApp')?.href

export const whatsappLink = text => whatsappBase && `${whatsappBase}?text=${enc(text)}`

export const gmailLink = (subject, body) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(profile.email)}&su=${enc(subject)}&body=${enc(body)}`

export const outlookLink = (subject, body) =>
  `https://outlook.live.com/mail/0/deeplink/compose?to=${enc(profile.email)}&subject=${enc(subject)}&body=${enc(body)}`

export const mailtoLink = (subject, body) =>
  `mailto:${profile.email}?subject=${enc(subject)}&body=${enc(body)}`
