import { useEffect, useRef, useState } from 'react'

/** Counts from 0 to `to` the first time it scrolls into view. Static for reduced motion. */
export function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const still = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [shown, setShown] = useState(still ? to : 0)
  const [seen, setSeen] = useState(still)

  useEffect(() => {
    const node = ref.current
    if (!node || seen) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setSeen(true); observer.disconnect() }
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [seen])

  useEffect(() => {
    if (!seen || still) return
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1100)
      setShown(Math.round(to * (1 - Math.pow(1 - t, 3))))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [seen, still, to])

  return <span ref={ref}>{still ? to : shown}{suffix}</span>
}
