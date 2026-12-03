import type { CSSProperties } from 'react'
import { NeonPiece, type PieceType } from '@/components/ui/pieces'

const order: PieceType[] = ['n', 'r', 'b', 'q', 'k', 'p']

/** Stable hash so a repository always gets the same piece and tint. */
function hash(text: string) {
  let value = 0
  for (const char of text) value = (value * 31 + char.charCodeAt(0)) >>> 0
  return value
}

/** Generated cover for a repository: a faint board, a glowing piece and a terminal-style label. */
export function RepoCover({ name, language }: { name: string; language: string | null }) {
  const seed = hash(name)
  const piece = order[seed % order.length]
  const tilt = (seed % 7) - 3
  return (
    <div className="cover" style={{ '--tilt': `${tilt}deg`, '--shift': `${(seed % 5) * 6}%` } as CSSProperties} aria-hidden="true">
      <div className="cover-grid" />
      <NeonPiece type={piece} className="cover-piece" />
      <div className="cover-label mono"><i /><i /><i /><span>~/{name}</span></div>
      {language && <span className="cover-lang mono">{language}</span>}
    </div>
  )
}
