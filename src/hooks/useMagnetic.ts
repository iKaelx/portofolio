import type { RefObject } from 'react'

export function magneticProps<T extends HTMLElement>(ref: RefObject<T>) {
  return {
    onMouseMove: (event: React.MouseEvent<T>) => {
      const rect = ref.current?.getBoundingClientRect()
      if (!rect) return
      const x = event.clientX - rect.left - rect.width / 2
      const y = event.clientY - rect.top - rect.height / 2
      if (ref.current) ref.current.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`
    },
    onMouseLeave: () => { if (ref.current) ref.current.style.transform = 'translate(0, 0)' },
  }
}
