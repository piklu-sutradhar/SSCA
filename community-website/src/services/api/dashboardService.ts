import type { DashboardData, ApiResponse, TimeRange, DateRange } from '../../types';
import axiosConfig from './axiosConfig';
import dashboardWS from '../websocket/dashboardWebSocket';

class DashboardService {
  private isSubscribed = false;
  private updateHandlers: Set<(data: DashboardData) => void> = new Set();

  async getDashboardData(timeRange?: TimeRange, dateRange?: DateRange): Promise<ApiResponse<DashboardData>> {
    try {
      const params = new URLSearchParams();
      
      if (timeRange && timeRange !== 'custom') {
        params.append('timeRange', timeRange);
      }

      if (timeRange === 'custom' && dateRange) {
        if (dateRange.startDate) {
          params.append('startDate', dateRange.startDate);
        }
        if (dateRange.endDate) {
          params.append('endDate', dateRange.endDate);
        }
      }

      const queryString = params.toString();
      const url = `/api/dashboard${queryString ? `?${queryString}` : ''}`;

      const response = await axiosConfig.get<ApiResponse<DashboardData>>(url);
      return response.data;
    } catch (error) {
      return {
        success: false,
        error: { message: error instanceof Error ? error.message : 'Failed to fetch dashboard data' },
      };
    }
  }

  subscribeToUpdates(handler: (data: DashboardData) => void): () => void {
    if (!this.isSubscribed) {
      dashboardWS.connect();
      this.isSubscribed = true;
    }

    this.updateHandlers.add(handler);
    
    // Add date range parameters to WebSocket connection
    dashboardWS.addMessageHandler((message) => {
      if (message.type === 'stats' && message.data) {
        const dashboardData = message.data as DashboardData;
        this.updateHandlers.forEach((h) => h(dashboardData));
      }
    });

    // Return unsubscribe function
    return () => {
      this.updateHandlers.delete(handler);
      if (this.updateHandlers.size === 0) {
        dashboardWS.disconnect();
        this.isSubscribed = false;
      }
    };
  }

  // Helper method to calculate date range based on timeRange
  getDateRangeFromTimeRange(timeRange: TimeRange): DateRange {
    const endDate = new Date();
    const startDate = new Date();

    switch (timeRange) {
      case 'last7days':
        startDate.setDate(endDate.getDate() - 7);
        break;
      case 'last30days':
        startDate.setDate(endDate.getDate() - 30);
        break;
      case 'last90days':
        startDate.setDate(endDate.getDate() - 90);
        break;
      default:
        return {};
    }

    return {
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0],
    };
  }
}

export const dashboardService = new DashboardService();
