import { Fragment } from 'react'
import { socials } from '../data.js'

export default function SocialLinks() {
  return socials.map((s, i) => (
    <Fragment key={s.label}>
      {i > 0 && <>&nbsp;/&nbsp;</>}
      <a href={s.href} target="_blank" rel="noopener">{s.label}</a>
    </Fragment>
  ))
}
