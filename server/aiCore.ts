import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

export interface AiHandlerResult {
  status: number;
  body: Record<string, unknown>;
}

export interface DeepDiveBody {
  questionPrompt?: string;
  correctAnswer?: string;
  historicalContext?: string;
  userFollowUp?: string;
  topicTitle?: string;
  era?: string;
}

export interface QuickAssistBody {
  query?: string;
  mode?: 'quick_answer' | 'mnemonic' | 'compare' | 'why_chain';
}

export interface LessonToolkitBody {
  lessonTitle?: string;
  period?: string;
  civilization?: string;
  introduction?: string;
  outcomes?: string;
  significance?: string;
  milestonesSummary?: string;
  action?: 'tldr' | 'flashcards' | 'exam_tips';
}

export interface GenerateQuizBody {
  topic?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
}

const VALID_PLATE_AND_MAP_IDS = [
  'PLATE-VN-DONGSON',
  'BG-VN-DBP',
  'MAP-VN-DBP',
  'PLATE-EG-GIZA',
  'MAP-EG-NILE',
  'PLATE-GR-PARTHENON',
  'PLATE-RM-COLOSSEUM',
  'MAP-RM-MEDITERRANEAN',
  'BG-CHINA-SIEGE',
  'MAP-CN-SILKROAD',
  'PLATE-JP-CASTLE',
  'PLATE-INV-ARCHIVE',
  'MAP-EU-DISCOVERY',
  'BG-ANCIENT-CHARIOT',
  'BG-INK-CAVALRY',
] as const;

const IMAGE_TO_BACKDROP: Record<string, string> = {
  'PLATE-VN-DONGSON': 'BG-DAWN-SKY',
  'BG-VN-DBP': 'BG-VN-DBP',
  'MAP-VN-DBP': 'BG-VN-DBP',
  'PLATE-EG-GIZA': 'BG-DAWN-SKY',
  'MAP-EG-NILE': 'BG-DAWN-SKY',
  'PLATE-GR-PARTHENON': 'BG-ANCIENT-CHARIOT',
  'PLATE-RM-COLOSSEUM': 'BG-ANCIENT-CHARIOT',
  'MAP-RM-MEDITERRANEAN': 'BG-SEA-WAVE',
  'BG-CHINA-SIEGE': 'BG-CHINA-SIEGE',
  'MAP-CN-SILKROAD': 'BG-CHINA-SIEGE',
  'PLATE-JP-CASTLE': 'BG-INK-CAVALRY',
  'PLATE-INV-ARCHIVE': 'BG-SEA-WAVE',
  'MAP-EU-DISCOVERY': 'BG-SEA-WAVE',
  'BG-ANCIENT-CHARIOT': 'BG-ANCIENT-CHARIOT',
  'BG-INK-CAVALRY': 'BG-INK-CAVALRY',
};

function createGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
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

function isTransientError(error: unknown): boolean {
  const msg = error instanceof Error ? error.message : String(error ?? '');
  return /503|429|UNAVAILABLE|RESOURCE_EXHAUSTED|high demand|overloaded|timeout/i.test(msg);
}

function formatGeminiError(error: unknown, fallbackMessage: string): string {
  const raw = error instanceof Error ? error.message : String(error ?? '');
  if (/503|UNAVAILABLE|high demand|overloaded/i.test(raw)) {
    return 'Máy chủ AI đang quá tải tạm thời. Vui lòng bấm thử lại sau vài giây.';
  }
  if (/429|RESOURCE_EXHAUSTED/i.test(raw)) {
    return 'Lượt gọi AI tạm thời đạt giới hạn. Vui lòng thử lại sau ít phút.';
  }
  if (/API_KEY_INVALID|PERMISSION_DENIED|403|401/i.test(raw)) {
    return 'Khóa Gemini API chưa hợp lệ hoặc thiếu quyền truy cập. Vui lòng kiểm tra cấu hình GEMINI_API_KEY trên máy chủ.';
  }
  return fallbackMessage;
}

