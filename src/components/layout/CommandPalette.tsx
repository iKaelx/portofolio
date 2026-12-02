import { useEffect, useRef, useState } from 'react'
import { Mail, FolderKanban } from 'lucide-react'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { Modal } from '@/components/ui/Modal'

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => { if (open) window.setTimeout(() => input.current?.focus(), 0) }, [open])
  const items = [
    ...['About','Projects','Stack','Chess','Writing','Contact'].map((name) => ({ label: `Jump to ${name}`, icon: FolderKanban, run: () => document.querySelector(`#${name.toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth' }) })),
    ...projects.map((project) => ({ label: project.title, icon: FolderKanban, run: () => window.open(project.repoUrl, '_blank', 'noopener,noreferrer') })),
    { label: 'Copy email', icon: Mail, run: () => navigator.clipboard?.writeText(profile.email) },
  ]
  const filtered = items.filter((item) => item.label.toLowerCase().includes(query.toLowerCase()))
  return <Modal open={open} onClose={onClose} title="Command palette">
    <input ref={input} className="palette-input" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search sections and actions..." aria-label="Search commands" />
    <div className="palette-list">
      {filtered.map((item) => <button key={item.label} onClick={() => { item.run(); onClose() }}><item.icon size={16} /><span>{item.label}</span></button>)}
      {!filtered.length && <p className="mono">No matching commands</p>}
    </div>
  </Modal>
}
