// "Layered stack" mark: a W cut into three layers. Same drawing as public/favicon.svg.
export default function Logo({ size = 32, title }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <rect width="64" height="64" rx="16" fill="#141414" />
      <path d="M13 19 L23 44 L32 28 L41 44 L51 19" fill="none" stroke="#fff" strokeWidth="8.5" strokeLinejoin="miter" strokeMiterlimit="3" />
      <rect y="28.5" width="64" height="2.6" fill="#141414" />
      <rect y="36.5" width="64" height="2.6" fill="#141414" />
    </svg>
  )
}
