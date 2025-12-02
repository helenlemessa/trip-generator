// back-end/server.js
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import tripRoutes from './routes/tripRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', tripRoutes);

// Health check route - MAKE SURE THIS IS ADDED
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Dream Trip Generator API is running!',
    timestamp: new Date().toISOString()
  });
});

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/dream-trip-generator';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => {
    console.error('❌ MongoDB connection error:', err);
    console.log('⚠️  Continuing without MongoDB...');
  });

// Root route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Dream Trip Generator Backend',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      generateTrip: '/api/generate-trip'
    }
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📝 API Health check: http://localhost:${PORT}/api/health`);
  console.log(`🏠 Home: http://localhost:${PORT}/`);
});