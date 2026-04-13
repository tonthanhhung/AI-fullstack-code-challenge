import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import cookieParser from 'cookie-parser';
import authRouter from './routes/auth';
import campaignsRouter from './routes/campaigns';

const app = express();
const PORT = process.env.PORT ?? 3001;

app.use(express.json());
app.use(cookieParser());

// Serve static React build files FIRST
app.use(express.static(path.join(__dirname, '../public')));

// API routes with /api prefix (after static to avoid conflicts)
app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRouter);
app.use('/api/campaigns', campaignsRouter);

// All other routes go to React (for React Router)
app.get('*', (_req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// global error handler
// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'internal server error' });
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`app running on http://localhost:${PORT}`));
}

export default app;
