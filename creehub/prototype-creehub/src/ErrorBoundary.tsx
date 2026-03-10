import { Component, type ReactNode } from "react"

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  error?: Error
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("App error:", error, info)
  }

  render() {
    if (this.state.hasError && this.state.error) {
      return (
        <div style={{
          padding: 24,
          margin: 20,
          background: "#fef2f2",
          border: "1px solid #dc2626",
          borderRadius: 8,
          color: "#991b1b",
          fontFamily: "sans-serif",
        }}>
          <h2>Something went wrong</h2>
          <pre style={{ overflow: "auto", fontSize: 12 }}>{this.state.error.message}</pre>
          <pre style={{ overflow: "auto", fontSize: 11, marginTop: 8 }}>{this.state.error.stack}</pre>
        </div>
      )
    }
    return this.props.children
  }
}
