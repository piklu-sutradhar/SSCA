require('dotenv').config();
const express = require('express');
const cors = require('cors');
const http = require('http');
const connectDB = require('./config/db');
const DashboardWebSocketServer = require('./websocket/websocketServer');

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Error Handler
const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);
  res.json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};

// Routes
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/events', require('./routes/eventRoutes'));
app.use('/api/committee', require('./routes/committeeRoutes'));
app.use('/api/dashboard', require('./routes/dashboardRoutes'));

// Error handler middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Create HTTP server
const server = http.createServer(app);

// Initialize WebSocket server
const dashboardWS = new DashboardWebSocketServer(server);

// Make WebSocket server available globally for other modules
global.dashboardWebSocket = dashboardWS;

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`WebSocket server is running on ws://localhost:${PORT}/ws/dashboard`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('Shutting down server...');
  dashboardWS.close();
  server.close(() => {
    console.log('Server shut down gracefully');
    process.exit(0);
  });
});
