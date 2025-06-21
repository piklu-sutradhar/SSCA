import type { User, ApiResponse } from '../../types';
import type { AxiosError } from 'axios';
import axiosInstance from './axiosConfig';

interface UserUpdateData {
  name?: string;
  email?: string;
  role?: 'user' | 'admin';
  isActive?: boolean;
}

interface ErrorResponse {
  message: string;
  status?: number;
}

export const userService = {
  getAllUsers: async (): Promise<ApiResponse<User[]>> => {
    try {
      const response = await axiosInstance.get<ApiResponse<User[]>>('/users');
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;
      return {
        success: false,
        error: {
          message: axiosError.response?.data?.message || 'Failed to fetch users'
        }
      };
    }
  },

  getUserById: async (id: string): Promise<ApiResponse<User>> => {
    try {
      const response = await axiosInstance.get<ApiResponse<User>>(`/users/${id}`);
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;
      return {
        success: false,
        error: {
          message: axiosError.response?.data?.message || 'Failed to fetch user'
        }
      };
    }
  },

  updateUser: async (id: string, userData: UserUpdateData): Promise<ApiResponse<User>> => {
    try {
      const response = await axiosInstance.put<ApiResponse<User>>(`/users/${id}`, userData);
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;
      return {
        success: false,
        error: {
          message: axiosError.response?.data?.message || 'Failed to update user'
        }
      };
    }
  },

  deleteUser: async (id: string): Promise<ApiResponse<void>> => {
    try {
      const response = await axiosInstance.delete<ApiResponse<void>>(`/users/${id}`);
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;
      return {
        success: false,
        error: {
          message: axiosError.response?.data?.message || 'Failed to delete user'
        }
      };
    }
  },

  toggleUserStatus: async (id: string, isActive: boolean): Promise<ApiResponse<User>> => {
    try {
      const response = await axiosInstance.patch<ApiResponse<User>>(`/users/${id}/status`, { isActive });
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;
      return {
        success: false,
        error: {
          message: axiosError.response?.data?.message || 'Failed to update user status'
        }
      };
    }
  },

  updateUserRole: async (id: string, role: 'user' | 'admin'): Promise<ApiResponse<User>> => {
    try {
      const response = await axiosInstance.patch<ApiResponse<User>>(`/users/${id}/role`, { role });
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;
      return {
        success: false,
        error: {
          message: axiosError.response?.data?.message || 'Failed to update user role'
        }
      };
    }
  }
};

export default userService;
