import type { ReactNode } from 'react'
export function Section({ id, label, title, children }: { id: string; label: string; title: string; children: ReactNode }) {
  return (
    <section className="section" id={id}>
      <div className="container">
        <header className="section-heading">
          <p className="section-label mono">{label}</p>
          <h2>{title}</h2>
        </header>
        {children}
      </div>
    </section>
  )
}
