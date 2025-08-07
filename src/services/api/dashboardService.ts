import type { DashboardData, ApiResponse, TimeRange, DateRange } from '../../types';
import axiosConfig from './axiosConfig';
class DashboardService {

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
      const url = `/dashboard${queryString ? `?${queryString}` : ''}`;

      const response = await axiosConfig.get<ApiResponse<DashboardData>>(url);
      return response.data;
    } catch (error) {
      return {
        success: false,
        error: { message: error instanceof Error ? error.message : 'Failed to fetch dashboard data' },
      };
    }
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
