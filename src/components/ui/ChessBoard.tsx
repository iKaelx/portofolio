import type { ReactNode } from 'react'

type PieceType = 'p' | 'r' | 'n' | 'b' | 'q' | 'k'
type Color = 'w' | 'b'
type Move = { from: string; to: string }

type Props = {
  /** Piece placement in FEN. Only the first field is read. */
  fen: string
  /** Highlights the two squares of the last move. */
  lastMove?: Move
  /** Draws an arrow between two squares. */
  arrow?: Move
  label: string
}

const FILES = 'abcdefgh'

/* Piece silhouettes, drawn on a 48 x 48 grid. */
const SHAPES: Record<PieceType, ReactNode> = {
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

function parsePlacement(fen: string) {
  const pieces: { square: string; color: Color; type: PieceType }[] = []
  fen.split(' ')[0].split('/').forEach((row, rankIndex) => {
    let file = 0
    for (const char of row) {
      if (/\d/.test(char)) {
        file += Number(char)
      } else {
        pieces.push({
          square: `${FILES[file]}${8 - rankIndex}`,
          color: char === char.toUpperCase() ? 'w' : 'b',
          type: char.toLowerCase() as PieceType,
        })
        file += 1
      }
    }
  })
  return pieces
}

/** Top-left corner of a square in the 800 x 800 board space. */
function origin(square: string) {
  return { x: FILES.indexOf(square[0]) * 100, y: (8 - Number(square[1])) * 100 }
}

function Arrow({ from, to }: Move) {
  const a = origin(from)
  const b = origin(to)
  const [x1, y1, x2, y2] = [a.x + 50, a.y + 50, b.x + 50, b.y + 50]
  const length = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / length
  const uy = (y2 - y1) / length
  const head = 46
  const tipX = x2 - ux * 18
  const tipY = y2 - uy * 18
  const baseX = tipX - ux * head
  const baseY = tipY - uy * head
  const wing = 32
  const points = [
    `${tipX},${tipY}`,
    `${baseX - uy * wing},${baseY + ux * wing}`,
    `${baseX + uy * wing},${baseY - ux * wing}`,
  ].join(' ')
  return (
    <g className="board-arrow" aria-hidden="true">
      <line x1={x1} y1={y1} x2={baseX + ux * 4} y2={baseY + uy * 4} />
      <polygon points={points} />
    </g>
  )
}

export function ChessBoard({ fen, lastMove, arrow, label }: Props) {
  const pieces = parsePlacement(fen)
  const squares = Array.from({ length: 64 }, (_, index) => {
    const file = index % 8
    const rank = 8 - Math.floor(index / 8)
    return { file, rank, name: `${FILES[file]}${rank}`, dark: (file + (8 - rank)) % 2 === 1 }
  })

  return (
    <svg className="board-svg" viewBox="0 0 800 800" role="img" aria-label={label}>
      {squares.map(({ name, dark }) => {
        const { x, y } = origin(name)
        return <rect key={name} className={dark ? 'sq-d' : 'sq-l'} x={x} y={y} width="100" height="100" />
      })}

      {lastMove &&
        [lastMove.from, lastMove.to].map((square) => {
          const { x, y } = origin(square)
          return <rect key={square} className="sq-hl" x={x} y={y} width="100" height="100" />
        })}

      {squares.map(({ file, rank, name, dark }) => {
        const { x, y } = origin(name)
        const tone = dark ? 'coord coord-d' : 'coord coord-l'
        return (
          <g key={`c-${name}`} aria-hidden="true">
            {file === 0 && <text className={tone} x={x + 8} y={y + 24}>{rank}</text>}
            {rank === 1 && <text className={tone} x={x + 92} y={y + 92} textAnchor="end">{FILES[file]}</text>}
          </g>
        )
      })}

      {pieces.map(({ square, color, type }) => {
        const { x, y } = origin(square)
        return (
          <g key={square} className={color === 'w' ? 'pc-w' : 'pc-b'} transform={`translate(${x + 2} ${y + 2}) scale(2)`}>
            {SHAPES[type]}
          </g>
        )
      })}

      {arrow && <Arrow {...arrow} />}
    </svg>
  )
}
