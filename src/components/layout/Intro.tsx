import { useEffect, useState } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
export function Intro() {
  const [visible, setVisible] = useState(() => {
    try { return !sessionStorage.getItem('portfolio-intro') } catch { return true }
  })
  const reduced = useReducedMotion()
  useEffect(() => {
    if (!visible) return
    try { sessionStorage.setItem('portfolio-intro', 'shown') } catch { /* Ignore. */ }
    const timer = window.setTimeout(() => setVisible(false), reduced ? 100 : 900)
    return () => window.clearTimeout(timer)
  }, [visible, reduced])
  if (!visible) return null
  return <div className="intro" role="presentation" onClick={() => setVisible(false)}>
    <span className="mono">AD</span><div className="intro-line" />
  </div>
}
