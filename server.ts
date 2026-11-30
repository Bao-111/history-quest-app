import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = 3000;

interface DeepDiveBody {
  questionPrompt?: string;
  correctAnswer?: string;
  historicalContext?: string;
  userFollowUp?: string;
  topicTitle?: string;
  era?: string;
}

function createGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/deep-dive', async (req, res) => {
    const body = (req.body ?? {}) as DeepDiveBody;
    const questionPrompt = typeof body.questionPrompt === 'string' ? body.questionPrompt.trim().slice(0, 600) : '';
    const correctAnswer = typeof body.correctAnswer === 'string' ? body.correctAnswer.trim().slice(0, 300) : '';
    const historicalContext = typeof body.historicalContext === 'string' ? body.historicalContext.trim().slice(0, 1000) : '';
    const userFollowUp = typeof body.userFollowUp === 'string' ? body.userFollowUp.trim().slice(0, 500) : '';
    const topicTitle = typeof body.topicTitle === 'string' ? body.topicTitle.trim().slice(0, 120) : 'Lịch sử';
    const era = typeof body.era === 'string' ? body.era.trim().slice(0, 80) : '';

    if (!questionPrompt && !userFollowUp) {
      res.status(400).json({ error: 'Thiếu nội dung câu hỏi để phân tích chuyên sâu.' });
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Chưa cấu hình khóa Gemini API trên máy chủ. Bạn vẫn có thể xem phân tích sử học chuyên sâu đã biên soạn sẵn ngay bên trên.',
      });
      return;
    }

    try {
      const prompt = [
        `Chủ đề: ${topicTitle}${era ? ` (${era})` : ''}`,
        questionPrompt ? `Câu hỏi lịch sử: ${questionPrompt}` : '',
        correctAnswer ? `Đáp án đúng: ${correctAnswer}` : '',
        historicalContext ? `Tư liệu nền: ${historicalContext}` : '',
        `Câu hỏi đào sâu của người học: ${userFollowUp || 'Hãy giải thích vì sao quyết định/sự kiện này lại diễn ra như vậy, bối cảnh bắt buộc lúc đó là gì và tác động lâu dài ra sao?'}`,
      ]
        .filter(Boolean)
        .join('\n');

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction: [
            'Bạn là một nhà sử học và giám tuyển bảo tàng chuyên nghiệp của nền tảng HISTORY QUEST.',
            'Nhiệm vụ: Giải thích sâu sắc, mạch lạc bằng tiếng Việt để người học thực sự HIỂU VÌ SAO các nhân vật/triều đại/nền văn minh lại hành động như vậy trong bối cảnh lịch sử cụ thể.',
            'Cấu trúc trả lời ngắn gọn (khoảng 180-280 từ), rõ ràng theo 3 mục:',
            '1. Nguyên nhân & Bối cảnh bắt buộc (Vì sao phải làm như vậy?)',
            '2. Hệ quả & Ý nghĩa lịch sử',
            '3. Góc nhìn sử học & Nguồn tham khảo uy tín (ghi rõ nếu có điểm các nhà sử học còn thảo luận).',
            'Không bịa đặt niên đại, nhân vật hay nguồn tài liệu. Giọng văn trang nhã, khách quan, dễ hiểu cho mọi lứa tuổi.',
          ].join('\n'),
        },
      });

      const answer = response.text?.trim();
      if (!answer) {
        res.status(502).json({ error: 'Không nhận được nội dung phân tích từ máy chủ sử học.' });
        return;
      }

      res.json({ answer });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Lỗi kết nối dịch vụ phân tích lịch sử.';
      res.status(500).json({ error: message });
    }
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
