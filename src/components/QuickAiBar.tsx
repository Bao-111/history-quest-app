import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  BookmarkCheck,
  BookmarkPlus,
  Compass,
  Loader2,
  Search,
  Send,
  Sparkles,
  Swords,
  X,
  Zap,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { HISTORICAL_CATEGORIES } from '../data/categories';
import { HISTORICAL_LESSONS } from '../data/lessons';
import {
  requestCustomAiQuiz,
  requestQuickAssist,
  type QuickAssistMode,
} from '../services/aiService';
import type { ConcreteDifficulty } from '../types/history';

type DrawerTab = 'assist' | 'quiz' | 'jump';

interface OpenEventDetail {
  tab?: DrawerTab;
  query?: string;
}

const QUICK_MODES: { id: QuickAssistMode; label: string }[] = [
  { id: 'quick_answer', label: 'Giải đáp nhanh' },
  { id: 'mnemonic', label: 'Mẹo nhớ 30s' },
  { id: 'compare', label: 'So sánh 2 sự kiện' },
  { id: 'why_chain', label: 'Chuỗi Nhân – Quả' },
];

const SAMPLE_PROMPTS = [
  'Tại sao Ngô Quyền chọn sông Bạch Đằng năm 938?',
  'Mẹo nhớ các mốc chiến thắng Điện Biên Phủ 1954',
  'So sánh Hy Lạp Cổ đại và La Mã Cổ đại',
  'Chuỗi nhân quả của Phát kiến Địa lý thế kỷ XV–XVI',
];

const AI_QUIZ_PRESETS = [
  'Nhà Trần & Ba lần kháng chiến chống Mông – Nguyên',
  'Chiến dịch Điện Biên Phủ 1954',
  'Ai Cập Cổ đại & Kim tự tháp Giza',
  'Con đường Tơ lụa & Phát minh Trung Hoa',
  'Cách mạng Công nghiệp lần thứ nhất',
];

export function openQuickAiDrawer(detail?: OpenEventDetail) {
  window.dispatchEvent(new CustomEvent<OpenEventDetail>('hq-open-quick-ai', { detail }));
}

