import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import {
  handleDeepDive,
  handleGenerateQuiz,
  handleLessonToolkit,
  handleQuickAssist,
} from './server/aiCore.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '96kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', hasGeminiKey: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY') });
  });

  app.post('/api/deep-dive', async (req, res) => {
    const result = await handleDeepDive(req.body);
    res.status(result.status).json(result.body);
  });

  app.post('/api/ai/quick-assist', async (req, res) => {
    const result = await handleQuickAssist(req.body);
    res.status(result.status).json(result.body);
  });

  app.post('/api/ai/lesson-toolkit', async (req, res) => {
    const result = await handleLessonToolkit(req.body);
    res.status(result.status).json(result.body);
  });

  app.post('/api/ai/generate-quiz', async (req, res) => {
    const result = await handleGenerateQuiz(req.body);
    res.status(result.status).json(result.body);
  });

  // Never allow unmatched /api/* routes or wrong HTTP methods to fall through to SPA index.html
  app.use('/api', (req, res) => {
    res.status(404).json({
      error: `Không tìm thấy API ${req.method} ${req.originalUrl}.`,
    });
  });

  // Always return JSON errors for /api/* (e.g. malformed JSON body) instead of Express HTML error pages
  app.use((err: unknown, req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (req.originalUrl.startsWith('/api')) {
      const status =
        typeof (err as { status?: number })?.status === 'number'
          ? (err as { status: number }).status
          : 500;
      res.status(status).json({
        error:
          status === 400
            ? 'Dữ liệu JSON gửi tới máy chủ không hợp lệ.'
            : 'Lỗi máy chủ khi xử lý yêu cầu API.',
      });
      return;
    }
    next(err);
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`HISTORY QUEST server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start HISTORY QUEST server:', err);
  process.exit(1);
});
