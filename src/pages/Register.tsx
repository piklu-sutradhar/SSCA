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
  loginLink: {
    marginTop: '1rem',
    textAlign: 'center',
  }
});

const Register = () => {
  const styles = useStyles();
  const navigate = useNavigate();
  const { register, error, isLoading } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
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
    if (formData.password !== formData.confirmPassword) {
      // Handle password mismatch error
      return;
    }
    const success = await register(formData.name, formData.email, formData.password);
    if (success) {
      navigate('/');
    }
  };

  return (
    <div className={styles.root}>
      <Card className={styles.card}>
        <form onSubmit={handleSubmit} className={styles.form}>
          <Title2 align="center">Register</Title2>
          
          <div className={styles.field}>
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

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

          <div className={styles.field}>
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <Input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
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
            {isLoading ? 'Registering...' : 'Register'}
          </Button>

          <Text className={styles.loginLink}>
            Already have an account?{' '}
            <Button
              appearance="subtle"
              onClick={() => navigate('/login')}
            >
              Login here
            </Button>
          </Text>
        </form>
      </Card>
    </div>
  );
};

export default Register;
