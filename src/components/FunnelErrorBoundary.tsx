// src/components/FunnelErrorBoundary.tsx
import { Component, type ErrorInfo, type ReactNode } from 'react';
import { COMPANY_INFO } from '../config/offerVariants';

interface FunnelErrorBoundaryProps {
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
      return (
        <div role="alert" className="max-w-3xl mx-auto my-10 p-6 bg-white border-2 border-slate-900">
          <h2 className="text-xl font-extrabold text-slate-900 mb-2">
            Interactive Form Temporarily Unavailable
          </h2>
          <p className="text-sm text-slate-700 mb-4">
            Our online eligibility tool encountered a display error. You can still claim your free 48-hour SEAI &amp; LiDAR roof assessment immediately by calling our Dublin engineering desk:
          </p>
          <a
            href={COMPANY_INFO.phoneHref}
            className="inline-flex items-center justify-center min-h-[52px] px-6 bg-orange-600 text-white font-extrabold border-2 border-slate-900"
          >
            Call Now: {COMPANY_INFO.phoneDisplay}
          </a>
        </div>
      );
    }
    return this.props.children;
  }
}