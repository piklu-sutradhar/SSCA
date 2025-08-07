const WebSocket = require('ws');

class DashboardWebSocketServer {
  constructor(server) {
    this.wss = new WebSocket.Server({ 
      server,
      path: '/ws/dashboard'
    });
    
    this.clients = new Set();
    this.setupWebSocketServer();
  }

  setupWebSocketServer() {
    this.wss.on('connection', (ws, req) => {
      console.log('Dashboard WebSocket client connected from:', req.socket.remoteAddress);
      
      this.clients.add(ws);

      // Send initial connection message
      this.sendToClient(ws, {
        type: 'stats',
        data: { message: 'Connected to dashboard WebSocket' }
      });

      ws.on('message', (message) => {
        try {
          const data = JSON.parse(message);
          console.log('Received message from client:', data);
          // Handle incoming messages if needed
        } catch (error) {
          console.error('Failed to parse WebSocket message:', error);
        }
      });

      ws.on('close', (code, reason) => {
        console.log('Dashboard WebSocket client disconnected:', { code, reason });
        this.clients.delete(ws);
      });

      ws.on('error', (error) => {
        console.error('Dashboard WebSocket error:', error);
        this.clients.delete(ws);
      });

      // Send ping every 30 seconds to keep connection alive
      const pingInterval = setInterval(() => {
        if (ws.readyState === WebSocket.OPEN) {
          ws.ping();
        } else {
          clearInterval(pingInterval);
        }
      }, 30000);

      ws.on('close', () => {
        clearInterval(pingInterval);
      });
    });

    this.wss.on('error', (error) => {
      console.error('WebSocket Server error:', error);
    });
  }

  sendToClient(ws, message) {
    if (ws.readyState === WebSocket.OPEN) {
      try {
        ws.send(JSON.stringify(message));
      } catch (error) {
        console.error('Failed to send message to client:', error);
      }
    }
  }

  broadcast(message) {
    this.clients.forEach(client => {
      this.sendToClient(client, message);
    });
  }

  // Method to broadcast activity updates
  broadcastActivity(activityData) {
    this.broadcast({
      type: 'activity',
      data: activityData
    });
  }

  // Method to broadcast stats updates
  broadcastStats(statsData) {
    this.broadcast({
      type: 'stats',
      data: statsData
    });
  }

  // Get number of connected clients
  getClientCount() {
    return this.clients.size;
  }

  // Close all connections
  close() {
    this.clients.forEach(client => {
      client.close(1000, 'Server shutting down');
    });
    this.wss.close();
  }
}

module.exports = DashboardWebSocketServer;
