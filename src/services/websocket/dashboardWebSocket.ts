export interface DashboardMessage {
  type: 'stats' | 'activity';
  data: unknown;
}

type MessageHandler = (data: DashboardMessage) => void;

export class DashboardWebSocket {
  private ws: WebSocket | null = null;
  private messageHandlers: Set<MessageHandler> = new Set();
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 1000; // Start with 1 second
  private readonly baseReconnectDelay = 1000;
  private readonly url: string;
  private isConnecting = false;
  private isConnected = false;
  private reconnectTimeoutId: number | null = null;

  constructor(url: string) {
    this.url = url;
  }

  connect(): void {
    // Prevent multiple simultaneous connection attempts
    if (this.isConnecting || this.isConnected) {
      return;
    }

    this.isConnecting = true;

    try {
      this.ws = new WebSocket(this.url);

      this.ws.onopen = () => {
        console.log('WebSocket connected');
        this.isConnecting = false;
        this.isConnected = true;
        this.reconnectAttempts = 0;
        this.reconnectDelay = this.baseReconnectDelay;
        
        // Clear any pending reconnection attempts
        if (this.reconnectTimeoutId) {
          clearTimeout(this.reconnectTimeoutId);
          this.reconnectTimeoutId = null;
        }
      };

      this.ws.onmessage = (event: MessageEvent) => {
        try {
          const data = JSON.parse(event.data) as DashboardMessage;
          this.messageHandlers.forEach(handler => handler(data));
        } catch (error) {
          console.error('Failed to parse WebSocket message:', error);
        }
      };

      this.ws.onclose = (event: CloseEvent) => {
        console.log('WebSocket disconnected', { code: event.code, reason: event.reason });
        this.isConnecting = false;
        this.isConnected = false;
        
        // Only attempt reconnection if the close wasn't intentional (code 1000)
        if (event.code !== 1000) {
          this.handleReconnect();
        }
      };

      this.ws.onerror = (error: Event) => {
        console.error('WebSocket error:', error);
        this.isConnecting = false;
        this.isConnected = false;
      };

    } catch (error) {
      console.error('Failed to create WebSocket connection:', error);
      this.isConnecting = false;
      this.isConnected = false;
      this.handleReconnect();
    }
  }

  private handleReconnect(): void {
    // Clear any existing reconnection timeout
    if (this.reconnectTimeoutId) {
      clearTimeout(this.reconnectTimeoutId);
      this.reconnectTimeoutId = null;
    }

    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      console.log(`Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts}) in ${this.reconnectDelay}ms...`);
      
      this.reconnectTimeoutId = window.setTimeout(() => {
        this.reconnectTimeoutId = null;
        this.connect();
        // Exponential backoff with jitter
        this.reconnectDelay = Math.min(this.reconnectDelay * 2, 30000); // Cap at 30 seconds
      }, this.reconnectDelay);
    } else {
      console.error('Max reconnection attempts reached. WebSocket will not attempt further reconnections.');
    }
  }

  addMessageHandler(handler: MessageHandler): void {
    this.messageHandlers.add(handler);
  }

  removeMessageHandler(handler: MessageHandler): void {
    this.messageHandlers.delete(handler);
  }

  disconnect(): void {
    // Clear any pending reconnection attempts
    if (this.reconnectTimeoutId) {
      clearTimeout(this.reconnectTimeoutId);
      this.reconnectTimeoutId = null;
    }

    if (this.ws) {
      this.isConnected = false;
      this.isConnecting = false;
      this.ws.close(1000, 'Client disconnecting'); // Normal closure
      this.ws = null;
    }
    this.messageHandlers.clear();
  }

  // Add method to check connection status
  isSocketConnected(): boolean {
    return this.isConnected && this.ws?.readyState === WebSocket.OPEN;
  }

  // Add method to reset reconnection attempts (useful for manual retry)
  resetReconnectionAttempts(): void {
    this.reconnectAttempts = 0;
    this.reconnectDelay = this.baseReconnectDelay;
  }
}

// Create a singleton instance for the dashboard
const dashboardWS = new DashboardWebSocket('ws://localhost:5000/ws/dashboard');

export default dashboardWS;
