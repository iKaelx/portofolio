import { Component, type ErrorInfo, type ReactNode } from 'react'

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(error: Error, info: ErrorInfo) { console.error(error, info) }
  render() {
    if (this.state.failed) return <main className="container section"><h1>Something went wrong.</h1><p>The portfolio could not be rendered. Please refresh.</p></main>
    return this.props.children
  }
}
