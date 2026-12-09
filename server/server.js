import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import watchlistRoutes from './routes/watchlistRoutes.js';
import progressRoutes from './routes/progressRoutes.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

dotenv.config();

const app = express();

const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim());

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
  })
);

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/api/health', (_req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;
  res.status(200).json({
    success: true,
    service: 'StreamPrime API',
    database: dbConnected ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
  });
});

// Ensure database-backed routes return a clear 503 JSON message when MongoDB is not connected
const requireDatabase = (_req, res, next) => {
  if (process.env.NODE_ENV === 'test' || mongoose.connection.readyState === 1) {
    return next();
  }
  return res.status(503).json({
    success: false,
    message:
      'MongoDB is not connected. Set a valid MongoDB Atlas (or running local MongoDB) MONGO_URI in server/.env.',
  });
};

app.use('/api/auth', requireDatabase, authRoutes);
app.use('/api/watchlist', requireDatabase, watchlistRoutes);
app.use('/api/progress', requireDatabase, progressRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

export const startServer = async () => {
  try {
    await connectDB();
  } catch (err) {
    console.error(
      `MongoDB connection failed (${err.message}). Server will still start on port ${PORT}; update server/.env MONGO_URI and restart or wait for reconnection.`
    );
  }

  return app.listen(PORT, () => {
    console.log(`StreamPrime server running on port ${PORT}`);
  });
};

// Only auto-start when run directly (not when imported by test harness)
if (process.env.NODE_ENV !== 'test') {
  startServer().catch((err) => {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  });
}

export default app;
