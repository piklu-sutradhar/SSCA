import type { Event, EventFormData, ApiResponse, EventAttendee } from '../../types';
import type { AxiosError } from 'axios';
import axiosInstance from './axiosConfig';

interface ErrorResponse {
  message: string;
  status?: number;
}

export const eventService = {
  getAllEvents: async (): Promise<ApiResponse<Event[]>> => {
    try {
      const response = await axiosInstance.get<ApiResponse<Event[]>>('/events');
      return response.data;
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
      const response = await axiosInstance.post<ApiResponse<Event>>('/events', eventData);
      return response.data;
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
      const response = await axiosInstance.put<ApiResponse<Event>>(`/events/${id}`, eventData);
      return response.data;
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
      await axiosInstance.delete<ApiResponse<void>>(`/events/${id}`);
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

  registerForEvent: async (eventId: string, registration: { 
    name: string; 
    email: string;
    phone: string;
    numberOfAttendees: number;
    attendeeNames: string[];
  }): Promise<ApiResponse<void>> => {
    try {
      const response = await axiosInstance.post<ApiResponse<void>>(`/events/${eventId}/register`, registration);
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;
      return {
        success: false,
        error: {
          message: axiosError.response?.data?.message || 'Failed to register for event'
        }
      };
    }
  },

  getEventAttendees: async (eventId: string): Promise<ApiResponse<EventAttendee[]>> => {
    try {
      const response = await axiosInstance.get<ApiResponse<EventAttendee[]>>(`/events/${eventId}/attendees`);
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;
      return {
        success: false,
        error: {
          message: axiosError.response?.data?.message || 'Failed to fetch event attendees'
        }
      };
    }
  },

  getAllEventAttendees: async (): Promise<ApiResponse<EventAttendee[]>> => {
    try {
      const response = await axiosInstance.get<ApiResponse<EventAttendee[]>>('/events/attendees');
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;
      return {
        success: false,
        error: {
          message: axiosError.response?.data?.message || 'Failed to fetch all event attendees'
        }
      };
    }
  }
};

export default eventService;
