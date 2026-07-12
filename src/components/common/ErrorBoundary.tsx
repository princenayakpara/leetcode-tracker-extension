import { Component, type ErrorInfo, type ReactNode } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

/** Catches render crashes anywhere below it and shows a recoverable fallback instead of
 *  a blank white screen / React's dev error overlay. React error boundaries require a
 *  class component — there's no hooks equivalent. */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Unhandled render error:', error, info.componentStack)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-difficulty-hard/30 bg-difficulty-hard/10 py-20 text-center">
          <p className="text-base font-semibold text-difficulty-hard">Something went wrong</p>
          <p className="max-w-sm text-sm text-difficulty-hard/80">
            This page hit an unexpected error. Reloading usually fixes it.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-bg hover:bg-accent-hover"
          >
            Reload page
          </button>
        </div>
      )
    }

    return this.props.children
  }
}
