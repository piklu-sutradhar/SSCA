import type { LoginCredentials, User, ApiResponse } from '../../types';
import type { AxiosError } from 'axios';
import axiosInstance from './axiosConfig';

interface ErrorResponse {
  message: string;
  status?: number;
}

export const authService = {
login: async (credentials: LoginCredentials): Promise<ApiResponse<User>> => {
    try {
      const response = await axiosInstance.post<ApiResponse<User>>('/users/login', credentials);
      console.log('Login response:', response.data);
      
      if (!response.data.success || !response.data.data) {
        return {
          success: false,
          error: { message: 'Invalid credentials' }
        };
      }

      const user = response.data.data;
      if (user.role !== 'admin') {
        return {
          success: false,
          error: { message: 'Access denied. Admin access only.' }
        };
      }

      if (user.token) {
        localStorage.setItem('token', user.token);
        localStorage.setItem('user', JSON.stringify(user));
      }
      
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;
      return {
        success: false,
        error: {
          message: axiosError.response?.data?.message || 'An error occurred during login'
        }
      };
    }
  },

  register: async (userData: LoginCredentials & { name: string }): Promise<ApiResponse<User>> => {
    try {
      const response = await axiosInstance.post<ApiResponse<User>>('/users/register', userData);
      if (response.data.data?.token) {
        localStorage.setItem('token', response.data.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.data));
      }
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;
      return {
        success: false,
        error: {
          message: axiosError.response?.data?.message || 'An error occurred during registration'
        }
      };
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/admin/login';
  },

  getCurrentUser: (): User | null => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch {
        return null;
      }
    }
    return null;
  },

  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('token');
  },

  isAdmin: (): boolean => {
    const user = authService.getCurrentUser();
    return user?.role === 'admin';
  }
};

export default authService;
