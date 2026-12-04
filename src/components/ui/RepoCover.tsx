import type { CSSProperties } from 'react'
import { Bot, Braces, Cpu, Database, GitBranch, Terminal } from 'lucide-react'

const icons = [Braces, Terminal, Cpu, Database, GitBranch, Bot]

/** Stable hash so a repository always gets the same icon and tilt. */
function hash(text: string) {
  let value = 0
  for (const char of text) value = (value * 31 + char.charCodeAt(0)) >>> 0
  return value
}

/** Generated cover for a repository: a faint grid and a large engraved icon. */
export function RepoCover({ name }: { name: string }) {
  const seed = hash(name)
  const Icon = icons[seed % icons.length]
  return (
    <div className="cover" style={{ '--tilt': `${(seed % 7) - 3}deg` } as CSSProperties} aria-hidden="true">
      <div className="cover-grid" />
      <Icon className="cover-piece" strokeWidth={1} />
    </div>
  )
}
