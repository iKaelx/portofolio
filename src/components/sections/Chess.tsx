import { useEffect, useMemo, useState } from 'react'
import { Chess as ChessEngine } from 'chess.js'
import { Pause, Play, SkipBack, SkipForward, RotateCcw } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { chessProfile } from '@/data/chess'

const opening = ['e4','e5','Nf3','Nc6','Bb5','a6','Ba4','Nf6','O-O','Be7','Re1','b5','Bb3','d6','c3','O-O','h3','Na5','Bc2','c5','d4','Qc7']

function ChessPiece({ type }: { type: 'k' | 'q' | 'r' | 'b' | 'n' | 'p' }) {
  return (
    <svg className="chess-piece-svg" viewBox="0 0 64 64" aria-hidden="true">
      {type === 'p' && (
        <g>
          <circle cx="32" cy="17" r="9" />
          <path d="M23 31c0-7 4-12 9-12s9 5 9 12l-3 12H26l-3-12Z" />
          <path d="M21 43h22l4 7H17l4-7Z" />
          <path d="M15 50h34l3 7H12l3-7Z" />
        </g>
      )}
      {type === 'r' && (
        <g>
          <path d="M14 8h9v8h7V8h8v8h7V8h9v15l-7 5H21l-7-5V8Z" />
          <path d="M21 28h22l4 16H17l4-16Z" />
          <path d="M15 44h34l4 8H11l4-8Z" />
          <path d="M10 52h44l3 7H7l3-7Z" />
        </g>
      )}
      {type === 'n' && (
        <g>
          <path d="M15 52c2-12 8-19 18-23l-7-8-8 6-7-5 10-12 11 1 10 8c7 6 10 15 8 25l-6 8H15Z" />
          <path d="M28 20c5 1 9 4 12 8" />
          <circle cx="25" cy="20" r="2" />
          <path d="M13 52h38l4 7H9l4-7Z" />
        </g>
      )}
      {type === 'b' && (
        <g>
          <circle cx="32" cy="10" r="4" />
          <path d="M32 14c9 7 13 15 10 24-2 5-6 8-10 10-4-2-8-5-10-10-3-9 1-17 10-24Z" />
          <path d="M28 22c4 5 7 10 8 16" />
          <path d="M20 46h24l5 7H15l5-7Z" />
          <path d="M13 53h38l3 6H10l3-6Z" />
        </g>
      )}
      {type === 'q' && (
        <g>
          <circle cx="13" cy="13" r="4" /><circle cx="25" cy="9" r="4" /><circle cx="39" cy="9" r="4" /><circle cx="51" cy="13" r="4" />
          <path d="M14 17l9 27h18l9-27-15 15-3-17-3 17-15-15Z" />
          <path d="M20 43h24l5 7H15l5-7Z" />
          <path d="M13 50h38l4 9H9l4-9Z" />
        </g>
      )}
      {type === 'k' && (
        <g>
          <path d="M32 6v12M26 12h12" />
          <path d="M32 18c-7 0-13 5-13 12 0 5 3 9 7 12h12c4-3 7-7 7-12 0-7-6-12-13-12Z" />
          <path d="M24 29h16M32 24v12" />
          <path d="M23 42h18l5 8H18l5-8Z" />
          <path d="M13 50h38l4 9H9l4-9Z" />
        </g>
      )}
    </svg>
  )
}

export function Chess() {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => setIndex((value) => value + 1 >= opening.length ? (setPlaying(false), opening.length) : value + 1), 900)
    return () => window.clearInterval(timer)
  }, [playing])
  const engine = useMemo(() => { const game = new ChessEngine(); for (let move = 0; move < index; move++) game.move(opening[move]); return game }, [index])
  const board = engine.board()
  const principles = [
    ['Search before you move','Look a few steps ahead, prune the losing branches'],
    ['Evaluate honestly','A position, or a model, is only as good as the metric you judge it by'],
    ['Blunders are data','Every loss gets analysed, nothing is repeated twice'],
  ]
  return <Section id="chess" label="// 04 · how I think" title="Search before you move">
    <div className="chess-grid">
      <div className="chess-work">
        <div className="board" role="grid" aria-label="Chess opening replay">
          {board.flatMap((rank, rankIndex) => rank.map((square, fileIndex) => {
            const name = `${String.fromCharCode(97 + fileIndex)}${8 - rankIndex}`
            return (
              <div
                role="gridcell"
                aria-label={name}
                key={name}
                className={(rankIndex + fileIndex) % 2 ? 'board-square dark' : 'board-square light'}
              >
                {fileIndex === 0 && <span className="board-coordinate rank-coordinate">{8 - rankIndex}</span>}
                {rankIndex === 7 && <span className="board-coordinate file-coordinate">{String.fromCharCode(97 + fileIndex)}</span>}
                {square && (
                  <span className={`piece ${square.color === 'w' ? 'white-piece' : 'black-piece'}`}>
                    <ChessPiece type={square.type} />
                  </span>
                )}
              </div>
            )
          }))}
        </div>
        <div className="chess-controls">
          <button onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause replay' : 'Play replay'}>{playing ? <Pause /> : <Play />}</button>
          <button onClick={() => setIndex((value) => Math.max(0, value - 1))} aria-label="Previous move"><SkipBack /></button>
          <button onClick={() => setIndex((value) => Math.min(opening.length, value + 1))} aria-label="Next move"><SkipForward /></button>
          <button onClick={() => { setPlaying(false); setIndex(0) }} aria-label="Restart replay"><RotateCcw /></button>
        </div>
        <div className="move-list mono">{opening.map((move, moveIndex) => <span className={moveIndex < index ? 'played' : ''} key={`${move}-${moveIndex}`}>{move}</span>)}</div>
      </div>
      <div className="chess-principles">{principles.map(([title, detail], index) => <article key={title}><span className="mono">0{index + 1}</span><div><h3>{title}</h3><p>{detail}</p></div></article>)}</div>
    </div>
    {chessProfile !== 'TODO_CHESS_URL' && <a className="chess-link" href={chessProfile}>Chess profile</a>}
  </Section>
}
