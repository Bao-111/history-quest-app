import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, CheckCircle2, Eye, RotateCcw, Scissors, Search, Trophy, XCircle } from 'lucide-react';
import { DETECTIVE_CASES } from '../../data/gameModesData';
import { getImageAsset } from '../../data/imageRegistry';
import { HistoricalMedia } from '../../components/HistoricalMedia';
import { DeepDivePanel } from '../../components/DeepDivePanel';
import { useAuth } from '../../contexts/AuthContext';
import type { ConcreteDifficulty } from '../../types/history';

interface HistoryDetectiveGameProps {
  topicId?: string;
  difficulty: ConcreteDifficulty;
  onExit: () => void;
}

function shuffleArr<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function HistoryDetectiveGame({ topicId, difficulty, onExit }: HistoryDetectiveGameProps) {
  const { recordGameResult } = useAuth();
  const [replaySeed, setReplaySeed] = useState(0);

  const orderedCases = useMemo(() => {
    const base =
      !topicId || topicId === 'all'
        ? DETECTIVE_CASES
        : [
            ...DETECTIVE_CASES.filter((c) => c.categoryId === topicId),
            ...DETECTIVE_CASES.filter((c) => c.categoryId !== topicId),
          ];
    const seenImgs = new Set<string>();
    const unique = base.filter((c) => {
      if (seenImgs.has(c.imageId)) return false;
      seenImgs.add(c.imageId);
      return true;
    });
    return unique.map((c) => {
      const tagged = shuffleArr(c.options.map((text, idx) => ({ text, isCorrect: idx === c.correctIndex })));
      return {
        ...c,
        options: tagged.map((t) => t.text) as [string, string, string, string],
        correctIndex: Math.max(0, tagged.findIndex((t) => t.isCorrect)),
      };
    });
  }, [topicId, replaySeed]);

  const [caseIdx, setCaseIdx] = useState(0);
  const [revealedClues, setRevealedClues] = useState(1);
  const [eliminated, setEliminated] = useState<number[]>([]);
  const [fiftyLeft, setFiftyLeft] = useState(2);
  const [lifelinesUsed, setLifelinesUsed] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const startedAtRef = useRef(Date.now());

  useEffect(() => {
    setCaseIdx(0);
    setRevealedClues(1);
    setEliminated([]);
    setFiftyLeft(2);
    setLifelinesUsed(0);
    setChosen(null);
    setScore(0);
    setCorrectCount(0);
    setFinished(false);
    startedAtRef.current = Date.now();
  }, [topicId]);

  const currentCase = orderedCases[caseIdx] ?? orderedCases[0];
  const backdrop = getImageAsset(currentCase.backdropImageId);

  const potentialPoints = revealedClues === 1 ? 300 : revealedClues === 2 ? 220 : 150;

  const handleRevealClue = () => {
    if (chosen !== null || revealedClues >= 3) return;
    setRevealedClues((c) => c + 1);
  };

  const handleFifty = () => {
    if (chosen !== null || fiftyLeft <= 0 || eliminated.length > 0) return;
    const wrongs = [0, 1, 2, 3].filter((i) => i !== currentCase.correctIndex);
    setEliminated(wrongs.slice(0, 2));
    setFiftyLeft((n) => n - 1);
    setLifelinesUsed((n) => n + 1);
  };

  const handleAnswer = (idx: number) => {
    if (chosen !== null || eliminated.includes(idx)) return;
    setChosen(idx);
    if (idx === currentCase.correctIndex) {
      setScore((s) => s + potentialPoints);
      setCorrectCount((c) => c + 1);
    }
  };

  const handleNext = async () => {
    if (caseIdx + 1 >= orderedCases.length) {
      setFinished(true);
      const durationSeconds = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));
      try {
        await recordGameResult({
          mode: 'detective',
          topicId: topicId && topicId !== 'all' ? topicId : 'detective-cases',
          difficulty,
          score,
          correctCount,
          totalQuestions: orderedCases.length,
          xpEarned: Math.round(score * 0.45) + 60,
          durationSeconds,
          lifelinesUsed,
          maxStreak: correctCount,
        });
      } catch {
        // Handled in context
      }
      return;
    }
    setCaseIdx((i) => i + 1);
    setRevealedClues(1);
    setEliminated([]);
    setChosen(null);
  };

  const handleReplay = () => {
    setReplaySeed((s) => s + 1);
    setCaseIdx(0);
    setRevealedClues(1);
    setEliminated([]);
    setFiftyLeft(2);
    setLifelinesUsed(0);
    setChosen(null);
    setScore(0);
    setCorrectCount(0);
    setFinished(false);
    startedAtRef.current = Date.now();
  };

  if (finished) {
    return (
      <div className="rounded-2xl border border-[#C6A15B]/50 bg-[#171C29] p-6 sm:p-8 text-center space-y-5">
        <Trophy className="w-10 h-10 text-[#C6A15B] mx-auto" />
        <h2 className="font-museum text-3xl font-bold text-[#FFFFFF]">
          Phá án thành công {correctCount} / {orderedCases.length} hồ sơ lịch sử
        </h2>
        <p className="font-mono text-xl font-bold text-[#F0D08A] tabular-nums">
          Tổng điểm Thám tử: {score} điểm
        </p>
        <p className="text-sm text-[#F4F0E7]/80">
          Điểm số và kinh nghiệm đã được lưu vào hồ sơ bảo mật của bạn.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#101827] hover:bg-[#1e2638] text-[#F0D08A] border border-[#C6A15B]/55 font-bold text-sm cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Chơi lại
          </button>
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] font-bold text-sm cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại chọn trò chơi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative rounded-2xl overflow-hidden border border-[#C6A15B]/45 bg-[#101827] shadow-2xl">
      {backdrop.url && (
        <img
          src={backdrop.url}
          alt={backdrop.alt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none select-none"
        />
      )}
      <div className="absolute inset-0 bg-[#101827]/90 pointer-events-none" />

      <div className="relative z-10 p-5 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#806744]/35 pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#F0D08A] flex items-center gap-1.5">
              <Search className="w-3.5 h-3.5" />
              HISTORY DETECTIVE · HỒ SƠ {caseIdx + 1} / {orderedCases.length}
            </p>
            <h2 className="font-museum text-2xl font-bold text-[#FFFFFF] mt-1">
              {currentCase.codename}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold text-[#F0D08A] tabular-nums">
              ĐIỂM HIỆN TẠI: {score} · THƯỞNG VÒNG NÀY: +{potentialPoints}
            </span>
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#F0D08A] hover:text-[#FFFFFF] bg-[#171C29] border border-[#806744]/50 hover:border-[#C6A15B] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Quay lại
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Evidence Visual */}
          <div className="lg:col-span-6">
            <HistoricalMedia imageId={currentCase.imageId} aspectClass="aspect-[4/3]" showCaption />
          </div>

          {/* Progressive Clues & Deduction */}
          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-[#C6A15B]">
                  Hồ sơ manh mối ({revealedClues}/3)
                </p>
                <div className="flex items-center gap-2">
                  {revealedClues < 3 && chosen === null && (
                    <button
                      type="button"
                      onClick={handleRevealClue}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#171C29] hover:bg-[#232b40] text-[#F0D08A] border border-[#C6A15B]/50 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Mở thêm manh mối
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={chosen !== null || fiftyLeft <= 0 || eliminated.length > 0}
                    onClick={handleFifty}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#171C29] hover:bg-[#232b40] text-[#F4F0E7] border border-[#806744]/50 cursor-pointer disabled:opacity-40"
                  >
                    <Scissors className="w-3.5 h-3.5 text-[#C6A15B]" />
                    50/50 ({fiftyLeft})
                  </button>
                </div>
              </div>

              {currentCase.clues.slice(0, revealedClues).map((clue, idx) => (
                <div
                  key={clue}
                  className="p-3.5 rounded-xl bg-[#171C29] border border-[#C6A15B]/35 text-sm text-[#F4F0E7]/95 leading-relaxed"
                >
                  <span className="font-mono text-xs font-bold text-[#C6A15B] mr-2">0{idx + 1}.</span>
                  {clue}
                </div>
              ))}
            </div>

            <div className="space-y-2.5">
              <h3 className="font-museum text-lg font-bold text-[#FFFFFF]">{currentCase.question}</h3>
              {currentCase.options.map((opt, idx) => {
                const isElim = eliminated.includes(idx);
                const isRight = idx === currentCase.correctIndex;
                const isSel = chosen === idx;
                let cls =
                  'bg-[#171C29] hover:bg-[#1e2638] border-[#806744]/50 hover:border-[#C6A15B] text-[#FFFFFF]';
                if (isElim) cls = 'bg-[#101827]/50 border-[#806744]/20 text-[#F4F0E7]/30 line-through';
                else if (chosen !== null) {
                  if (isRight) cls = 'bg-emerald-950/80 border-emerald-400 text-emerald-100 font-semibold';
                  else if (isSel) cls = 'bg-red-950/80 border-red-400 text-red-100';
                  else cls = 'bg-[#171C29]/60 border-[#806744]/25 text-[#F4F0E7]/55';
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={chosen !== null || isElim}
                    onClick={() => handleAnswer(idx)}
                    className={`w-full p-3.5 rounded-xl border text-left text-sm flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    <span>{opt}</span>
                    {chosen !== null && isRight && <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />}
                    {chosen !== null && isSel && !isRight && <XCircle className="w-5 h-5 text-red-300 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {chosen !== null && (
          <div className="pt-4 border-t border-[#806744]/35 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-bold text-[#F0D08A]">
                Lời giải hồ sơ: {currentCase.solutionTitle}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById('detective-deep-dive')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                  className="px-3.5 py-2.5 rounded-xl bg-[#171C29] hover:bg-[#1e2638] text-[#F0D08A] border border-[#C6A15B]/50 font-semibold text-xs cursor-pointer"
                >
                  Lướt xuống Giải mã ↓
                </button>
                <button
                  type="button"
                  onClick={() => void handleNext()}
                  className="px-5 py-2.5 rounded-xl bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] font-bold text-sm cursor-pointer"
                >
                  {caseIdx + 1 >= orderedCases.length ? 'Hoàn tất phiên Thám tử' : 'Hồ sơ tiếp theo →'}
                </button>
              </div>
            </div>
            <div id="detective-deep-dive">
              <DeepDivePanel
                targetType="question"
                targetId={currentCase.id}
                topicTitle={currentCase.solutionTitle}
                era={currentCase.codename}
                questionPrompt={currentCase.question}
                correctAnswer={currentCase.solutionTitle}
                deepDive={currentCase.deepDive}
                defaultOpen
              />
            </div>
            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#806744]/25">
              <button
                type="button"
                onClick={onExit}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#171C29] border border-[#806744]/50 hover:border-[#C6A15B] text-xs font-semibold text-[#F0D08A] cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Quay lại chọn trò chơi
              </button>
              <button
                type="button"
                onClick={() => void handleNext()}
                className="px-5 py-2 rounded-lg bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] font-bold text-xs cursor-pointer"
              >
                {caseIdx + 1 >= orderedCases.length ? 'Hoàn tất phiên Thám tử' : 'Hồ sơ tiếp theo →'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
