import { SHAPES, type PieceType } from './shapes'

export type { PieceType }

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
