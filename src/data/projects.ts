export type Project = {
  title: string; pitch: string; category: 'AI & ML' | 'LLM Agents' | 'Backend' | 'Web';
  problem: string; approach: string; stack: string[]; metrics: string[];
  repoUrl: string; demoUrl: string; cover: string; featured: boolean; next: string;
}

export const projects: Project[] = [
  {
    // TODO: replace with real project
    title: 'Atlas Reasoning Agent', pitch: 'An agent that breaks complex research questions into evidence-backed plans.',
    category: 'LLM Agents', problem: 'Research workflows lose context when answers require multiple sources.',
    approach: 'Built a LangGraph workflow with retrieval, verification, and structured report generation.',
    stack: ['LangGraph', 'Python', 'PostgreSQL'], metrics: ['3-step planning', 'Verifiable sources'], featured: true,
    repoUrl: 'https://github.com/iKaelx', demoUrl: '#contact', cover: '', next: 'Add live source quality scoring.',
  },
  {
    // TODO: replace with real project
    title: 'VisionBench', pitch: 'A practical image-classification benchmarking workspace.',
    category: 'AI & ML', problem: 'Comparing model variants lacked a repeatable, transparent experiment flow.',
    approach: 'Tracked PyTorch experiments, metrics, and model artifacts with MLflow.',
    stack: ['PyTorch', 'MLflow', 'Python'], metrics: ['92% accuracy', '14 experiments'], featured: true,
    repoUrl: 'https://github.com/iKaelx', demoUrl: '#contact', cover: '', next: 'Add confusion-matrix slices.',
  },
  {
    // TODO: replace with real project
    title: 'Signal API', pitch: 'A typed Go service for real-time portfolio and system telemetry.',
    category: 'Backend', problem: 'Small teams need simple, observable APIs without infrastructure overhead.',
    approach: 'Designed REST endpoints, JWT authentication, migrations, and Docker deployment.',
    stack: ['Go', 'PostgreSQL', 'Docker'], metrics: ['<40ms p95', 'JWT secured'], featured: true,
    repoUrl: 'https://github.com/iKaelx', demoUrl: '#contact', cover: '', next: 'Publish the OpenTelemetry dashboard.',
  },
]
