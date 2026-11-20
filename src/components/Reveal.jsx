import { useEffect, useRef, useState } from 'react'

// Fades a section in the first time it scrolls into view.
export default function Reveal({ as: Tag = 'section', className = '', children, ...rest }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) { setShown(true); return }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect() }
    }, { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return <Tag ref={ref} className={`${className} reveal${shown ? ' in' : ''}`} {...rest}>{children}</Tag>
}
