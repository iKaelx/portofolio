export type SkillGroup = { title: string; skills: { name: string; color: string }[] }
export const skillGroups: SkillGroup[] = [
  { title: 'AI & Data', skills: [
    { name: 'Python', color: '#3776ab' }, { name: 'PyTorch', color: '#ee4c2c' },
    { name: 'TensorFlow', color: '#ff6f00' }, { name: 'scikit-learn', color: '#f89939' },
    { name: 'NumPy', color: '#4d77cf' }, { name: 'Pandas', color: '#8a6bb2' },
    { name: 'Matplotlib', color: '#67a6a0' }, { name: 'LangChain', color: '#f5b942' },
    { name: 'LangGraph', color: '#7eb6ff' }, { name: 'MLflow', color: '#0194e2' },
  ] },
  { title: 'Backend & DB', skills: [
    { name: 'Go', color: '#00acd7' }, { name: 'Flask', color: '#e8e4da' },
    { name: 'Node.js', color: '#68a063' }, { name: 'PostgreSQL', color: '#336791' },
    { name: 'SQLite', color: '#0f80cc' }, { name: 'MySQL', color: '#4479a1' },
    { name: 'MongoDB', color: '#47a248' }, { name: 'Docker', color: '#2496ed' }, { name: 'JWT', color: '#d63aff' },
  ] },
  { title: 'Frontend & Tools', skills: [
    { name: 'JavaScript', color: '#f7df1e' }, { name: 'React', color: '#61dafb' },
    { name: 'HTML5', color: '#e34f26' }, { name: 'Bootstrap', color: '#7952b3' },
    { name: 'C', color: '#a8b9cc' }, { name: 'Git', color: '#f05032' },
    { name: 'GitHub', color: '#8b949e' }, { name: 'Canva', color: '#00c4cc' }, { name: 'Adobe', color: '#ff0000' },
  ] },
]
