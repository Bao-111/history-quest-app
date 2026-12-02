import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowUp, CheckCircle2, Lightbulb, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { TIMELINE_EVENTS } from '../../data/gameModesData';
import { getCategoryById } from '../../data/categories';
import { getImageAsset } from '../../data/imageRegistry';
import { useAuth } from '../../contexts/AuthContext';
import type { ConcreteDifficulty, TimelineEventItem } from '../../types/history';

interface TimelineChallengeGameProps {
  topicId?: string;
  difficulty: ConcreteDifficulty;
  onExit: () => void;
}

function pickEvents(count: number, topicId?: string): TimelineEventItem[] {
  const hasTopic = Boolean(topicId && topicId !== 'all');
  const matching = hasTopic
    ? TIMELINE_EVENTS.filter((e) => e.categoryId === topicId).sort(() => Math.random() - 0.5)
    : [];
  const rest = (
    hasTopic ? TIMELINE_EVENTS.filter((e) => e.categoryId !== topicId) : [...TIMELINE_EVENTS]
  ).sort(() => Math.random() - 0.5);

  const picked = [...matching, ...rest].slice(0, count);
  // Ensure initial display order is not already perfectly sorted
  const sortedIds = [...picked].sort((a, b) => a.year - b.year).map((e) => e.id).join(',');
  const display = [...picked].sort(() => Math.random() - 0.5);
  if (display.map((e) => e.id).join(',') === sortedIds && display.length >= 2) {
    [display[0], display[1]] = [display[1], display[0]];
  }
  return display;
}

