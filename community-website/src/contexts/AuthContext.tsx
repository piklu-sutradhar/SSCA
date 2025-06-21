import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { AuthState } from '../types';
import authService from '../services/api/authService';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAdmin: () => boolean;
  isInitialized: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
const [state, setState] = useState<AuthState>({
  user: authService.getCurrentUser(),
  isLoading: true,
  error: null,
});
const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const user = authService.getCurrentUser();
    if (user) {
      setState(prev => ({ ...prev, user, isLoading: false }));
    } else {
      setState(prev => ({ ...prev, isLoading: false }));
    }
    setIsInitialized(true);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    try {
      const response = await authService.login({ email, password });
      if (response.success && response.data) {
        setState({ user: response.data, isLoading: false, error: null });
        return true;
      } else {
        setState(prev => ({
          ...prev,
          isLoading: false,
          error: response.error?.message || 'Login failed'
        }));
        return false;
      }
    } catch {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: 'An unexpected error occurred'
      }));
      return false;
    }
  };

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    try {
      const response = await authService.register({ name, email, password });
      if (response.success && response.data) {
        setState({ user: response.data, isLoading: false, error: null });
        return true;
      } else {
        setState(prev => ({
          ...prev,
          isLoading: false,
          error: response.error?.message || 'Registration failed'
        }));
        return false;
      }
    } catch {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: 'An unexpected error occurred'
      }));
      return false;
    }
  };

  const logout = () => {
    authService.logout();
    setState({ user: null, isLoading: false, error: null });
  };

  const value = {
    ...state,
    login,
    register,
    logout,
    isAdmin: () => {
      const user = authService.getCurrentUser();
      return user?.role === 'admin';
    },
    isInitialized,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
