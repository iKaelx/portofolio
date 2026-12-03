import { SHAPES, type PieceType } from './pieces'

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
