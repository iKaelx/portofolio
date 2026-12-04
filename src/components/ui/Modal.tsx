import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'

type Props = {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
  variant?: 'dialog' | 'palette'
}

export function Modal({ open, title, onClose, children, variant = 'dialog' }: Props) {
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const before = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    panel.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key !== 'Tab') return
      const nodes = panel.current?.querySelectorAll<HTMLElement>('a[href], button:not(:disabled), input, textarea, [tabindex]:not([tabindex="-1"])')
      if (!nodes?.length) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
      before?.focus({ preventScroll: true })
    }
  }, [open, onClose])

  if (!open) return null
  const isPalette = variant === 'palette'
  return (
    <div
      className={isPalette ? 'overlay is-palette' : 'overlay'}
      role="presentation"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <div
        className={isPalette ? 'dialog is-palette' : 'dialog'}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        ref={panel}
        tabIndex={-1}
      >
        {!isPalette && (
          <button className="tool-btn dialog-close" onClick={onClose} aria-label="Close dialog"><X size={18} /></button>
        )}
        {children}
      </div>
    </div>
  )
}
