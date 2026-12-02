import { useEffect, useRef } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced || window.matchMedia('(pointer: coarse)').matches) return
    const move = (event: PointerEvent) => { if (ref.current) { ref.current.style.transform = `translate(${event.clientX - 160}px, ${event.clientY - 160}px)` } }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [reduced])
  if (reduced) return null
  return <div className="cursor-glow" ref={ref} aria-hidden="true" />
}
