import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  Input,
  Button,
  Title2,
  makeStyles,
  tokens,
  Label,
  Text
} from '@fluentui/react-components';
import { useAuth } from '../contexts/AuthContext';

const useStyles = makeStyles({
  root: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 'calc(100vh - 200px)',
    padding: '20px',
  },
  card: {
    width: '100%',
    maxWidth: '400px',
    padding: '2rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  error: {
    color: tokens.colorPaletteRedForeground1,
    marginTop: '0.5rem',
  },
  registerLink: {
    marginTop: '1rem',
    textAlign: 'center',
  }
});

const Login = () => {
  const styles = useStyles();
  const navigate = useNavigate();
  const { login, error, isLoading } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

    const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await login(formData.email, formData.password);
    if (success) {
      navigate('/admin');
    }
  };

  return (
    <div className={styles.root}>
      <Card className={styles.card}>
        <form onSubmit={handleSubmit} className={styles.form}>
          <Title2 align="center">Admin Portal</Title2>
          <Text align="center" style={{ marginBottom: '1rem', color: 'rgba(255, 255, 255, 0.7)' }}>
            Sign in to manage website content
          </Text>
          
          <div className={styles.field}>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.field}>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {error && <Text className={styles.error}>{error}</Text>}

          <Button
            type="submit"
            appearance="primary"
            disabled={isLoading}
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </Button>

          <Text align="center" style={{ marginTop: '1rem', color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.9em' }}>
            This portal is restricted to administrators only
          </Text>
        </form>
      </Card>
    </div>
  );
};

export default Login;
