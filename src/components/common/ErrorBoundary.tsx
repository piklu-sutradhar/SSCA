import React from 'react';
import {
  makeStyles,
  Title1,
  Text,
  Button,
  Card,
  tokens,
} from '@fluentui/react-components';
import { ErrorCircleRegular } from '@fluentui/react-icons';

const useStyles = makeStyles({
  root: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem',
    height: '100%',
    minHeight: '400px',
  },
  card: {
    padding: '2rem',
    textAlign: 'center',
    maxWidth: '500px',
  },
  icon: {
    fontSize: '48px',
    color: tokens.colorPaletteRedForeground1,
    marginBottom: '1rem',
  },
  error: {
    color: tokens.colorPaletteRedForeground1,
    marginTop: '1rem',
    padding: '1rem',
    backgroundColor: tokens.colorPaletteRedBackground1,
    borderRadius: tokens.borderRadiusMedium,
  },
  actions: {
    marginTop: '2rem',
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
  },
});

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // You can log the error to an error reporting service here
    console.error('Error caught by error boundary:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return <ErrorDisplay error={this.state.error} onReload={this.handleReload} onGoHome={this.handleGoHome} />;
    }

    return this.props.children;
  }
}

interface ErrorDisplayProps {
  error: Error | null;
  onReload: () => void;
  onGoHome: () => void;
}

const ErrorDisplay = ({ error, onReload, onGoHome }: ErrorDisplayProps) => {
  const styles = useStyles();

  return (
    <div className={styles.root}>
      <Card className={styles.card}>
        <ErrorCircleRegular className={styles.icon} />
        <Title1>Something went wrong</Title1>
        <Text>We're sorry, but something unexpected happened.</Text>
        
        {error && (
          <div className={styles.error}>
            <Text>{error.message}</Text>
          </div>
        )}

        <div className={styles.actions}>
          <Button appearance="primary" onClick={onReload}>
            Reload Page
          </Button>
          <Button appearance="secondary" onClick={onGoHome}>
            Go to Homepage
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default ErrorBoundary;
