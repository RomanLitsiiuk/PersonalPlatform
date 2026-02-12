import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Container, Title, Message, RetryButton } from './ErrorBoundary.styles';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

/**
 * Error boundary - catches React tree errors and shows fallback UI
 * Prevents full app crash on component errors
 */
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    this.props.onError?.(error, errorInfo);
    if (import.meta.env.DEV) {
      console.error('ErrorBoundary caught:', error, errorInfo);
    }
  }

  handleRetry = (): void => {
    this.setState({ hasError: false, error: null });
  };

  render(): ReactNode {
    if (this.state.hasError && this.state.error) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <Container role="alert">
          <Title>Something went wrong</Title>
          <Message>{this.state.error.message}</Message>
          <RetryButton type="button" onClick={this.handleRetry}>
            Try again
          </RetryButton>
        </Container>
      );
    }

    return this.props.children;
  }
}
