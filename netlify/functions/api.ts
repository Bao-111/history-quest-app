import {
  handleDeepDive,
  handleGenerateQuiz,
  handleLessonToolkit,
  handleQuickAssist,
} from '../../server/aiCore.ts';

interface NetlifyEvent {
  httpMethod?: string;
  path?: string;
  rawUrl?: string;
  body?: string | null;
  isBase64Encoded?: boolean;
}

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
};

function jsonResponse(statusCode: number, payload: Record<string, unknown>) {
  return {
    statusCode,
    headers: JSON_HEADERS,
    body: JSON.stringify(payload),
  };
}

function normalizeRoute(event: NetlifyEvent): string {
  let pathname = event.path || '';
  if (!pathname && event.rawUrl) {
    try {
      pathname = new URL(event.rawUrl).pathname;
    } catch {
      pathname = '';
    }
  }
  pathname = pathname.replace(/^\/\.netlify\/functions\/api/, '').replace(/^\/api/, '');
  if (pathname.length > 1 && pathname.endsWith('/')) {
    pathname = pathname.slice(0, -1);
  }
  return pathname || '/';
}

function parseJsonBody(event: NetlifyEvent): { ok: true; data: unknown } | { ok: false } {
  if (!event.body) {
    return { ok: true, data: {} };
  }
  try {
    const raw = event.isBase64Encoded
      ? Buffer.from(event.body, 'base64').toString('utf8')
      : event.body;
    return { ok: true, data: JSON.parse(raw) };
  } catch {
    return { ok: false };
  }
}

export async function handler(event: NetlifyEvent) {
  const method = (event.httpMethod || 'GET').toUpperCase();
  if (method === 'OPTIONS') {
    return jsonResponse(204, {});
  }

  const route = normalizeRoute(event);

  if (route === '/health' && method === 'GET') {
    return jsonResponse(200, {
      status: 'ok',
      runtime: 'netlify',
      hasGeminiKey: Boolean(
        process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY'
      ),
    });
  }

  if (method !== 'POST') {
    return jsonResponse(405, {
      error: `Phương thức ${method} không được hỗ trợ cho endpoint ${route}.`,
    });
  }

  const parsed = parseJsonBody(event);
  if (!parsed.ok) {
    return jsonResponse(400, {
      error: 'Dữ liệu JSON gửi tới máy chủ không hợp lệ.',
    });
  }

  if (route === '/ai/quick-assist') {
    const res = await handleQuickAssist(parsed.data);
    return jsonResponse(res.status, res.body);
  }
  if (route === '/ai/lesson-toolkit') {
    const res = await handleLessonToolkit(parsed.data);
    return jsonResponse(res.status, res.body);
  }
  if (route === '/ai/generate-quiz') {
    const res = await handleGenerateQuiz(parsed.data);
    return jsonResponse(res.status, res.body);
  }
  if (route === '/deep-dive') {
    const res = await handleDeepDive(parsed.data);
    return jsonResponse(res.status, res.body);
  }

  return jsonResponse(404, {
    error: `Không tìm thấy API endpoint ${route}.`,
  });
}
