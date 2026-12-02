import { useEffect, useState, type MouseEvent } from 'react'
import { ExternalLink } from 'lucide-react'
import { BrandIcon } from '@/components/ui/BrandIcon'
import { motion } from 'framer-motion'
import { Section } from '@/components/ui/Section'
import { Modal } from '@/components/ui/Modal'
import { projects, type Project } from '@/data/projects'

type Repo = { name: string; description: string | null; language: string | null; stargazers_count: number; updated_at: string; html_url: string }
export function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState<Project | null>(null)
  const [repos, setRepos] = useState<Repo[]>([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    fetch('https://api.github.com/users/iKaelx/repos?sort=updated&per_page=6')
      .then((res) => res.ok ? res.json() : Promise.reject(new Error()))
      .then((data: Repo[]) => setRepos(data))
      .catch(() => setRepos([]))
      .finally(() => setLoading(false))
  }, [])
  const filters = ['All', 'AI & ML', 'LLM Agents', 'Backend', 'Web']
  const visible = projects.filter((project) => filter === 'All' || project.category === filter)
  const tilt = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    event.currentTarget.style.setProperty('--spot-x', `${x * 100}%`)
    event.currentTarget.style.setProperty('--spot-y', `${y * 100}%`)
    event.currentTarget.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 6}deg)`
  }
  return <Section id="projects" label="// 02 · projects" title="Selected work">
    <div className="filter-row" aria-label="Filter projects">{filters.map((name) => <button key={name} className={filter === name ? 'filter active' : 'filter'} onClick={() => setFilter(name)} aria-pressed={filter === name}>{name}</button>)}</div>
    <motion.div layout className="project-grid">
      {visible.map((project, index) => <motion.article layout key={project.title} className={`project-card ${index === 0 ? 'project-large' : ''}`} onMouseMove={tilt} onMouseLeave={(event) => { event.currentTarget.style.transform = ''; event.currentTarget.style.removeProperty('--spot-x') }} onClick={() => setSelected(project)} onKeyDown={(event) => event.key === 'Enter' && setSelected(project)} tabIndex={0} aria-label={`Open case study for ${project.title}`}>
        <div className={`project-cover project-cover-${index}`}>
          <span className="project-index mono">0{index + 1}</span>
          <div className="project-art" aria-hidden="true">
            {index === 0 && <><span className="orbit orbit-a" /><span className="orbit orbit-b" /><span className="art-node node-a" /><span className="art-node node-b" /><span className="art-node node-c" /></>}
            {index === 1 && <><span className="scanline" /><span className="metric-line line-a" /><span className="metric-line line-b" /><span className="metric-line line-c" /></>}
            {index === 2 && <><span className="api-path path-a" /><span className="api-path path-b" /><span className="api-point point-a" /><span className="api-point point-b" /><span className="api-point point-c" /></>}
          </div>
        </div>
        <div className="project-content"><h3>{project.title}</h3><p>{project.pitch}</p><div className="project-tags">{project.stack.map((tag) => <span className="mono" key={tag}>{tag}</span>)}</div><div className="project-metrics">{project.metrics.map((metric) => <strong key={metric}>{metric}</strong>)}</div></div>
      </motion.article>)}
    </motion.div>
    <div className="github-list">
      <h3>More on GitHub</h3>
      {loading ? <div className="repo-skeletons">{[0,1,2].map((value) => <div key={value} />)}</div> : repos.length ? repos.map((repo) => <a key={repo.name} href={repo.html_url} target="_blank" rel="noreferrer" className="repo-row"><div><strong>{repo.name}</strong><p>{repo.description || 'Public repository'}</p></div><span className="mono"><i />{repo.language || 'Code'}</span><span className="mono">★ {repo.stargazers_count}</span><span className="mono">{new Date(repo.updated_at).toLocaleDateString()}</span></a>) : <p className="fallback">The GitHub list is temporarily unavailable. Explore my repositories on <a href="https://github.com/iKaelx" target="_blank" rel="noreferrer">GitHub</a>.</p>}
    </div>
    <Modal open={!!selected} title={selected?.title || 'Project case study'} onClose={() => setSelected(null)}>
      {selected && <div className="case-study"><p className="section-label mono">// case study</p><h2>{selected.title}</h2><div className="case-grid"><article><h3>Problem</h3><p>{selected.problem}</p></article><article><h3>Approach</h3><p>{selected.approach}</p></article><article><h3>Stack</h3><p>{selected.stack.join(' · ')}</p></article><article><h3>Results</h3><p>{selected.metrics.join(' · ')}</p></article><article><h3>What I'd do next</h3><p>{selected.next}</p></article></div><div className="case-links"><a href={selected.repoUrl} target="_blank" rel="noreferrer"><BrandIcon brand="github" width={16} height={16} /> Repository</a><a href={selected.demoUrl} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Live demo</a></div></div>}
    </Modal>
  </Section>
}
