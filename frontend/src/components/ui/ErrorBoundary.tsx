import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { BioButton } from './BioButton';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message || 'Unexpected rendering error.' };
  }

  componentDidCatch(error: Error) {
    console.error('TidalTrees ErrorBoundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-abyss px-6 text-center">
          <div className="bio-glass max-w-md rounded-md p-8 border border-[#b42318]/35">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#f7e7e4] text-[#b42318]">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h1 className="text-xl font-semibold text-ink-primary">Telemetry view interrupted</h1>
            <p className="mt-2 text-sm text-ink-secondary">{this.state.message}</p>
            <BioButton
              className="mt-6"
              leftIcon={<RotateCcw className="h-4 w-4" />}
              onClick={() => window.location.reload()}
            >
              Reload workspace
            </BioButton>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
