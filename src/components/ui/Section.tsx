import type { ReactNode } from 'react'
import { NeonPiece, type PieceType } from '@/components/ui/pieces'
import { Reveal } from '@/components/ui/Reveal'

type Props = { id: string; title: string; subtitle?: string; glyph?: PieceType; children: ReactNode }

export function Section({ id, title, subtitle, glyph = 'n', children }: Props) {
  return (
    <section className="section" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <Reveal>
          <header className="section-head">
            <h2 className="section-title" id={`${id}-title`}>
              <NeonPiece type={glyph} className="title-piece" />
              <span className="glow-text">{title}</span>
              <NeonPiece type={glyph} className="title-piece" />
            </h2>
            {subtitle && <p className="section-sub">{subtitle}</p>}
          </header>
        </Reveal>
        <Reveal delay={90}>{children}</Reveal>
      </div>
    </section>
  )
}