async function callGeminiWithRetry(
  ai: GoogleGenAI,
  contents: string,
  config: NonNullable<Parameters<GoogleGenAI['models']['generateContent']>[0]['config']>
) {
  const modelsToTry: { model: string; thinkingLevel: ThinkingLevel }[] = [
    { model: 'gemini-4-hydrogen', thinkingLevel: ThinkingLevel.LOW },
    { model: 'gemini-4-hydrogen', thinkingLevel: ThinkingLevel.LOW },
    { model: 'gemini-3.1-flash-lite', thinkingLevel: ThinkingLevel.MINIMAL },
  ];

  let lastError: unknown;
  for (let i = 0; i < modelsToTry.length; i++) {
    const attempt = modelsToTry[i];
    try {
      return await ai.models.generateContent({
        model: attempt.model,
        contents,
        config: {
          ...config,
          thinkingConfig: { thinkingLevel: attempt.thinkingLevel },
        },
      });
    } catch (err) {
      lastError = err;
      if (!isTransientError(err) || i === modelsToTry.length - 1) {
        throw err;
      }
      await new Promise((r) => setTimeout(r, 500 * (i + 1)));
    }
  }
  throw lastError;
}

export async function handleDeepDive(rawBody: unknown): Promise<AiHandlerResult> {
  const body = (rawBody ?? {}) as DeepDiveBody;
  const questionPrompt = typeof body.questionPrompt === 'string' ? body.questionPrompt.trim().slice(0, 600) : '';
  const correctAnswer = typeof body.correctAnswer === 'string' ? body.correctAnswer.trim().slice(0, 300) : '';
  const historicalContext = typeof body.historicalContext === 'string' ? body.historicalContext.trim().slice(0, 1000) : '';
  const userFollowUp = typeof body.userFollowUp === 'string' ? body.userFollowUp.trim().slice(0, 500) : '';
  const topicTitle = typeof body.topicTitle === 'string' ? body.topicTitle.trim().slice(0, 120) : 'Lịch sử';
  const era = typeof body.era === 'string' ? body.era.trim().slice(0, 80) : '';

  if (!questionPrompt && !userFollowUp) {
    return { status: 400, body: { error: 'Thiếu nội dung câu hỏi để phân tích chuyên sâu.' } };
  }

  const ai = createGeminiClient();
  if (!ai) {
    return {
      status: 503,
      body: {
        error:
          'Chưa cấu hình khóa GEMINI_API_KEY trên máy chủ. Bạn vẫn có thể xem phân tích sử học chuyên sâu đã biên soạn sẵn ngay bên trên.',
      },
    };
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

    const response = await callGeminiWithRetry(ai, prompt, {
      systemInstruction: [
        'Bạn là một nhà sử học và giám tuyển bảo tàng chuyên nghiệp của nền tảng HISTORY QUEST.',
        'Nhiệm vụ: Giải thích sâu sắc, mạch lạc bằng tiếng Việt để người học thực sự HIỂU VÌ SAO các nhân vật/triều đại/nền văn minh lại hành động như vậy trong bối cảnh lịch sử cụ thể.',
        'Cấu trúc trả lời ngắn gọn (khoảng 180-280 từ), rõ ràng theo 3 mục:',
        '1. Nguyên nhân & Bối cảnh bắt buộc (Vì sao phải làm như vậy?)',
        '2. Hệ quả & Ý nghĩa lịch sử',
        '3. Góc nhìn sử học & Nguồn tham khảo uy tín (ghi rõ nếu có điểm các nhà sử học còn thảo luận).',
        'Không bịa đặt niên đại, nhân vật hay nguồn tài liệu. Giọng văn trang nhã, khách quan, dễ hiểu cho mọi lứa tuổi.',
      ].join('\n'),
    });

    const answer = response.text?.trim();
    if (!answer) {
      return { status: 502, body: { error: 'Không nhận được nội dung phân tích từ máy chủ sử học.' } };
    }

    return { status: 200, body: { answer } };
  } catch (error) {
    return {
      status: 503,
      body: { error: formatGeminiError(error, 'Lỗi kết nối dịch vụ phân tích lịch sử.') },
    };
  }
}

