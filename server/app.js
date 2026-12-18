import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { notFound } from './middleware/errorHandler.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get('/api/health', (req, res) => {
  res.json({ message: 'CareerFlow API is running' });
});

// These must come AFTER all routes
app.use(notFound);
app.use(errorHandler);

export default app;