export function QuickAiBar() {
  const navigate = useNavigate();
  const { effectiveDifficulty, saveStudyNote } = useAuth();

  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<DrawerTab>('assist');

  // Assist state
  const [assistMode, setAssistMode] = useState<QuickAssistMode>('quick_answer');
  const [assistQuery, setAssistQuery] = useState('');
  const [assistLoading, setAssistLoading] = useState(false);
  const [assistAnswer, setAssistAnswer] = useState<string | null>(null);
  const [assistError, setAssistError] = useState<string | null>(null);
  const [savingNote, setSavingNote] = useState(false);
  const [noteSaved, setNoteSaved] = useState(false);

  // Custom AI Quiz state
  const [quizTopic, setQuizTopic] = useState('');
  const [quizDifficulty, setQuizDifficulty] = useState<ConcreteDifficulty>(effectiveDifficulty);
  const [quizLoading, setQuizLoading] = useState(false);
  const [quizError, setQuizError] = useState<string | null>(null);

  // Quick Jump search state
  const [jumpQuery, setJumpQuery] = useState('');

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setQuizDifficulty(effectiveDifficulty);
  }, [effectiveDifficulty]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    const onCustomOpen = (e: Event) => {
      const custom = e as CustomEvent<OpenEventDetail | undefined>;
      if (custom.detail?.tab) {
        setTab(custom.detail.tab);
      }
      if (custom.detail?.query) {
        setAssistQuery(custom.detail.query);
      }
      setOpen(true);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('hq-open-quick-ai', onCustomOpen);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('hq-open-quick-ai', onCustomOpen);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open, tab]);

  const jumpResults = useMemo(() => {
    const q = jumpQuery.trim().toLowerCase();
    const lessons = HISTORICAL_LESSONS.filter(
      (l) =>
        !q ||
        l.title.toLowerCase().includes(q) ||
        l.civilization.toLowerCase().includes(q) ||
        l.period.toLowerCase().includes(q)
    )
      .slice(0, 6)
      .map((l) => ({
        id: l.id,
        label: l.title,
        meta: `${l.period} · ${l.estimatedMinutes} phút`,
        to: `/library?lesson=${l.id}`,
        kind: 'Bài học',
      }));

    const categories = HISTORICAL_CATEGORIES.filter(
      (c) => !q || c.name.toLowerCase().includes(q) || c.region.toLowerCase().includes(q)
    )
      .slice(0, 4)
      .map((c) => ({
        id: c.id,
        label: c.name,
        meta: `${c.eraRange} · Đấu trường & Thư viện`,
        to: `/arena?mode=arena&topic=${c.id}&autostart=1`,
        kind: 'Chơi ngay',
      }));

    return [...lessons, ...categories];
  }, [jumpQuery]);

  const handleRunAssist = async (promptText: string, modeOverride?: QuickAssistMode) => {
    const clean = promptText.trim();
    if (!clean) return;
    const activeMode = modeOverride ?? assistMode;
    setAssistQuery(clean);
    setAssistLoading(true);
    setAssistError(null);
    setNoteSaved(false);
    try {
      const answer = await requestQuickAssist(clean, activeMode);
      setAssistAnswer(answer);
    } catch (err) {
      setAssistError(err instanceof Error ? err.message : 'Không thể xử lý yêu cầu.');
    } finally {
      setAssistLoading(false);
    }
  };

  const handleSaveAssistToNotes = async () => {
    if (!assistAnswer || savingNote) return;
    setSavingNote(true);
    try {
      const title = `AI: ${assistQuery.slice(0, 120)}`;
      const targetId = `ai_${Date.now()}`;
      await saveStudyNote('lesson', targetId, title, assistAnswer.slice(0, 950));
      setNoteSaved(true);
    } catch (err) {
      setAssistError(err instanceof Error ? err.message : 'Không thể lưu vào sổ tay.');
    } finally {
      setSavingNote(false);
    }
  };

  const handleGenerateAndLaunchQuiz = async (topicOverride?: string) => {
    const cleanTopic = (topicOverride ?? quizTopic).trim();
    if (!cleanTopic || quizLoading) return;
    setQuizTopic(cleanTopic);
    setQuizLoading(true);
    setQuizError(null);
    try {
      const result = await requestCustomAiQuiz(cleanTopic, quizDifficulty);
      setOpen(false);
      navigate('/arena?mode=arena', {
        state: {
          aiTopic: result.topic,
          aiQuestions: result.questions,
          aiDifficulty: quizDifficulty,
        },
      });
    } catch (err) {
      setQuizError(err instanceof Error ? err.message : 'Không thể tạo bộ câu hỏi AI.');
    } finally {
      setQuizLoading(false);
    }
  };

  return (
    <>
      {/* Subtle bottom-right 1-click AI & Command Trigger (never clutters Header) */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] font-bold text-xs sm:text-sm shadow-2xl border border-[#F4F0E7]/30 transition-transform hover:scale-[1.02] cursor-pointer"
        aria-label="Mở Trợ lý AI và Điều hướng nhanh (Ctrl+K)"
      >
        <Sparkles className="w-4 h-4 shrink-0" />
        <span>Trợ lý AI</span>
        <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono rounded bg-[#101827]/15 text-[#101827]">
          Ctrl+K
        </kbd>
      </button>

      {/* Command & AI Drawer Modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#070b14]/80 backdrop-blur-sm p-4 sm:pt-14 overflow-y-auto"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl border border-[#C6A15B]/55 bg-[#101827] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header & Tabs */}
            <div className="px-5 py-4 border-b border-[#806744]/35 bg-[#171C29] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setTab('assist')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    tab === 'assist'
                      ? 'bg-[#C6A15B] text-[#101827]'
                      : 'text-[#F4F0E7]/80 hover:bg-[#101827]'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Hỏi nhanh AI
                </button>
                <button
                  type="button"
                  onClick={() => setTab('quiz')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    tab === 'quiz'
                      ? 'bg-[#C6A15B] text-[#101827]'
                      : 'text-[#F4F0E7]/80 hover:bg-[#101827]'
                  }`}
                >
                  <Swords className="w-3.5 h-3.5" />
                  Tạo Quiz AI 1 chạm
                </button>
                <button
                  type="button"
                  onClick={() => setTab('jump')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    tab === 'jump'
                      ? 'bg-[#C6A15B] text-[#101827]'
                      : 'text-[#F4F0E7]/80 hover:bg-[#101827]'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5" />
                  Mở nhanh
                </button>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg text-[#F4F0E7]/70 hover:text-[#FFFFFF] hover:bg-[#101827] cursor-pointer"
                aria-label="Đóng bảng tiện ích"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 space-y-4">
              {tab === 'assist' && (
                <>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_MODES.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setAssistMode(m.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          assistMode === m.id
                            ? 'bg-[#C6A15B]/20 text-[#F0D08A] border border-[#C6A15B]'
                            : 'bg-[#171C29] text-[#F4F0E7]/80 border border-[#806744]/35 hover:border-[#C6A15B]/60'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      void handleRunAssist(assistQuery);
                    }}
                    className="flex gap-2"
                  >
                    <input
                      ref={inputRef}
                      type="text"
                      value={assistQuery}
                      onChange={(e) => setAssistQuery(e.target.value)}
                      placeholder="Nhập sự kiện, nhân vật hoặc câu hỏi (VD: Nhà Trần 3 lần thắng Mông-Nguyên)..."
                      className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-[#171C29] border border-[#806744]/55 text-sm text-[#FFFFFF] placeholder:text-[#F4F0E7]/45 focus:outline-none focus:border-[#C6A15B]"
                    />
                    <button
                      type="submit"
                      disabled={assistLoading || !assistQuery.trim()}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] text-sm font-bold cursor-pointer disabled:opacity-50 shrink-0"
                    >
                      {assistLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                      Hỏi ngay
                    </button>
                  </form>

                  {/* 1-click prompt chips */}
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C6A15B]">
                      Chạm để hỏi ngay (không cần gõ):
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {SAMPLE_PROMPTS.map((sample) => (
                        <button
                          key={sample}
                          type="button"
                          disabled={assistLoading}
                          onClick={() => void handleRunAssist(sample)}
                          className="px-2.5 py-1.5 rounded-lg bg-[#171C29] hover:bg-[#1e2638] border border-[#806744]/40 text-xs text-[#F4F0E7]/90 text-left cursor-pointer disabled:opacity-50"
                        >
                          {sample}
                        </button>
                      ))}
                    </div>
                  </div>

                  {assistError && (
                    <div className="p-3 rounded-xl bg-amber-950/60 border border-amber-500/45 text-xs text-amber-100">
                      {assistError}
                    </div>
                  )}

                  {assistAnswer && (
                    <div className="rounded-xl border border-[#C6A15B]/45 bg-[#171C29] p-4 space-y-3">
                      <div className="text-sm text-[#F4F0E7]/95 leading-relaxed whitespace-pre-line max-h-72 overflow-y-auto pr-1">
                        {assistAnswer}
                      </div>
                      <div className="pt-2.5 border-t border-[#806744]/30 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] text-[#F4F0E7]/65">
                          Lưu ngay câu trả lời này vào Sổ tay Lịch sử cá nhân
                        </span>
                        <button
                          type="button"
                          disabled={savingNote || noteSaved}
                          onClick={() => void handleSaveAssistToNotes()}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#101827] hover:bg-[#1e2638] text-[#F0D08A] border border-[#C6A15B]/50 cursor-pointer disabled:opacity-60"
                        >
                          {noteSaved ? (
                            <>
                              <BookmarkCheck className="w-3.5 h-3.5 text-emerald-300" />
                              Đã lưu Sổ tay
                            </>
                          ) : (
                            <>
                              <BookmarkPlus className="w-3.5 h-3.5" />
                              {savingNote ? 'Đang lưu...' : 'Lưu vào Sổ tay'}
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}

              {tab === 'quiz' && (
                <>
                  <p className="text-xs text-[#F4F0E7]/85 leading-relaxed">
                    Nhập chủ đề bất kỳ hoặc chọn nhanh một gợi ý — AI sẽ tạo ngay bộ{' '}
                    <strong className="text-[#F0D08A]">4 câu hỏi có hình ảnh/bản đồ lịch sử</strong> kèm
                    quyền trợ giúp và giải mã nhân–quả để bạn chơi tức thì.
                  </p>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      void handleGenerateAndLaunchQuiz();
                    }}
                    className="flex flex-col sm:flex-row gap-2"
                  >
                    <input
                      ref={inputRef}
                      type="text"
                      value={quizTopic}
                      onChange={(e) => setQuizTopic(e.target.value)}
                      placeholder="Nhập chủ đề (VD: Khởi nghĩa Hai Bà Trưng, Đế chế La Mã...)"
                      className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-[#171C29] border border-[#806744]/55 text-sm text-[#FFFFFF] placeholder:text-[#F4F0E7]/45 focus:outline-none focus:border-[#C6A15B]"
                    />
                    <button
                      type="submit"
                      disabled={quizLoading || !quizTopic.trim()}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] text-sm font-bold cursor-pointer disabled:opacity-50 shrink-0"
                    >
                      {quizLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Swords className="w-4 h-4" />}
                      {quizLoading ? 'Đang tạo...' : 'Tạo & Chơi ngay'}
                    </button>
                  </form>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs text-[#C6A15B] font-semibold">Độ khó:</span>
                    {(['easy', 'medium', 'hard'] as const).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setQuizDifficulty(lvl)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                          quizDifficulty === lvl
                            ? 'bg-[#C6A15B] text-[#101827]'
                            : 'bg-[#171C29] text-[#F4F0E7]/80 border border-[#806744]/40'
                        }`}
                      >
                        {lvl === 'easy' ? 'Khám phá' : lvl === 'medium' ? 'Tiêu chuẩn' : 'Học giả'}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C6A15B]">
                      Tạo &amp; vào trận trong 1 chạm:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {AI_QUIZ_PRESETS.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          disabled={quizLoading}
                          onClick={() => void handleGenerateAndLaunchQuiz(preset)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#171C29] hover:bg-[#1e2638] border border-[#806744]/45 hover:border-[#C6A15B] text-xs text-[#F4F0E7] cursor-pointer disabled:opacity-50"
                        >
                          <Sparkles className="w-3 h-3 text-[#C6A15B]" />
                          {preset}
                        </button>
                      ))}
                    </div>
                  </div>

                  {quizError && (
                    <div className="p-3 rounded-xl bg-amber-950/60 border border-amber-500/45 text-xs text-amber-100">
                      {quizError}
                    </div>
                  )}
                </>
              )}

              {tab === 'jump' && (
                <>
                  <div className="relative">
                    <Search className="w-4 h-4 text-[#C6A15B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      ref={inputRef}
                      type="search"
                      value={jumpQuery}
                      onChange={(e) => setJumpQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && jumpResults[0]) {
                          setOpen(false);
                          navigate(jumpResults[0].to);
                        }
                      }}
                      placeholder="Gõ tên bài học, nền văn minh để mở ngay (Enter chọn mục đầu)..."
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#171C29] border border-[#806744]/55 text-sm text-[#FFFFFF] placeholder:text-[#F4F0E7]/45 focus:outline-none focus:border-[#C6A15B]"
                    />
                  </div>

                  <div className="space-y-1.5 max-h-72 overflow-y-auto">
                    {jumpResults.map((item) => (
                      <button
                        key={`${item.kind}-${item.id}`}
                        type="button"
                        onClick={() => {
                          setOpen(false);
                          navigate(item.to);
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#171C29] hover:bg-[#1e2638] border border-[#806744]/30 hover:border-[#C6A15B]/70 flex items-center justify-between gap-3 text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {item.kind === 'Bài học' ? (
                            <BookOpen className="w-4 h-4 text-[#C6A15B] shrink-0" />
                          ) : (
                            <Compass className="w-4 h-4 text-[#F0D08A] shrink-0" />
                          )}
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#FFFFFF] truncate">{item.label}</p>
                            <p className="text-xs text-[#F4F0E7]/65 truncate">{item.meta}</p>
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#C6A15B] shrink-0">
                          {item.kind}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </button>
                    ))}
                    {jumpResults.length === 0 && (
                      <p className="text-xs text-center text-[#F4F0E7]/60 py-6">
                        Không có kết quả khớp. Bạn có thể chuyển sang tab &ldquo;Hỏi nhanh AI&rdquo; hoặc &ldquo;Tạo Quiz AI&rdquo; ngay bên trên.
                      </p>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
