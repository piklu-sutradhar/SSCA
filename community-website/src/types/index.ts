import type { 
  Chart,
  ChartData,
  ChartTypeRegistry,
  ChartDataset,
  ChartOptions as BaseChartOptions,
  DefaultDataPoint
} from 'chart.js';

export type ChartType = keyof ChartTypeRegistry;

// User types
export interface User {
  _id: string;
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  isActive: boolean;
  token?: string;
}

// Auth types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData extends LoginCredentials {
  name: string;
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
}

export interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  logout: () => void;
}

// Event types
export interface EventAttendee {
  _id: string;
  eventId: string | { _id: string; title: string; date: string };
  event?: {
    title: string;
    date: string;
  };
  name: string;
  email: string;
  phone?: string;
  numberOfAttendees: number;
  attendeeNames: string[];
  registeredAt?: string;
}

export interface EventRegistration {
  name: string;
  email: string;
  phone: string;
  numberOfAttendees: number;
  attendeeNames: string[];
  registeredAt?: string;
}

export interface Event {
  _id: string;
  id: string;
  title: string;
  date: string;
  description: string;
  location: string;
  organizer: string;
  participants: string[];
  imageUrl: string;
  registrations?: EventRegistration[];
}

export interface EventFormData {
  title: string;
  date: string;
  description: string;
  location: string;
  imageUrl: string;
}

// API types
export interface ApiError {
  message: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
}

// Dashboard types
export interface Activity {
  id: string;
  type: 'user' | 'event';
  action: string;
  subject: string;
  timestamp: string;
  isNew?: boolean;
}

export type TimeRange = 'last7days' | 'last30days' | 'last90days' | 'custom';

export interface DateRange {
  startDate?: string;
  endDate?: string;
}

export interface DashboardData {
  totalUsers: number;
  activeUsers: number;
  totalEvents: number;
  upcomingEvents: number;
  userGrowth: number;
  eventGrowth: number;
  userTrends: {
    labels: string[];
    values: number[];
  };
  eventParticipation: {
    labels: string[];
    attendees: number[];
    registrations: number[];
  };
  recentActivity: Activity[];
}

// Chart types
export interface TooltipConfig {
  enabled?: boolean;
  mode?: 'index' | 'dataset' | 'point' | 'nearest' | 'x' | 'y';
  intersect?: boolean;
  animation?: {
    duration?: number;
  };
}

export interface LegendConfig {
  position?: 'top' | 'bottom' | 'left' | 'right';
  display?: boolean;
  labels?: {
    font?: {
      family?: string;
    };
  };
}

export interface ZoomPluginOptions {
  pan?: {
    enabled?: boolean;
    mode?: 'x' | 'y' | 'xy';
    modifierKey?: 'ctrl' | 'alt' | 'shift' | 'meta';
  };
  zoom?: {
    wheel?: {
      enabled?: boolean;
    };
    pinch?: {
      enabled?: boolean;
    };
    mode?: 'x' | 'y' | 'xy';
  };
}

export interface ChartPlugins {
  tooltip?: TooltipConfig;
  legend?: LegendConfig;
  zoom?: ZoomPluginOptions;
}

export interface DrilldownConfig {
  labels: string[];
  data: number[];
  backgroundColor?: string | string[];
  borderColor?: string | string[];
}

// Export ChartData type but keep TypeScript happy with the Chart.js types
export type {
  ChartData,
  ChartType as ChartJSType,
  ChartDataset,
  BaseChartOptions as ChartOptions
};

// Define the extended dataset type with drilldown support
export type ExtendedChartDataset<TType extends ChartType = ChartType> = 
  ChartDataset<TType, DefaultDataPoint<TType>> & {
    drilldown?: DrilldownConfig;
  };

// Define the dashboard chart data type
export interface DashboardChartData<TType extends ChartType = ChartType> {
  labels?: string[];
  datasets: ExtendedChartDataset<TType>[];
}

export interface ChartElement {
  element: {
    $context: {
      chart: Chart;
      datasetIndex: number;
      index: number;
    };
  };
  datasetIndex: number;
  index: number;
}

export type ChartClickHandler = (event: unknown, elements: ChartElement[]) => void;

// Form types
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// Gallery types
// Type for imported images in Vite
type ImportedImage = string;

export interface GalleryImage {
  id: string;
  imageUrl: ImportedImage;
  title?: string;
  description?: string;
  date: string;
}

export interface GalleryAlbum {
  id: string;
  title: string;
  description: string;
  coverImage: ImportedImage;
  date: string;
  images: GalleryImage[];
}

// Chart extension types
export type ExtendedChart = Chart;