export async function handleQuickAssist(rawBody: unknown): Promise<AiHandlerResult> {
  const body = (rawBody ?? {}) as QuickAssistBody;
  const query = typeof body.query === 'string' ? body.query.trim().slice(0, 400) : '';
  const validModes = new Set(['quick_answer', 'mnemonic', 'compare', 'why_chain']);
  const mode = typeof body.mode === 'string' && validModes.has(body.mode) ? body.mode : 'quick_answer';

  if (!query) {
    return { status: 400, body: { error: 'Vui lòng nhập tên sự kiện, nhân vật hoặc câu hỏi lịch sử.' } };
  }

  const ai = createGeminiClient();
  if (!ai) {
    return {
      status: 503,
      body: {
        error: 'Chưa cấu hình GEMINI_API_KEY trên máy chủ để sử dụng Trợ lý Sử học AI.',
      },
    };
  }

  const modeInstructions: Record<string, string> = {
    quick_answer:
      'Trả lời siêu súc tích trong 120-180 từ bằng tiếng Việt: (1) Trả lời trực diện câu hỏi với mốc năm chính xác; (2) 2-3 gạch đầu dòng ý cốt lõi; (3) Nguồn đối chiếu ngắn gọn.',
    mnemonic:
      'Tạo mẹo ghi nhớ nhanh trong 30 giây bằng tiếng Việt (100-160 từ): dùng liên tưởng, câu chốt vần/logic nguyên nhân-kết quả và bảng tóm tắt 3 mốc năm không thể quên.',
    compare:
      'So sánh nhanh 2 sự kiện/nhân vật/nền văn minh (140-200 từ) theo 3 mục gọn: Điểm giống nhau cốt lõi, Điểm khác biệt quyết định, Ý nghĩa lịch sử.',
    why_chain:
      'Trình bày theo chuỗi Nhân – Quả súc tích (120-180 từ): Nguyên nhân gốc -> Bước ngoặt/Quyết định -> Hệ quả trực tiếp -> Di sản lâu dài.',
  };

  try {
    const response = await callGeminiWithRetry(ai, `Yêu cầu người học: ${query}`, {
      systemInstruction: [
        'Bạn là Trợ lý Khám phá Lịch sử nhanh của HISTORY QUEST.',
        modeInstructions[mode] || modeInstructions.quick_answer,
        'Tuyệt đối chính xác về niên đại và sự kiện lịch sử Việt Nam & Thế giới; không bịa đặt nguồn tài liệu.',
      ].join('\n'),
    });

    const answer = response.text?.trim();
    if (!answer) {
      return { status: 502, body: { error: 'AI chưa trả về nội dung phù hợp.' } };
    }
    return { status: 200, body: { answer, mode } };
  } catch (error) {
    return {
      status: 503,
      body: { error: formatGeminiError(error, 'Lỗi kết nối dịch vụ Trợ lý AI.') },
    };
  }
}

export async function handleLessonToolkit(rawBody: unknown): Promise<AiHandlerResult> {
  const body = (rawBody ?? {}) as LessonToolkitBody;
  const lessonTitle = typeof body.lessonTitle === 'string' ? body.lessonTitle.trim().slice(0, 180) : '';
  const period = typeof body.period === 'string' ? body.period.trim().slice(0, 120) : '';
  const civilization = typeof body.civilization === 'string' ? body.civilization.trim().slice(0, 120) : '';
  const introduction = typeof body.introduction === 'string' ? body.introduction.trim().slice(0, 800) : '';
  const outcomes = typeof body.outcomes === 'string' ? body.outcomes.trim().slice(0, 600) : '';
  const significance = typeof body.significance === 'string' ? body.significance.trim().slice(0, 600) : '';
  const milestonesSummary =
    typeof body.milestonesSummary === 'string' ? body.milestonesSummary.trim().slice(0, 600) : '';
  const validActions = new Set(['tldr', 'flashcards', 'exam_tips']);
  const action = typeof body.action === 'string' && validActions.has(body.action) ? body.action : 'tldr';

  if (!lessonTitle) {
    return { status: 400, body: { error: 'Thiếu thông tin bài học.' } };
  }

  const ai = createGeminiClient();
  if (!ai) {
    return {
      status: 503,
      body: {
        error: 'Chưa cấu hình GEMINI_API_KEY trên máy chủ để tạo tiện ích học nhanh.',
      },
    };
  }

  const actionPrompt: Record<string, string> = {
    tldr: 'Tóm tắt chuyên đề này trong 30 giây đọc (tối đa 160 từ): 1 câu chốt bản chất + 3 gạch đầu dòng sự kiện/kết quả quan trọng nhất.',
    flashcards:
      'Tạo 3 thẻ ghi nhớ (Flashcard Q&A siêu ngắn) gồm Mốc thời gian - Nhân vật/Quyết định - Ý nghĩa để ôn tập tức thì.',
    exam_tips:
      'Chỉ ra 3 điểm dễ nhầm lẫn nhất của chuyên đề này và mẹo phân biệt chính xác khi làm bài trắc nghiệm/tự luận.',
  };

  try {
    const prompt = [
      `Bài học: ${lessonTitle} (${period} - ${civilization})`,
      introduction ? `Giới thiệu: ${introduction}` : '',
      milestonesSummary ? `Mốc chính: ${milestonesSummary}` : '',
      outcomes ? `Kết quả: ${outcomes}` : '',
      significance ? `Ý nghĩa: ${significance}` : '',
      `Nhiệm vụ: ${actionPrompt[action] || actionPrompt.tldr}`,
    ]
      .filter(Boolean)
      .join('\n');

    const response = await callGeminiWithRetry(ai, prompt, {
      systemInstruction:
        'Bạn là biên tập viên học thuật của HISTORY QUEST. Trả lời bằng tiếng Việt súc tích, rõ ràng, bám sát tư liệu lịch sử được cung cấp.',
    });

    const content = response.text?.trim();
    if (!content) {
      return { status: 502, body: { error: 'Không nhận được nội dung tóm tắt từ AI.' } };
    }

    return {
      status: 200,
      body: {
        title:
          action === 'tldr'
            ? `Tóm tắt 30s: ${lessonTitle}`
            : action === 'flashcards'
              ? `Flashcards: ${lessonTitle}`
              : `Mẹo tránh nhầm lẫn: ${lessonTitle}`,
        content,
        noteDraft: content.slice(0, 920),
      },
    };
  } catch (error) {
    return {
      status: 503,
      body: { error: formatGeminiError(error, 'Lỗi tạo tiện ích AI cho bài học.') },
    };
  }
}

