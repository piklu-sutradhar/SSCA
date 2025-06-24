import type { Event, EventFormData, ApiResponse } from '../../types';
import type { AxiosError } from 'axios';
import axiosInstance from './axiosConfig';

interface ErrorResponse {
  message: string;
  status?: number;
}

export const eventService = {
  getAllEvents: async (): Promise<ApiResponse<Event[]>> => {
    try {
      const response = await axiosInstance.get<Event[]>('/events');
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;
      return {
        success: false,
        error: {
          message: axiosError.response?.data?.message || 'Failed to fetch events'
        }
      };
    }
  },

  getEventById: async (id: string): Promise<ApiResponse<Event>> => {
    try {
      const response = await axiosInstance.get<ApiResponse<Event>>(`/events/${id}`);
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;
      return {
        success: false,
        error: {
          message: axiosError.response?.data?.message || 'Failed to fetch event'
        }
      };
    }
  },

  createEvent: async (eventData: EventFormData): Promise<ApiResponse<Event>> => {
    try {
      const response = await axiosInstance.post<Event>('/events', eventData);
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;
      return {
        success: false,
        error: {
          message: axiosError.response?.data?.message || 'Failed to create event'
        }
      };
    }
  },

  updateEvent: async (id: string, eventData: Partial<EventFormData>): Promise<ApiResponse<Event>> => {
    try {
      const response = await axiosInstance.put<Event>(`/events/${id}`, eventData);
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;
      return {
        success: false,
        error: {
          message: axiosError.response?.data?.message || 'Failed to update event'
        }
      };
    }
  },

  deleteEvent: async (id: string): Promise<ApiResponse<void>> => {
    try {
      await axiosInstance.delete(`/events/${id}`);
      return {
        success: true,
        data: undefined
      };
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;
      return {
        success: false,
        error: {
          message: axiosError.response?.data?.message || 'Failed to delete event'
        }
      };
    }
  },

  registerForEvent: async (eventId: string, registration: { name: string; email: string }): Promise<ApiResponse<void>> => {
    try {
      const response = await axiosInstance.post(`/events/${eventId}/register`, registration);
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;
      return {
        success: false,
        error: {
          message: axiosError.response?.data?.message || 'Failed to register for event'
        }
      };
    }
  }
};

export default eventService;