export function TimelineChallengeGame({ topicId, difficulty, onExit }: TimelineChallengeGameProps) {
  const { recordGameResult } = useAuth();
  const eventCount = difficulty === 'hard' ? 6 : difficulty === 'medium' ? 5 : 4;

  const [items, setItems] = useState<TimelineEventItem[]>(() => pickEvents(eventCount, topicId));
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const startedAtRef = useRef(Date.now());

  useEffect(() => {
    setItems(pickEvents(eventCount, topicId));
    setSelectedIdx(null);
    setChecked(false);
    setHintUsed(false);
    setPinnedId(null);
    startedAtRef.current = Date.now();
  }, [eventCount, topicId]);

  const correctOrder = useMemo(() => [...items].sort((a, b) => a.year - b.year), [items]);
  const selectedCategory = topicId && topicId !== 'all' ? getCategoryById(topicId) : undefined;
  const seaCaveBg = selectedCategory
    ? getImageAsset(selectedCategory.coverImageId).url
      ? getImageAsset(selectedCategory.coverImageId)
      : getImageAsset(selectedCategory.backdropImageId)
    : getImageAsset('BG-SEA-CAVE');

  const moveItem = (index: number, delta: -1 | 1) => {
    if (checked) return;
    const target = index + delta;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    setItems(next);
    setSelectedIdx(null);
  };

  const handleCardSwapClick = (index: number) => {
    if (checked) return;
    if (selectedIdx === null) {
      setSelectedIdx(index);
    } else if (selectedIdx === index) {
      setSelectedIdx(null);
    } else {
      const next = [...items];
      [next[selectedIdx], next[index]] = [next[index], next[selectedIdx]];
      setItems(next);
      setSelectedIdx(null);
    }
  };

  const useAnchorLifeline = () => {
    if (checked || hintUsed) return;
    // Pin the earliest event directly into slot 0
    const earliest = correctOrder[0];
    const rest = items.filter((e) => e.id !== earliest.id);
    setItems([earliest, ...rest]);
    setPinnedId(earliest.id);
    setHintUsed(true);
    setSelectedIdx(null);
  };

  const handleSubmitOrder = async () => {
    if (checked) return;
    setChecked(true);
    setSaving(true);

    const correctPositions = items.filter((item, idx) => item.id === correctOrder[idx].id).length;
    const score = correctPositions * 150 + (correctPositions === items.length ? 250 : 0);
    const xpEarned = Math.round(score * 0.4) + 50;
    const durationSeconds = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));

    try {
      await recordGameResult({
        mode: 'timeline',
        topicId: topicId && topicId !== 'all' ? topicId : 'world-chronology',
        difficulty,
        score,
        correctCount: correctPositions,
        totalQuestions: items.length,
        xpEarned,
        durationSeconds,
        lifelinesUsed: hintUsed ? 1 : 0,
        maxStreak: correctPositions,
      });
    } catch {
      // Handled in context
    } finally {
      setSaving(false);
    }
  };

  const handleReplay = () => {
    setItems(pickEvents(eventCount, topicId));
    setSelectedIdx(null);
    setChecked(false);
    setHintUsed(false);
    setPinnedId(null);
    startedAtRef.current = Date.now();
  };

  const correctCount = checked
    ? items.filter((item, idx) => item.id === correctOrder[idx].id).length
    : 0;

  return (
    <div className="relative rounded-2xl overflow-hidden border border-[#C6A15B]/45 bg-[#101827] shadow-2xl">
      {seaCaveBg.url && (
        <img
          src={seaCaveBg.url}
          alt={seaCaveBg.alt}
          referrerPolicy="no-referrer"
          className={`absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none select-none ${
            seaCaveBg.cropBottom ? 'backdrop-crop-taskbar' : ''
          }`}
        />
      )}
      <div className="absolute inset-0 bg-[#101827]/88 pointer-events-none" />

      <div className="relative z-10 p-5 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#806744]/35 pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#F0D08A]">
              TIMELINE CHALLENGE · SẮP XẾP NIÊN BIỂU TỪ SỚM NHẤT ĐẾN MUỘN NHẤT
            </p>
            <h2 className="font-museum text-2xl font-bold text-[#FFFFFF] mt-1">
              Khôi phục Trật tự Thời gian ({items.length} sự kiện)
            </h2>
            <p className="text-xs text-[#F4F0E7]/80 mt-1">
              Dùng nút mũi tên Lên/Xuống hoặc bấm chọn hai thẻ để hoán đổi vị trí từ cổ xưa nhất (trên cùng) đến gần hiện đại nhất (dưới cùng).
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {!checked && (
              <button
                type="button"
                disabled={hintUsed}
                onClick={useAnchorLifeline}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#171C29] hover:bg-[#232b40] text-[#F4F0E7] border border-[#C6A15B]/50 cursor-pointer disabled:opacity-40 whitespace-nowrap"
              >
                <Lightbulb className="w-3.5 h-3.5 text-[#C6A15B]" />
                Ghim mốc sớm nhất ({hintUsed ? 0 : 1})
              </button>
            )}
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-[#F0D08A] hover:text-[#FFFFFF] bg-[#171C29] border border-[#806744]/50 hover:border-[#C6A15B] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Quay lại
            </button>
          </div>
        </div>

        {/* Ordered Cards List */}
        <div className="space-y-3">
          {items.map((ev, idx) => {
            const asset = getImageAsset(ev.imageId);
            const isCorrectSlot = checked && ev.id === correctOrder[idx].id;
            const correctRank = correctOrder.findIndex((c) => c.id === ev.id) + 1;
            const isSelected = selectedIdx === idx;
            const isPinned = pinnedId === ev.id;

            return (
              <div
                key={ev.id}
                onClick={() => handleCardSwapClick(idx)}
                className={`p-3.5 sm:p-4 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center gap-4 ${
                  !checked ? 'cursor-pointer' : ''
                } ${
                  checked
                    ? isCorrectSlot
                      ? 'bg-emerald-950/45 border-emerald-400/70'
                      : 'bg-amber-950/45 border-amber-400/70'
                    : isSelected
                      ? 'bg-[#1e2638] border-[#C6A15B]'
                      : 'bg-[#171C29] border-[#806744]/40 hover:border-[#C6A15B]/75'
                }`}
              >
                {/* Position index */}
                <div className="flex items-center gap-3 shrink-0">
                  <span className="w-8 h-8 rounded-lg bg-[#101827] border border-[#C6A15B]/50 font-mono text-sm font-bold text-[#F0D08A] flex items-center justify-center tabular-nums">
                    {idx + 1}
                  </span>
                  <div className="w-24 h-16 rounded-lg overflow-hidden bg-[#0e1522] border border-[#806744]/35 shrink-0">
                    {asset.url ? (
                      <img
                        src={asset.url}
                        alt={asset.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover ${asset.cropBottom ? 'backdrop-crop-taskbar' : ''}`}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[10px] font-mono text-[#C6A15B] p-1 text-center">
                        Bản đồ {ev.region.split('·')[0]}
                      </div>
                    )}
                  </div>
                </div>

                {/* Event Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#C6A15B]">
                    <span>{ev.region}</span>
                    {isPinned && <span className="font-bold text-emerald-300">· Đã ghim mốc sớm nhất</span>}
                    {checked && (
                      <span className="font-mono font-bold text-[#F0D08A]">
                        · Niên đại: {ev.yearDisplay}
                      </span>
                    )}
                  </div>
                  <h3 className="font-museum text-base sm:text-lg font-bold text-[#FFFFFF] mt-0.5">
                    {ev.title}
                  </h3>
                  <p className="text-xs text-[#F4F0E7]/80 mt-1 leading-relaxed">{ev.summary}</p>
                  {checked && !isCorrectSlot && (
                    <p className="text-xs text-amber-200 font-semibold mt-1">
                      Vị trí đúng theo niên biểu: #{correctRank} ({ev.yearDisplay})
                    </p>
                  )}
                </div>

                {/* Move Controls or Status */}
                <div className="flex items-center gap-1.5 shrink-0" onClick={(e) => e.stopPropagation()}>
                  {!checked ? (
                    <>
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveItem(idx, -1)}
                        aria-label="Di chuyển lên sớm hơn"
                        className="p-2 rounded-lg bg-[#101827] hover:bg-[#232b40] text-[#F4F0E7] border border-[#806744]/40 cursor-pointer disabled:opacity-30"
                      >
                        <ArrowUp className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === items.length - 1}
                        onClick={() => moveItem(idx, 1)}
                        aria-label="Di chuyển xuống muộn hơn"
                        className="p-2 rounded-lg bg-[#101827] hover:bg-[#232b40] text-[#F4F0E7] border border-[#806744]/40 cursor-pointer disabled:opacity-30"
                      >
                        <ArrowDown className="w-4 h-4" />
                      </button>
                    </>
                  ) : isCorrectSlot ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-300" />
                  ) : (
                    <XCircle className="w-6 h-6 text-amber-300" />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Submit or Result Summary */}
        {!checked ? (
          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => void handleSubmitOrder()}
              className="px-6 py-3 rounded-xl bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] font-bold text-sm cursor-pointer"
            >
              Kiểm tra Trình tự Thời gian
            </button>
          </div>
        ) : (
          <div className="p-5 rounded-xl bg-[#171C29] border border-[#C6A15B]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Trophy className="w-7 h-7 text-[#C6A15B] shrink-0" />
              <div>
                <p className="font-museum text-xl font-bold text-[#FFFFFF]">
                  Chính xác {correctCount} / {items.length} mốc niên đại
                </p>
                <p className="text-xs text-[#F4F0E7]/80 mt-0.5">
                  {saving ? 'Đang lưu thành tích lên Firestore...' : 'Điểm kinh nghiệm và tiến trình đã được lưu vào hồ sơ.'}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onExit}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#101827] hover:bg-[#1e2638] text-[#F0D08A] border border-[#C6A15B]/55 font-bold text-sm cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Quay lại
              </button>
              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] font-bold text-sm cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Thử bộ sự kiện mới
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
