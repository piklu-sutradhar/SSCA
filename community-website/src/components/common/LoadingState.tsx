import { Spinner, Text, makeStyles, tokens } from '@fluentui/react-components';

const useStyles = makeStyles({
  loading: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem',
    gap: '1rem',
  },
  error: {
    color: tokens.colorPaletteRedForeground1,
    textAlign: 'center',
    padding: '1rem',
  },
});

interface LoadingStateProps {
  isLoading?: boolean;
  error?: string;
  children?: React.ReactNode;
}

export const LoadingState = ({ isLoading, error, children }: LoadingStateProps) => {
  const styles = useStyles();

  if (isLoading) {
    return (
      <div className={styles.loading}>
        <Spinner />
        <Text>Loading...</Text>
      </div>
    );
  }

  if (error) {
    return <Text className={styles.error}>{error}</Text>;
  }

  return <>{children}</>;
};

export default LoadingState;
