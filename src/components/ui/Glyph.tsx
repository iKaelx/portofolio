/** Console-style button glyphs used in hints: cross, circle, triangle. */
export function Glyph({ kind }: { kind: 'x' | 'o' | 't' }) {
  return (
    <svg className="glyph" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="9" />
      {kind === 'x' && <path d="M6.8 6.8l6.4 6.4M13.2 6.8l-6.4 6.4" />}
      {kind === 'o' && <circle cx="10" cy="10" r="3.6" />}
      {kind === 't' && <path d="M10 6.2l4 7H6z" />}
    </svg>
  )
}

export function Hint({ kind, children }: { kind: 'x' | 'o' | 't'; children: string }) {
  return <span className="hint"><Glyph kind={kind} />{children}</span>
}
