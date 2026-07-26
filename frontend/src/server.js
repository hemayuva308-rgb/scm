import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './dbConfig/dbConfig.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';
import authRoute from './routes/authRoutes.js'
import contacrRoute from './routes/contactRoutes.js'
// Load environment variables
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
// CORS: if ALLOWED_ORIGINS is set (comma-separated), restrict to those origins.
// Otherwise fall back to allowing all origins (previous behavior) so nothing breaks.
const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(',').map((origin) => origin.trim())
  : null;

app.use(
  cors(
    allowedOrigins
      ? {
          origin: (origin, callback) => {
            // Allow non-browser requests (no origin header) and whitelisted origins
            if (!origin || allowedOrigins.includes(origin)) {
              callback(null, true);
            } else {
              callback(new Error('Not allowed by CORS'));
            }
          },
          credentials: true,
        }
      : {}
  )
);
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Root endpoint - confirms the API is reachable (fixes "Not Found - /" on Render)
app.get('/', (req, res) => {
  res.json({
    message: 'Smart Contact Management API is running',
    status: 'OK',
  });
});

// Health check route (used by Render health checks)
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK' });
});

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});

