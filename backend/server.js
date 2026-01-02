import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import { testConnection } from './config/database.js';
import vendorRoutes from './routes/vendorRoutes.js';
import submissionRoutes from './routes/submissionRoutes.js';
import dealRoutes from './routes/dealRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8001;

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Trek Vendor API is running',
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api/vendors', vendorRoutes);
app.use('/api/submissions', submissionRoutes);
app.use('/api/deals', dealRoutes);

// Root endpoint
app.get('/api', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to Trek Vendor API',
    version: '1.0.0',
    endpoints: {
      vendors: '/api/vendors',
      submissions: '/api/submissions',
      deals: '/api/deals',
      health: '/api/health'
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint not found'
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start server
async function startServer() {
  try {
    // Test database connection
    const dbConnected = await testConnection();
    
    if (!dbConnected) {
      console.error('❌ Failed to connect to database. Please check your MySQL configuration.');
      console.log('\n📝 Setup instructions:');
      console.log('1. Make sure MySQL is running');
      console.log('2. Run: node scripts/init-db.js');
      console.log('3. Run: node scripts/seed.js');
      console.log('4. Start server: npm start\n');
      process.exit(1);
    }
    
    app.listen(PORT, () => {
      console.log(`\n🚀 Server running on port ${PORT}`);
      console.log(`📍 API Base URL: http://localhost:${PORT}/api`);
      console.log(`\n📚 Available endpoints:`);
      console.log(`   GET    /api/health`);
      console.log(`   GET    /api/vendors`);
      console.log(`   GET    /api/vendors/:id`);
      console.log(`   GET    /api/submissions`);
      console.log(`   GET    /api/submissions/:id`);
      console.log(`   POST   /api/deals`);
      console.log(`   GET    /api/deals`);
      console.log(`   GET    /api/deals/:id`);
      console.log(`\n✨ Backend is ready (not connected to frontend yet)\n`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
