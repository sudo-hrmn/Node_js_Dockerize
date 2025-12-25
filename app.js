const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON
app.use(express.json());

// Health check endpoint
app.get('/', (req, res) => {
    res.json({
        status: 'success',
        message: 'Node.js Docker App is running!',
        timestamp: new Date().toISOString()
    });
});

// API info endpoint
app.get('/api/info', (req, res) => {
    res.json({
        app: 'nodejs-docker-app',
        version: '1.0.0',
        description: 'A simple Node.js application containerized with Docker',
        endpoints: {
            health: '/',
            info: '/api/info'
        }
    });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/`);
    console.log(`API info: http://localhost:${PORT}/api/info`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM signal received: closing HTTP server');
    server.close(() => {
        console.log('HTTP server closed');
    });
});
