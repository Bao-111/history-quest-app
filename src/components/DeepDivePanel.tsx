import React, { useState } from 'react';
import { BookOpen, BookmarkCheck, BookmarkPlus, ChevronDown, ChevronUp, Compass, Loader2, Send } from 'lucide-react';
import type { DeepDiveAnalysis } from '../types/history';
import { useAuth } from '../contexts/AuthContext';
import { safePostJson } from '../services/aiService';

interface DeepDivePanelProps {
  targetType: 'lesson' | 'question' | 'artifact';
  targetId: string;
  topicTitle: string;
  era: string;
  questionPrompt: string;
  correctAnswer: string;
  deepDive: DeepDiveAnalysis;
  defaultOpen?: boolean;
}

export function DeepDivePanel({
  targetType,
  targetId,
  topicTitle,
  era,
  questionPrompt,
  correctAnswer,
  deepDive,
  defaultOpen = false,
}: DeepDivePanelProps) {
  const { saveStudyNote, notes } = useAuth();
  const [expanded, setExpanded] = useState(defaultOpen);
  const [followUpInput, setFollowUpInput] = useState('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [savingNote, setSavingNote] = useState(false);
  const [noteFeedback, setNoteFeedback] = useState<string | null>(null);
  const [showAiTutor, setShowAiTutor] = useState(false);

  const isSaved = notes.some((n) => n.targetType === targetType && n.targetId === targetId);

  const askDeepQuestion = async (promptText: string) => {
    const clean = promptText.trim();
    if (!clean) return;
    setAiLoading(true);
    setAiError(null);
    setFollowUpInput(clean);

    try {
      const data = await safePostJson<{ answer?: string; error?: string }>(
        '/api/deep-dive',
        {
          topicTitle,
          era,
          questionPrompt,
          correctAnswer,
          historicalContext: `${deepDive.whyCorrect} ${deepDive.causalChain.cause} -> ${deepDive.causalChain.decisionOrTurningPoint} -> ${deepDive.causalChain.longTermImpact}`,
          userFollowUp: clean,
        },
        'Không thể tải phân tích chuyên sâu vào lúc này.'
      );
      if (typeof data.answer !== 'string' || !data.answer.trim()) {
        setAiError(data.error || 'Không thể tải phân tích chuyên sâu vào lúc này.');
      } else {
        setAiResponse(data.answer.trim());
      }
    } catch (err) {
      setAiError(
        err instanceof Error
          ? err.message
          : 'Lỗi kết nối tới máy chủ phân tích lịch sử. Vui lòng thử lại sau.'
      );
    } finally {
      setAiLoading(false);
    }
  };

  const handleSaveNote = async () => {
    setSavingNote(true);
    setNoteFeedback(null);
    try {
      const summaryText = `${correctAnswer ? `Đáp án cốt lõi: ${correctAnswer}. ` : ''}${deepDive.whyCorrect}`.slice(0, 950);
      await saveStudyNote(targetType, targetId, `${topicTitle} (${era})`, summaryText);
      setNoteFeedback('Đã lưu vào Sổ tay Lịch sử trong hồ sơ của bạn.');
    } catch (err) {
      setNoteFeedback(err instanceof Error ? err.message : 'Không thể lưu ghi chú.');
    } finally {
      setSavingNote(false);
    }
  };

  return (
    <div className="rounded-xl border border-[#C6A15B]/40 bg-[#101827] overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#171C29]/70 transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-3 min-w-0">
          <BookOpen className="w-5 h-5 text-[#C6A15B] shrink-0" />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#F4F0E7]">
              Giải mã Nhân – Quả &amp; Hỏi sâu
            </p>
            <p className="text-xs text-[#C6A15B]/90 mt-0.5">
              Nguyên nhân – bước ngoặt – hệ quả &amp; hỏi đáp AI
            </p>
          </div>
        </div>
        {expanded ? (
          <ChevronUp className="w-5 h-5 text-[#C6A15B] shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 text-[#C6A15B] shrink-0" />
        )}
      </button>

      {expanded && (
        <div className="px-5 pb-5 pt-2 border-t border-[#806744]/30 space-y-4">
          {/* 1. Core Why */}
          <div>
            <h5 className="text-xs font-semibold tracking-wider uppercase text-[#C6A15B]">
              Cốt lõi sự kiện
            </h5>
            <p className="mt-1.5 text-sm text-[#F4F0E7]/95 leading-relaxed">{deepDive.whyCorrect}</p>
          </div>

          {/* 2. Causal Chain */}
          <div>
            <h5 className="text-xs font-semibold tracking-wider uppercase text-[#C6A15B] mb-2">
              Chuỗi Nhân – Quả
            </h5>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-3 rounded-lg bg-[#171C29] border border-[#806744]/30">
                <p className="text-xs font-mono text-[#C6A15B]">01 · Nguyên nhân</p>
                <p className="text-xs text-[#F4F0E7]/90 mt-1 leading-relaxed">
                  {deepDive.causalChain.cause}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-[#171C29] border border-[#C6A15B]/45">
                <p className="text-xs font-mono text-[#C6A15B]">02 · Bước ngoặt</p>
                <p className="text-xs text-[#F4F0E7]/95 mt-1 leading-relaxed font-medium">
                  {deepDive.causalChain.decisionOrTurningPoint}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-[#171C29] border border-[#806744]/30">
                <p className="text-xs font-mono text-[#C6A15B]">03 · Hệ quả</p>
                <p className="text-xs text-[#F4F0E7]/90 mt-1 leading-relaxed">
                  {deepDive.causalChain.longTermImpact}
                </p>
              </div>
            </div>
          </div>

          {/* 3. Contrast with wrong options */}
          <div className="p-3 rounded-lg bg-[#171C29]/80 border border-[#806744]/25">
            <h5 className="text-xs font-semibold tracking-wider uppercase text-[#C6A15B]">
              Lưu ý tránh nhầm lẫn
            </h5>
            <p className="mt-1 text-xs text-[#F4F0E7]/85 leading-relaxed">
              {deepDive.wrongOptionsContrast}
            </p>
          </div>

          {/* Historiographical Debate if any */}
          {deepDive.historiographicalDebate && (
            <div className="p-3.5 rounded-lg bg-[#1e2436] border border-[#C6A15B]/30">
              <h5 className="text-xs font-semibold tracking-wider uppercase text-[#C6A15B]">
                Góc nhìn sử học & Điểm nghiên cứu mở
              </h5>
              <p className="mt-1.5 text-xs text-[#F4F0E7]/90 leading-relaxed">
                {deepDive.historiographicalDebate}
              </p>
            </div>
          )}

          {/* Sources & Save Note */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#806744]/25">
            <div className="text-xs text-[#F4F0E7]/75">
              <span className="text-[#C6A15B] font-medium">Nguồn tham khảo: </span>
              {deepDive.sources.join(' · ')}
            </div>
            <button
              type="button"
              disabled={savingNote}
              onClick={handleSaveNote}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#171C29] hover:bg-[#1e2436] text-[#F4F0E7] border border-[#C6A15B]/45 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
            >
              {isSaved ? (
                <BookmarkCheck className="w-4 h-4 text-[#C6A15B]" />
              ) : (
                <BookmarkPlus className="w-4 h-4 text-[#C6A15B]" />
              )}
              {isSaved ? 'Đã lưu sổ tay' : 'Lưu vào sổ tay'}
            </button>
          </div>
          {noteFeedback && <p className="text-xs text-[#C6A15B]">{noteFeedback}</p>}

          {/* Interactive Historical Tutor Follow-Up (only expands when needed) */}
          <div className="pt-3 border-t border-[#806744]/30 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#C6A15B]" />
                <h5 className="text-xs font-semibold tracking-wider uppercase text-[#C6A15B]">
                  Hỏi đào sâu thêm cùng Trợ lý Lịch sử
                </h5>
              </div>
              <button
                type="button"
                onClick={() => setShowAiTutor((v) => !v)}
                className="px-3 py-1.5 rounded-lg bg-[#171C29] hover:bg-[#1e2638] border border-[#C6A15B]/45 text-xs font-semibold text-[#F0D08A] cursor-pointer"
              >
                {showAiTutor ? 'Ẩn Trợ lý AI' : 'Mở Hỏi đáp AI'}
              </button>
            </div>

            {showAiTutor && (
              <div className="space-y-3">
                {deepDive.followUpSuggestions.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {deepDive.followUpSuggestions.map((sug) => (
                      <button
                        key={sug}
                        type="button"
                        disabled={aiLoading}
                        onClick={() => void askDeepQuestion(sug)}
                        className="px-3 py-1.5 text-left text-xs rounded-lg bg-[#171C29] hover:bg-[#232b40] text-[#F4F0E7]/90 border border-[#806744]/40 transition-colors cursor-pointer disabled:opacity-50"
                      >
                        {sug}
                      </button>
                    ))}
                  </div>
                )}

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void askDeepQuestion(followUpInput);
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    value={followUpInput}
                    onChange={(e) => setFollowUpInput(e.target.value)}
                    placeholder="Đặt câu hỏi 'Vì sao...' để đào sâu bối cảnh sự kiện này..."
                    className="flex-1 min-w-0 px-3.5 py-2.5 text-sm rounded-lg bg-[#171C29] border border-[#806744]/45 text-[#F4F0E7] placeholder:text-[#F4F0E7]/45 focus:outline-none focus:border-[#C6A15B]"
                  />
                  <button
                    type="submit"
                    disabled={aiLoading || !followUpInput.trim()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                  >
                    {aiLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    Phân tích
                  </button>
                </form>

                {aiError && (
                  <div className="p-3 rounded-lg bg-amber-950/50 border border-amber-600/40 text-xs text-amber-200">
                    {aiError}
                  </div>
                )}

                {aiResponse && (
                  <div className="p-4 rounded-lg bg-[#171C29] border border-[#C6A15B]/40 text-sm text-[#F4F0E7]/95 leading-relaxed whitespace-pre-line">
                    {aiResponse}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
