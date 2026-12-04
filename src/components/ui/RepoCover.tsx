import type { CSSProperties } from 'react'
import { NeonPiece, type PieceType } from '@/components/ui/pieces'

const order: PieceType[] = ['n', 'r', 'b', 'q', 'k', 'p']

/** Stable hash so a repository always gets the same piece and tilt. */
function hash(text: string) {
  let value = 0
  for (const char of text) value = (value * 31 + char.charCodeAt(0)) >>> 0
  return value
}

/** Generated cover for a repository: an engraved chess piece on a faint board. */
export function RepoCover({ name }: { name: string }) {
  const seed = hash(name)
  return (
    <div className="cover" style={{ '--tilt': `${(seed % 7) - 3}deg` } as CSSProperties} aria-hidden="true">
      <div className="cover-grid" />
      <NeonPiece type={order[seed % order.length]} className="cover-piece" />
    </div>
  )
}
