import type { ConcreteDifficulty, QuizQuestion } from '../types/history';

export type QuickAssistMode = 'quick_answer' | 'mnemonic' | 'compare' | 'why_chain';
export type LessonToolkitAction = 'tldr' | 'flashcards' | 'exam_tips';

const REQUEST_TIMEOUT_MS = 35000;

function mapHttpStatusMessage(status: number, fallbackError: string): string {
  switch (status) {
    case 400:
      return 'Yêu cầu gửi lên chưa hợp lệ. Vui lòng kiểm tra lại nội dung đã nhập.';
    case 404:
      return 'Không tìm thấy dịch vụ AI trên máy chủ (lỗi 404). Hãy đảm bảo máy chủ API hoặc Netlify Functions đang hoạt động.';
    case 405:
      return 'Máy chủ không hỗ trợ phương thức gửi dữ liệu này (lỗi 405).';
    case 429:
      return 'Hệ thống AI đang nhận quá nhiều yêu cầu. Vui lòng thử lại sau ít phút.';
    case 502:
    case 504:
      return 'Máy chủ AI phản hồi chậm hoặc gián đoạn tạm thời. Vui lòng bấm thử lại.';
    case 503:
      return 'Dịch vụ AI tạm thời quá tải hoặc chưa cấu hình GEMINI_API_KEY trên máy chủ.';
    default:
      return status >= 500
        ? `Máy chủ gặp sự cố khi xử lý yêu cầu (mã ${status}). Vui lòng thử lại sau.`
        : fallbackError;
  }
}

export async function safePostJson<T extends Record<string, unknown>>(
  url: string,
  payload: unknown,
  fallbackError: string
): Promise<T> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let res: Response;
  try {
    res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new Error('Kết nối tới dịch vụ AI quá thời gian chờ. Vui lòng thử lại.');
    }
    throw new Error('Không thể kết nối tới máy chủ AI. Vui lòng kiểm tra mạng hoặc khởi động lại máy chủ.');
  } finally {
    window.clearTimeout(timeoutId);
  }

  let rawText = '';
  try {
    rawText = await res.text();
  } catch {
    throw new Error(mapHttpStatusMessage(res.status, fallbackError));
  }

  const trimmed = rawText.trim();
  const contentType = (res.headers.get('content-type') || '').toLowerCase();
  const looksLikeHtml =
    contentType.includes('text/html') ||
    /^<!doctype/i.test(trimmed) ||
    /^<html/i.test(trimmed);

  if (looksLikeHtml) {
    throw new Error(
      'Máy chủ trả về trang HTML thay vì dữ liệu JSON cho API AI. Nếu chạy local hãy dùng "npm run dev"; nếu triển khai trên Netlify hãy kiểm tra cấu hình Netlify Functions và biến môi trường GEMINI_API_KEY.'
    );
  }

  if (!trimmed) {
    throw new Error(mapHttpStatusMessage(res.status, fallbackError));
  }

  const looksLikeJson =
    contentType.includes('application/json') ||
    trimmed.startsWith('{') ||
    trimmed.startsWith('[');

  if (!looksLikeJson) {
    throw new Error(mapHttpStatusMessage(res.status, fallbackError));
  }

  let parsed: (T & { error?: unknown }) | null = null;
  try {
    parsed = JSON.parse(trimmed) as T & { error?: unknown };
  } catch {
    throw new Error(
      res.ok
        ? 'Dữ liệu phản hồi từ máy chủ AI không đúng định dạng JSON. Vui lòng thử lại.'
        : mapHttpStatusMessage(res.status, fallbackError)
    );
  }

  if (!parsed || typeof parsed !== 'object') {
    throw new Error(mapHttpStatusMessage(res.status, fallbackError));
  }

  if (!res.ok) {
    const serverMsg =
      typeof parsed.error === 'string' && parsed.error.trim()
        ? parsed.error.trim()
        : mapHttpStatusMessage(res.status, fallbackError);
    throw new Error(serverMsg);
  }

  return parsed;
}

export async function requestQuickAssist(
  query: string,
  mode: QuickAssistMode
): Promise<string> {
  const data = await safePostJson<{ answer?: string; error?: string }>(
    '/api/ai/quick-assist',
    { query, mode },
    'Không thể kết nối Trợ lý Sử học AI vào lúc này.'
  );
  if (typeof data.answer !== 'string' || !data.answer.trim()) {
    throw new Error(data.error || 'Trợ lý AI chưa trả về nội dung hợp lệ. Vui lòng thử lại.');
  }
  return data.answer.trim();
}

export async function requestLessonToolkit(params: {
  lessonTitle: string;
  period: string;
  civilization: string;
  introduction: string;
  outcomes: string;
  significance: string;
  milestonesSummary: string;
  action: LessonToolkitAction;
}): Promise<{ title: string; content: string; noteDraft: string }> {
  const data = await safePostJson<{
    title?: string;
    content?: string;
    noteDraft?: string;
    error?: string;
  }>(
    '/api/ai/lesson-toolkit',
    params,
    'Không thể tạo tiện ích học nhanh vào lúc này.'
  );
  if (typeof data.content !== 'string' || !data.content.trim()) {
    throw new Error(data.error || 'Không nhận được nội dung tóm tắt từ AI.');
  }
  const cleanContent = data.content.trim();
  return {
    title: data.title || params.lessonTitle,
    content: cleanContent,
    noteDraft:
      typeof data.noteDraft === 'string' && data.noteDraft.trim()
        ? data.noteDraft.trim()
        : cleanContent.slice(0, 900),
  };
}

export async function requestCustomAiQuiz(
  topic: string,
  difficulty: ConcreteDifficulty
): Promise<{ topic: string; questions: QuizQuestion[] }> {
  const data = await safePostJson<{
    topic?: string;
    questions?: QuizQuestion[];
    error?: string;
  }>(
    '/api/ai/generate-quiz',
    { topic, difficulty },
    'Không thể tạo bộ câu hỏi AI cho chủ đề này.'
  );
  if (!Array.isArray(data.questions) || data.questions.length === 0) {
    throw new Error(data.error || 'AI chưa tạo được câu hỏi phù hợp cho chủ đề này.');
  }
  return {
    topic: data.topic || topic,
    questions: data.questions,
  };
}
