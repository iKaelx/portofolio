import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { ArrowUpRight, Copy, CornerDownLeft, FileText, Hash, Moon, Search, Sun, type LucideIcon } from 'lucide-react'
import { Modal } from '@/components/ui/Modal'
import { navLinks } from '@/data/nav'
import { hasEmail, profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { useTheme } from '@/hooks/useTheme'
import { showToast } from '@/lib/toast'

type Item = { id: string; label: string; hint: string; icon: LucideIcon; run: () => void }

function PaletteBody({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const { theme, toggle } = useTheme()

  useEffect(() => {
    const timer = window.setTimeout(() => input.current?.focus(), 0)
    return () => window.clearTimeout(timer)
  }, [])

  const items: Item[] = [
    ...navLinks.map((link): Item => ({
      id: `go-${link.id}`,
      label: `Go to ${link.label}`,
      hint: 'Section',
      icon: Hash,
      run: () => document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' }),
    })),
    ...projects.map((project): Item => ({
      id: `repo-${project.title}`,
      label: project.title,
      hint: 'Project',
      icon: ArrowUpRight,
      run: () => window.open(project.repoUrl, '_blank', 'noopener,noreferrer'),
    })),
    {
      id: 'cv',
      label: 'Open CV',
      hint: 'Action',
      icon: FileText,
      run: () => window.open(profile.cvUrl, '_blank', 'noopener,noreferrer'),
    },
    {
      id: 'theme',
      label: theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
      hint: 'Action',
      icon: theme === 'dark' ? Sun : Moon,
      run: toggle,
    },
    ...(hasEmail
      ? [{
          id: 'email',
          label: 'Copy email address',
          hint: 'Action',
          icon: Copy,
          run: () => { navigator.clipboard?.writeText(profile.email).then(() => showToast('Email copied'), () => showToast('Could not copy the address')) },
        } satisfies Item]
      : []),
  ]

  const results = items.filter((item) => item.label.toLowerCase().includes(query.trim().toLowerCase()))
  const current = Math.min(active, Math.max(0, results.length - 1))

  useEffect(() => {
    list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [current])

  const choose = (item: Item | undefined) => {
    if (!item) return
    onClose()
    item.run()
  }

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') { event.preventDefault(); setActive(Math.min(current + 1, results.length - 1)) }
    if (event.key === 'ArrowUp') { event.preventDefault(); setActive(Math.max(current - 1, 0)) }
    if (event.key === 'Enter') { event.preventDefault(); choose(results[current]) }
  }

  return (
    <>
      <div className="palette-search">
        <Search size={18} aria-hidden="true" />
        <input
          ref={input}
          className="palette-input"
          value={query}
          onChange={(event) => { setQuery(event.target.value); setActive(0) }}
          onKeyDown={onKeyDown}
          placeholder="Search sections and actions"
          aria-label="Search commands"
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-results"
          aria-activedescendant={results[current] ? `palette-${results[current].id}` : undefined}
        />
      </div>
      <div className="palette-list" id="palette-results" role="listbox" aria-label="Commands" ref={list}>
        {results.map((item, index) => (
          <button
            key={item.id}
            id={`palette-${item.id}`}
            className="palette-item"
            role="option"
            aria-selected={index === current}
            tabIndex={-1}
            onMouseMove={() => setActive(index)}
            onClick={() => choose(item)}
          >
            <item.icon size={16} aria-hidden="true" />
            <span>{item.label}</span>
            <span className="eyebrow">{item.hint}</span>
          </button>
        ))}
        {!results.length && <p className="palette-empty">No matching commands.</p>}
      </div>
      <div className="palette-foot" aria-hidden="true">
        <span>↑↓ navigate</span>
        <span><CornerDownLeft size={11} style={{ display: 'inline', verticalAlign: '-1px' }} /> select</span>
        <span>esc close</span>
      </div>
    </>
  )
}

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose} title="Command palette" variant="palette">
      <PaletteBody onClose={onClose} />
    </Modal>
  )
}
