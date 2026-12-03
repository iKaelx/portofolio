import type { ReactNode } from 'react'

export type PieceType = 'p' | 'r' | 'n' | 'b' | 'q' | 'k'

/* Piece silhouettes, drawn on a 48 x 48 grid. */
export const SHAPES: Record<PieceType, ReactNode> = {
  p: (
    <>
      <circle cx="24" cy="13.5" r="5.6" />
      <rect x="16.5" y="20.5" width="15" height="3.4" rx="1.7" />
      <path d="M19.5 24c0 5.5-2.5 9-4.5 13h18c-2-4-4.5-7.5-4.5-13Z" />
      <rect x="12" y="37" width="24" height="4.6" rx="1.6" />
    </>
  ),
  r: (
    <>
      <path d="M14 9h4.6v3.4h3V9h4.8v3.4h3V9H34v9H14Z" />
      <path d="M16 18h16l-1.6 3.6H17.6Z" />
      <path d="M17.6 21.6h12.8L32 36H16Z" />
      <rect x="12" y="36" width="24" height="5.6" rx="1.6" />
    </>
  ),
  n: (
    <>
      <path d="M13 41.6c0-7 3-11.6 7.5-14.6l-7-1.6c-1.8-.4-2.4-2.4-1.4-4l6.6-9.2-.4-5.4 5 3.2c1.8-1 3.6-1.4 5.6-1.2C34.6 10 38.6 17.4 38.6 27c0 5-.8 10-2.2 14.6Z" />
      <path className="pc-detail" d="M26.5 19.5c-2.6.4-4.6 1.6-6 3.6" />
      <circle className="pc-dot" cx="21.4" cy="17.4" r="1.3" />
      <path className="pc-detail" d="M14.4 26.4l-1.2-.2" />
    </>
  ),
  b: (
    <>
      <circle cx="24" cy="8.6" r="2.7" />
      <path d="M24 11.4c6.4 4.6 8.2 10.4 5.6 14.8-1 1.6-2.4 2.6-3 3.8h-5.2c-.6-1.2-2-2.2-3-3.8-2.6-4.4-.8-10.2 5.6-14.8Z" />
      <path className="pc-detail" d="M27 15.6 21.6 22.4" />
      <rect x="16" y="29.4" width="16" height="3.2" rx="1.6" />
      <path d="M18.6 32.6h10.8l1.6 4.4H17Z" />
      <rect x="12" y="37" width="24" height="4.6" rx="1.6" />
    </>
  ),
  q: (
    <>
      <circle cx="11.5" cy="13.4" r="2.3" />
      <circle cx="17.6" cy="9.6" r="2.3" />
      <circle cx="24" cy="8.4" r="2.3" />
      <circle cx="30.4" cy="9.6" r="2.3" />
      <circle cx="36.5" cy="13.4" r="2.3" />
      <path d="M12.6 16.4 19 28l2-12.2 3 11.6 3-11.6 2 12.2 6.4-11.6L33 31.6H15Z" />
      <rect x="14.4" y="31.6" width="19.2" height="3.4" rx="1.7" />
      <path d="M17 35h14l1.8 2H15.2Z" />
      <rect x="12" y="37" width="24" height="4.6" rx="1.6" />
    </>
  ),
  k: (
    <>
      <path d="M22.6 4.6h2.8v3h3.2v2.8h-3.2v3h-2.8v-3h-3.2V7.6h3.2Z" />
      <path d="M24 14c8 0 11.6 5.6 9.8 11.6-.8 2.6-2.2 4.4-3.4 6H17.6c-1.2-1.6-2.6-3.4-3.4-6C12.4 19.6 16 14 24 14Z" />
      <path className="pc-detail" d="M24 18v10M19.4 22.4h9.2" />
      <rect x="15.4" y="31.6" width="17.2" height="3.4" rx="1.7" />
      <path d="M17.4 35h13.2l1.6 2H15.8Z" />
      <rect x="12" y="37" width="24" height="4.6" rx="1.6" />
    </>
  ),
}

/** A single piece drawn as a glowing outline. Used for hero and section art. */
export function NeonPiece({ type, className, title }: { type: PieceType; className?: string; title?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <g className="neon-piece">{SHAPES[type]}</g>
    </svg>
  )
}
