import express from 'express';
import { errorHandler } from './middleware/errorHandler';
import { authRouter } from './routes/authRoutes';
import { eventRouter } from './routes/eventRoutes';

export function createApp() {
  const app = express();
  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.use('/api/auth', authRouter);
  app.use('/api/events', eventRouter);

  app.use(errorHandler);
  return app;
}
