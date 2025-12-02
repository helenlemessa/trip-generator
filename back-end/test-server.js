// back-end/test-server.js
import express from 'express';

const app = express();
const PORT = 3001;

// Simple test route
app.get('/', (req, res) => {
  res.json({ 
    message: '✅ Test server is working!',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Health check successful!',
    timestamp: new Date().toISOString()
  });
});

// Add request logging
app.use((req, res, next) => {
  console.log(`➡️ ${req.method} ${req.url}`);
  next();
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 TEST Server running on http://localhost:${PORT}`);
  console.log(`📊 Test URL: http://localhost:${PORT}/`);
  console.log(`❤️ Health URL: http://localhost:${PORT}/api/health`);
});

// Handle errors
app.on('error', (error) => {
  console.error('❌ Server error:', error);
});