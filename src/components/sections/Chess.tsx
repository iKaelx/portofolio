import { useEffect, useState, type KeyboardEvent } from 'react'
import { Chess as ChessEngine } from 'chess.js'
import { ArrowUpRight, Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react'
import { ChessBoard } from '@/components/ui/ChessBoard'
import { Section } from '@/components/ui/Section'
import { chessProfile } from '@/data/chess'

/** Ruy López, Chigorin variation. */
const line = ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6', 'Ba4', 'Nf6', 'O-O', 'Be7', 'Re1', 'b5', 'Bb3', 'd6', 'c3', 'O-O', 'h3', 'Na5', 'Bc2', 'c5', 'd4', 'Qc7']

/** Every position along the line, computed once. positions[0] is the starting position. */
const positions = (() => {
  const game = new ChessEngine()
  const list: { fen: string; last?: { from: string; to: string } }[] = [{ fen: game.fen() }]
  for (const san of line) {
    const move = game.move(san)
    list.push({ fen: game.fen(), last: { from: move.from, to: move.to } })
  }
  return list
})()

const pairs = Array.from({ length: Math.ceil(line.length / 2) }, (_, i) => [line[i * 2], line[i * 2 + 1]] as const)

const principles = [
  ['Look ahead', 'Consider a few moves deep and prune the losing branches early.'],
  ['Evaluate honestly', 'A position, or a model, is only as good as the metric you judge it by.'],
  ['Blunders are data', 'Every loss gets analysed, nothing is repeated twice.'],
]

export function Chess() {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const last = line.length
  const isPlaying = playing && index < last

  useEffect(() => {
    if (!isPlaying) return
    const timer = window.setTimeout(() => setIndex((value) => value + 1), 900)
    return () => window.clearTimeout(timer)
  }, [isPlaying, index])

  const go = (next: number) => { setPlaying(false); setIndex(Math.min(last, Math.max(0, next))) }
  const togglePlay = () => {
    if (isPlaying) return setPlaying(false)
    if (index >= last) setIndex(0)
    setPlaying(true)
  }
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') { event.preventDefault(); go(index + 1) }
    if (event.key === 'ArrowLeft') { event.preventDefault(); go(index - 1) }
  }

  const position = positions[index]
  const moveLabel = index === 0
    ? 'starting position'
    : `after ${Math.ceil(index / 2)}${index % 2 ? '.' : '...'} ${line[index - 1]}`

  return (
    <Section id="chess" title="Chess" subtitle="Search before you move" glyph="q">
      <div className="chess-grid">
        <div>
          <div
            className="chess-board"
            tabIndex={0}
            role="group"
            aria-label="Chess replay. Use the left and right arrow keys to step through the moves."
            onKeyDown={onKeyDown}
          >
            <ChessBoard fen={position.fen} lastMove={position.last} label={`Chess position, ${moveLabel}`} />
          </div>
          <div className="chess-bar" role="group" aria-label="Replay controls">
            <button className="icon-btn" onClick={togglePlay} aria-label={isPlaying ? 'Pause replay' : 'Play replay'}>
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            </button>
            <button className="icon-btn" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous move"><SkipBack size={16} /></button>
            <button className="icon-btn" onClick={() => go(index + 1)} disabled={index === last} aria-label="Next move"><SkipForward size={16} /></button>
            <button className="icon-btn" onClick={() => go(0)} disabled={index === 0} aria-label="Restart replay"><RotateCcw size={16} /></button>
            <span className="chess-count eyebrow" aria-live="polite">{index} / {last}</span>
          </div>
        </div>

        <div>
          <div className="notation-head">
            <span className="eyebrow">Ruy López</span>
            <span className="eyebrow">Chigorin variation</span>
          </div>
          <ol className="notation" aria-label="Moves">
            {pairs.map(([white, black], row) => (
              <li className="n-row" key={row}>
                <span className="n-num">{row + 1}.</span>
                {[white, black].map((san, side) => {
                  if (!san) return <span key={side} />
                  const ply = row * 2 + side + 1
                  return (
                    <button
                      key={side}
                      className={ply <= index ? 'n-move is-played' : 'n-move'}
                      aria-current={ply === index ? 'true' : undefined}
                      onClick={() => go(ply)}
                    >
                      {san}
                    </button>
                  )
                })}
              </li>
            ))}
          </ol>
          {chessProfile !== 'TODO_CHESS_URL' && (
            <a className="btn btn-quiet chess-link" href={chessProfile} target="_blank" rel="noreferrer">
              Chess profile <ArrowUpRight size={15} />
            </a>
          )}
        </div>
      </div>

      <div className="principles">
        {principles.map(([title, detail], i) => (
          <article className="info-card" key={title}>
            <span className="num mono">0{i + 1}</span>
            <h3 className="glow-text">{title}</h3>
            <p>{detail}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