export async function handleGenerateQuiz(rawBody: unknown): Promise<AiHandlerResult> {
  const body = (rawBody ?? {}) as GenerateQuizBody;
  const topic = typeof body.topic === 'string' ? body.topic.trim().slice(0, 140) : '';
  const difficulty = body.difficulty === 'easy' || body.difficulty === 'hard' ? body.difficulty : 'medium';

  if (!topic) {
    return { status: 400, body: { error: 'Vui lòng nhập chủ đề lịch sử để AI tạo bộ câu hỏi.' } };
  }

  const ai = createGeminiClient();
  if (!ai) {
    return {
      status: 503,
      body: {
        error: 'Chưa cấu hình GEMINI_API_KEY trên máy chủ để tạo bộ câu hỏi AI.',
      },
    };
  }

  const diffLabel =
    difficulty === 'easy'
      ? 'Cơ bản (dễ hiểu, nhận biết mốc và nhân vật chính)'
      : difficulty === 'hard'
        ? 'Học giả (đào sâu nguyên nhân, chiến lược, so sánh bối cảnh)'
        : 'Tiêu chuẩn (cân bằng giữa sự kiện và nhân-quả)';

  try {
    const response = await callGeminiWithRetry(
      ai,
      [
        `Hãy biên soạn đúng 4 câu hỏi trắc nghiệm lịch sử chất lượng cao bằng tiếng Việt về chủ đề: "${topic}".`,
        `Mức độ: ${diffLabel}.`,
        `Với mỗi câu hỏi, chọn 1 imageId phù hợp nhất trong danh sách cố định sau: ${VALID_PLATE_AND_MAP_IDS.join(', ')}.`,
        'Ghi rõ nguồn tham khảo uy tín (ví dụ: Đại Việt Sử Ký Toàn Thư, UNESCO, Bảo tàng Lịch sử Quốc gia, Sử ký Tư Mã Thiên, Encyclopaedia Britannica...).',
      ].join('\n'),
      {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  eventTitle: { type: Type.STRING },
                  era: { type: Type.STRING },
                  question: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  correctIndex: { type: Type.INTEGER },
                  imageId: { type: Type.STRING },
                  documentClue: { type: Type.STRING },
                  chronologyGeoHint: { type: Type.STRING },
                  shortExplanation: { type: Type.STRING },
                  whyCorrect: { type: Type.STRING },
                  wrongOptionsContrast: { type: Type.STRING },
                  cause: { type: Type.STRING },
                  decisionOrTurningPoint: { type: Type.STRING },
                  longTermImpact: { type: Type.STRING },
                  source: { type: Type.STRING },
                },
                required: [
                  'eventTitle',
                  'era',
                  'question',
                  'options',
                  'correctIndex',
                  'imageId',
                  'documentClue',
                  'chronologyGeoHint',
                  'shortExplanation',
                  'whyCorrect',
                  'wrongOptionsContrast',
                  'cause',
                  'decisionOrTurningPoint',
                  'longTermImpact',
                  'source',
                ],
              },
            },
          },
          required: ['questions'],
        },
      }
    );

    const rawText = response.text?.trim();
    if (!rawText) {
      return { status: 502, body: { error: 'Không nhận được bộ câu hỏi từ AI.' } };
    }

    const parsed = JSON.parse(rawText) as {
      questions?: Array<{
        eventTitle?: string;
        era?: string;
        question?: string;
        options?: string[];
        correctIndex?: number;
        imageId?: string;
        documentClue?: string;
        chronologyGeoHint?: string;
        shortExplanation?: string;
        whyCorrect?: string;
        wrongOptionsContrast?: string;
        cause?: string;
        decisionOrTurningPoint?: string;
        longTermImpact?: string;
        source?: string;
      }>;
    };

    const validIdSet = new Set<string>(VALID_PLATE_AND_MAP_IDS);
    const questions = (parsed.questions ?? [])
      .slice(0, 4)
      .filter((q) => q.question && Array.isArray(q.options) && q.options.length >= 4)
      .map((q, idx) => {
        const opts = q.options!.slice(0, 4) as [string, string, string, string];
        const safeIndex =
          typeof q.correctIndex === 'number' && q.correctIndex >= 0 && q.correctIndex <= 3
            ? q.correctIndex
            : 0;
        const safeImageId =
          q.imageId && validIdSet.has(q.imageId) ? q.imageId : 'PLATE-INV-ARCHIVE';
        const safeBackdropId = IMAGE_TO_BACKDROP[safeImageId] || 'BG-DAWN-SKY';

        return {
          id: `ai_${Date.now()}_${idx}`,
          categoryId: 'ai-custom',
          difficulty,
          eventTitle: (q.eventTitle || topic).slice(0, 120),
          era: (q.era || 'Chuyên đề AI').slice(0, 80),
          question: q.question!.slice(0, 400),
          options: opts,
          correctIndex: safeIndex,
          imageId: safeImageId,
          backdropImageId: safeBackdropId,
          lifelines: {
            documentClue: (
              q.documentClue || 'Hãy đối chiếu bối cảnh chính trị và thời đại của sự kiện.'
            ).slice(0, 280),
            chronologyGeoHint: (
              q.chronologyGeoHint || 'Chú ý khu vực địa lý và thế kỷ diễn ra sự kiện.'
            ).slice(0, 280),
          },
          shortExplanation: (q.shortExplanation || q.whyCorrect || '').slice(0, 350),
          deepDive: {
            whyCorrect: (q.whyCorrect || q.shortExplanation || '').slice(0, 600),
            wrongOptionsContrast: (
              q.wrongOptionsContrast || 'Các phương án khác sai lệch về niên đại hoặc bối cảnh.'
            ).slice(0, 400),
            causalChain: {
              cause: (q.cause || 'Bối cảnh lịch sử dẫn tới sự kiện.').slice(0, 300),
              decisionOrTurningPoint: (q.decisionOrTurningPoint || 'Quyết định bước ngoặt.').slice(0, 300),
              longTermImpact: (q.longTermImpact || 'Tác động lâu dài tới tiến trình lịch sử.').slice(0, 300),
            },
            sources: [(q.source || 'Đối chiếu tư liệu sử học chuẩn quốc tế').slice(0, 160)],
            followUpSuggestions: [
              `Vì sao sự kiện "${(q.eventTitle || topic).slice(0, 60)}" lại có tác động lớn như vậy?`,
              'Nếu hoàn cảnh địa lý hoặc tương quan lực lượng khác đi, kết cục có thể thay đổi thế nào?',
            ],
          },
        };
      });

    if (questions.length === 0) {
      return {
        status: 502,
        body: { error: 'AI chưa tạo được câu hỏi hợp lệ. Hãy thử chủ đề cụ thể hơn.' },
      };
    }

    return { status: 200, body: { topic, questions } };
  } catch (error) {
    return {
      status: 503,
      body: { error: formatGeminiError(error, 'Lỗi tạo bộ câu hỏi AI.') },
    };
  }
}
