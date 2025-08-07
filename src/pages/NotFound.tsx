import { useNavigate } from 'react-router-dom';
import {
  makeStyles,
  Title1,
  Text,
  Button,
  Card,
  tokens,
} from '@fluentui/react-components';
import { ArrowLeftRegular, HomeRegular } from '@fluentui/react-icons';

const useStyles = makeStyles({
  root: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem',
    minHeight: 'calc(100vh - 200px)',
  },
  card: {
    padding: '3rem',
    textAlign: 'center',
    maxWidth: '600px',
  },
  title: {
    fontSize: '4rem',
    color: tokens.colorBrandForeground1,
    marginBottom: '1rem',
  },
  subtitle: {
    fontSize: tokens.fontSizeBase600,
    marginBottom: '2rem',
  },
  description: {
    color: tokens.colorNeutralForeground2,
    marginBottom: '2rem',
  },
  actions: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
});

const NotFound = () => {
  const styles = useStyles();
  const navigate = useNavigate();

  return (
    <div className={styles.root}>
      <Card className={styles.card}>
        <Title1 className={styles.title}>404</Title1>
        <Text className={styles.subtitle}>Page Not Found</Text>
        <Text className={styles.description}>
          The page you are looking for might have been removed, had its name changed,
          or is temporarily unavailable.
        </Text>
        <div className={styles.actions}>
          <Button
            appearance="primary"
            icon={<HomeRegular />}
            onClick={() => navigate('/')}
          >
            Go to Homepage
          </Button>
          <Button
            appearance="secondary"
            icon={<ArrowLeftRegular />}
            onClick={() => navigate(-1)}
          >
            Go Back
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default NotFound;
