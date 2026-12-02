import { useEffect, useState } from 'react'
import { Section } from '@/components/ui/Section'
import { profile } from '@/data/profile'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const terminalLines = [
  '$ whoami', 'aissa_dahmani, AI engineer, CS student, writer',
  '$ cat focus.txt', 'deep learning · LLM agents · MLOps · backend systems',
  '$ cat how_i_think.txt', 'chess first, code second. always look three moves ahead.',
  '$ ./ship --now', '✔ learning in public, one project at a time',
]
export function About() {
  const [line, setLine] = useState(0)
  const [text, setText] = useState('')
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced) {
      const timer = window.setTimeout(() => { setLine(terminalLines.length); setText(terminalLines.join('\n')) }, 0)
      return () => window.clearTimeout(timer)
    }
    if (line >= terminalLines.length) { const timer = window.setTimeout(() => { setLine(0); setText('') }, 1800); return () => window.clearTimeout(timer) }
    if (text.length < terminalLines[line].length) {
      const timer = window.setTimeout(() => setText((value) => value + terminalLines[line][text.length]), 24)
      return () => window.clearTimeout(timer)
    }
    const timer = window.setTimeout(() => { setLine((value) => value + 1); setText((value) => value + '\n') }, 350)
    return () => window.clearTimeout(timer)
  }, [line, text, reduced])
  return <Section id="about" label="// 01 · about" title="A little context">
    <div className="about-grid">
      <div className="about-copy"><p className="about-kicker mono">AI ENGINEERING / ALGERIA</p><p>{profile.bio}</p><p className="about-community">Part of the DevUp scientific club</p></div>
      <div className="terminal-card" aria-label="Typing introduction terminal">
        <div className="terminal-chrome"><span /><span /><span /><b className="mono">aissa@portfolio</b></div>
        <pre>{text}<span className="terminal-caret" /></pre>
      </div>
    </div>
    <div className="principles-grid">
      <article><span>01</span><h3>Learn deliberately</h3><p>Study the idea, then make it concrete.</p></article>
      <article><span>02</span><h3>Build honestly</h3><p>Measure what matters and expose tradeoffs.</p></article>
      <article><span>03</span><h3>Share clearly</h3><p>Turn useful knowledge into simple explanations.</p></article>
    </div>
  </Section>
}
