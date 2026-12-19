import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props { children: ReactNode }
interface State { failed: boolean }

/** A transient route chunk failure must not blank the site navigation. */
export class RouteErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Do not forward route content or error details to an external tracker.
  }

  render() {
    if (this.state.failed) {
      return (
        <section className="route-loading" role="alert">
          <div>
            <h1>Unable to load this page</h1>
            <p>Your connection or a site update may have interrupted the download.</p>
            <button type="button" className="button-primary" onClick={() => window.location.reload()}>
              Reload page
            </button>
          </div>
        </section>
      );
    }
    return this.props.children;
  }
}
