import { Component, type ErrorInfo, type ReactNode } from 'react';
import type { PresetConfig } from '../config/offerVariants';

interface FunnelErrorBoundaryProps {
  preset: PresetConfig;
  children: ReactNode;
}

interface FunnelErrorBoundaryState {
  hasError: boolean;
}

export default class FunnelErrorBoundary extends Component<
  FunnelErrorBoundaryProps,
  FunnelErrorBoundaryState
> {
  constructor(props: FunnelErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): FunnelErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(error: Error, info: ErrorInfo): void {
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      navigator.sendBeacon(
        '/api/lead-capture?event=client_error',
        JSON.stringify({
          type: 'CLIENT_RENDER_ERROR',
          message: error.message || 'Unknown UI error',
          stack: info.componentStack?.slice(0, 500)
        })
      );
    }
  }

  override render(): ReactNode {
    if (this.state.hasError) {
      const { preset } = this.props;
      return (
        <div role="alert" className="max-w-3xl mx-auto my-10 p-6 bg-white border-2 border-slate-900">
          <h2 className="text-xl font-extrabold text-slate-900 mb-2">
            {preset.funnel.boundaryTitle}
          </h2>
          <p className="text-sm text-slate-700 mb-4">{preset.funnel.boundaryBody}</p>
          <a
            href={preset.company.phoneHref}
            style={{ backgroundColor: 'var(--theme-accent)' }}
            className="inline-flex items-center justify-center min-h-[52px] px-6 text-white font-extrabold border-2 border-slate-900"
          >
            {preset.funnel.boundaryCta} {preset.company.phoneDisplay}
          </a>
        </div>
      );
    }
    return this.props.children;
  }
}
