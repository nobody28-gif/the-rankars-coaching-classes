import { Component, type ErrorInfo, type ReactNode } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
  onResetHome?: () => void
}

interface ErrorBoundaryState {
  hasError: boolean
}

export default class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Handled gracefully with fallback UI
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="max-w-xl mx-auto my-16 p-8 bg-white border border-blue-900/15 rounded-2xl text-center space-y-4 shadow-sm">
          <h2 className="font-display text-2xl font-bold text-[#1E3A8A]">
            Something went wrong loading this section
          </h2>
          <p className="text-sm text-slate-600">
            Click below to return to the Home page.
          </p>
          <button
            type="button"
            onClick={() => {
              this.setState({ hasError: false })
              this.props.onResetHome?.()
            }}
            className="px-5 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-sm font-bold hover:bg-[#2563EB] transition-colors cursor-pointer"
          >
            Back to Home
          </button>
        </div>
      )
    }

    return this.props.children
  }
}

