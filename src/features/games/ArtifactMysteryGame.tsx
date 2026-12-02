import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, CheckCircle2, Compass, Lightbulb, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { ARTIFACT_CASES } from '../../data/gameModesData';
import { getImageAsset } from '../../data/imageRegistry';
import { HistoricalMedia } from '../../components/HistoricalMedia';
import { DeepDivePanel } from '../../components/DeepDivePanel';
import { useAuth } from '../../contexts/AuthContext';
import type { ConcreteDifficulty } from '../../types/history';

interface ArtifactMysteryGameProps {
  topicId?: string;
  difficulty: ConcreteDifficulty;
  onExit: () => void;
}

function shuffleChoices(options: [string, string, string, string], correctIdx: number) {
  const tagged = options.map((text, idx) => ({ text, isCorrect: idx === correctIdx }));
  for (let i = tagged.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tagged[i], tagged[j]] = [tagged[j], tagged[i]];
  }
  return {
    options: tagged.map((t) => t.text) as [string, string, string, string],
    correctIndex: Math.max(0, tagged.findIndex((t) => t.isCorrect)),
  };
}

export function ArtifactMysteryGame({ topicId, difficulty, onExit }: ArtifactMysteryGameProps) {
  const { recordGameResult } = useAuth();
  const [replaySeed, setReplaySeed] = useState(0);

  const orderedArtifacts = useMemo(() => {
    const base =
      !topicId || topicId === 'all'
        ? ARTIFACT_CASES
        : [
            ...ARTIFACT_CASES.filter((a) => a.categoryId === topicId),
            ...ARTIFACT_CASES.filter((a) => a.categoryId !== topicId),
          ];
    const seenImgs = new Set<string>();
    const unique = base.filter((a) => {
      if (seenImgs.has(a.imageId)) return false;
      seenImgs.add(a.imageId);
      return true;
    });
    return unique.map((a) => {
      const origin = shuffleChoices(a.originOptions, a.correctOriginIndex);
      const era = shuffleChoices(a.eraOptions, a.correctEraIndex);
      const purpose = shuffleChoices(a.purposeOptions, a.correctPurposeIndex);
      return {
        ...a,
        originOptions: origin.options,
        correctOriginIndex: origin.correctIndex,
        eraOptions: era.options,
        correctEraIndex: era.correctIndex,
        purposeOptions: purpose.options,
        correctPurposeIndex: purpose.correctIndex,
      };
    });
  }, [topicId, replaySeed]);

  const [caseIdx, setCaseIdx] = useState(0);
  const [originChoice, setOriginChoice] = useState<number | null>(null);
  const [eraChoice, setEraChoice] = useState<number | null>(null);
  const [purposeChoice, setPurposeChoice] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [showCuratorHint, setShowCuratorHint] = useState(false);
  const [lifelinesUsed, setLifelinesUsed] = useState(0);

  const [totalScore, setTotalScore] = useState(0);
  const [totalCorrectFields, setTotalCorrectFields] = useState(0);
  const [finished, setFinished] = useState(false);
  const startedAtRef = useRef(Date.now());

  useEffect(() => {
    setCaseIdx(0);
    setOriginChoice(null);
    setEraChoice(null);
    setPurposeChoice(null);
    setSubmitted(false);
    setShowCuratorHint(false);
    setLifelinesUsed(0);
    setTotalScore(0);
    setTotalCorrectFields(0);
    setFinished(false);
    startedAtRef.current = Date.now();
  }, [topicId]);

  const currentArtifact = orderedArtifacts[caseIdx] ?? orderedArtifacts[0];
  const backdrop = getImageAsset(currentArtifact.backdropImageId);

  const canSubmit = originChoice !== null && eraChoice !== null && purposeChoice !== null && !submitted;

  const handleSubmitInspection = () => {
    if (!canSubmit) return;
    let right = 0;
    if (originChoice === currentArtifact.correctOriginIndex) right++;
    if (eraChoice === currentArtifact.correctEraIndex) right++;
    if (purposeChoice === currentArtifact.correctPurposeIndex) right++;

    const gained = right * 120 + (right === 3 ? 100 : 0);
    setTotalScore((s) => s + gained);
    setTotalCorrectFields((c) => c + right);
    setSubmitted(true);
  };

  const handleNextArtifact = async () => {
    if (caseIdx + 1 >= orderedArtifacts.length) {
      setFinished(true);
      const durationSeconds = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));
      try {
        await recordGameResult({
          mode: 'artifact',
          topicId: topicId && topicId !== 'all' ? topicId : 'museum-artifacts',
          difficulty,
          score: totalScore,
          correctCount: totalCorrectFields,
          totalQuestions: orderedArtifacts.length * 3,
          xpEarned: Math.round(totalScore * 0.4) + 70,
          durationSeconds,
          lifelinesUsed,
          maxStreak: totalCorrectFields,
        });
      } catch {
        // Handled in context
      }
      return;
    }

    setCaseIdx((i) => i + 1);
    setOriginChoice(null);
    setEraChoice(null);
    setPurposeChoice(null);
    setSubmitted(false);
    setShowCuratorHint(false);
  };

  const handleReplay = () => {
    setReplaySeed((s) => s + 1);
    setCaseIdx(0);
    setOriginChoice(null);
    setEraChoice(null);
    setPurposeChoice(null);
    setSubmitted(false);
    setShowCuratorHint(false);
    setLifelinesUsed(0);
    setTotalScore(0);
    setTotalCorrectFields(0);
    setFinished(false);
    startedAtRef.current = Date.now();
  };

  if (finished) {
    return (
      <div className="rounded-2xl border border-[#C6A15B]/50 bg-[#171C29] p-6 sm:p-8 text-center space-y-5">
        <Trophy className="w-10 h-10 text-[#C6A15B] mx-auto" />
        <h2 className="font-museum text-3xl font-bold text-[#FFFFFF]">
          Hoàn tất Giám định {orderedArtifacts.length} Bảo vật Bảo tàng
        </h2>
        <p className="font-mono text-xl font-bold text-[#F0D08A] tabular-nums">
          Chính xác {totalCorrectFields} / {orderedArtifacts.length * 3} tiêu chí · {totalScore} điểm
        </p>
        <p className="text-sm text-[#F4F0E7]/80">
          Hồ sơ giám định và huy hiệu Giám tuyển Cổ vật đã được cập nhật vào tài khoản của bạn.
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
          className={`absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none select-none ${
            backdrop.cropBottom ? 'backdrop-crop-taskbar' : ''
          }`}
        />
      )}
      <div className="absolute inset-0 bg-[#101827]/90 pointer-events-none" />

      <div className="relative z-10 p-5 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#806744]/35 pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#F0D08A] flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              ARTIFACT MYSTERY · MÃ HIỆN VẬT {currentArtifact.accessionNumber} ({caseIdx + 1}/{orderedArtifacts.length})
            </p>
            <h2 className="font-museum text-2xl font-bold text-[#FFFFFF] mt-1">
              {submitted ? currentArtifact.artifactName : 'Giám định Hiện vật Bảo tàng'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {!submitted && (
              <button
                type="button"
                disabled={showCuratorHint}
                onClick={() => {
                  setShowCuratorHint(true);
                  setLifelinesUsed((n) => n + 1);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#171C29] hover:bg-[#232b40] text-[#F0D08A] border border-[#C6A15B]/50 cursor-pointer disabled:opacity-40"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                Gợi ý Giám tuyển
              </button>
            )}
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
          {/* Left: Artifact Visual Inspection */}
          <div className="lg:col-span-5 space-y-4">
            <HistoricalMedia
              imageId={currentArtifact.imageId}
              aspectClass="aspect-[4/3]"
              showCaption={submitted}
              showMetadataToggle={submitted}
            />
            <div className="p-4 rounded-xl bg-[#171C29] border border-[#806744]/40 space-y-2 text-xs">
              <p className="font-bold text-[#C6A15B]">Hồ sơ quan sát vật lý:</p>
              <p className="text-[#F4F0E7]/90 leading-relaxed">{currentArtifact.visualClues}</p>
              {showCuratorHint && (
                <p className="pt-2 border-t border-[#806744]/30 text-[#F0D08A]">
                  <span className="font-bold">Chất liệu &amp; Kích thước: </span>
                  {currentArtifact.materialAndDimensions}
                </p>
              )}
            </div>
          </div>

          {/* Right: 3-Stage Curator Assessment */}
          <div className="lg:col-span-7 space-y-5">
            {/* Step 1: Origin */}
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F0D08A]">
                1. Xác định Nền văn minh / Nguồn gốc
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {currentArtifact.originOptions.map((opt, idx) => {
                  const isSel = originChoice === idx;
                  const isRight = idx === currentArtifact.correctOriginIndex;
                  const style = submitted
                    ? isRight
                      ? 'bg-emerald-950/75 border-emerald-400 text-emerald-100 font-semibold'
                      : isSel
                        ? 'bg-red-950/75 border-red-400 text-red-100'
                        : 'bg-[#171C29]/60 border-[#806744]/25 text-[#F4F0E7]/50'
                    : isSel
                      ? 'bg-[#C6A15B] text-[#101827] border-[#C6A15B] font-bold'
                      : 'bg-[#171C29] hover:border-[#C6A15B] text-[#F4F0E7] border-[#806744]/45';
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={submitted}
                      onClick={() => setOriginChoice(idx)}
                      className={`p-3 rounded-lg border text-left text-xs leading-snug cursor-pointer disabled:cursor-default ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Era */}
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F0D08A]">
                2. Giám định Niên đại
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {currentArtifact.eraOptions.map((opt, idx) => {
                  const isSel = eraChoice === idx;
                  const isRight = idx === currentArtifact.correctEraIndex;
                  const style = submitted
                    ? isRight
                      ? 'bg-emerald-950/75 border-emerald-400 text-emerald-100 font-semibold'
                      : isSel
                        ? 'bg-red-950/75 border-red-400 text-red-100'
                        : 'bg-[#171C29]/60 border-[#806744]/25 text-[#F4F0E7]/50'
                    : isSel
                      ? 'bg-[#C6A15B] text-[#101827] border-[#C6A15B] font-bold'
                      : 'bg-[#171C29] hover:border-[#C6A15B] text-[#F4F0E7] border-[#806744]/45';
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={submitted}
                      onClick={() => setEraChoice(idx)}
                      className={`p-3 rounded-lg border text-left text-xs leading-snug cursor-pointer disabled:cursor-default ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Purpose */}
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F0D08A]">
                3. Giải mã Công năng &amp; Ý nghĩa lịch sử
              </p>
              <div className="space-y-2">
                {currentArtifact.purposeOptions.map((opt, idx) => {
                  const isSel = purposeChoice === idx;
                  const isRight = idx === currentArtifact.correctPurposeIndex;
                  const style = submitted
                    ? isRight
                      ? 'bg-emerald-950/75 border-emerald-400 text-emerald-100 font-semibold'
                      : isSel
                        ? 'bg-red-950/75 border-red-400 text-red-100'
                        : 'bg-[#171C29]/60 border-[#806744]/25 text-[#F4F0E7]/50'
                    : isSel
                      ? 'bg-[#C6A15B] text-[#101827] border-[#C6A15B] font-bold'
                      : 'bg-[#171C29] hover:border-[#C6A15B] text-[#F4F0E7] border-[#806744]/45';
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={submitted}
                      onClick={() => setPurposeChoice(idx)}
                      className={`w-full p-3 rounded-lg border text-left text-xs leading-relaxed cursor-pointer disabled:cursor-default ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {!submitted && (
              <button
                type="button"
                disabled={!canSubmit}
                onClick={handleSubmitInspection}
                className="w-full py-3 rounded-xl bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] font-bold text-sm cursor-pointer disabled:opacity-40"
              >
                Xác nhận Hồ sơ Giám định
              </button>
            )}
          </div>
        </div>

        {submitted && (
          <div className="pt-4 border-t border-[#806744]/35 space-y-4">
            <div className="p-4 rounded-xl bg-[#171C29] border border-[#C6A15B]/45 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm font-bold text-[#F0D08A] flex items-center gap-2">
                  {originChoice === currentArtifact.correctOriginIndex &&
                  eraChoice === currentArtifact.correctEraIndex &&
                  purposeChoice === currentArtifact.correctPurposeIndex ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                  ) : (
                    <XCircle className="w-4 h-4 text-amber-300" />
                  )}
                  Bản giám định chính thức: {currentArtifact.artifactName}
                </p>
                <p className="text-xs text-[#F4F0E7]/90 leading-relaxed">{currentArtifact.curatorBrief}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById('artifact-deep-dive')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                  className="px-3.5 py-2.5 rounded-xl bg-[#101827] hover:bg-[#1e2638] text-[#F0D08A] border border-[#C6A15B]/50 font-semibold text-xs whitespace-nowrap cursor-pointer"
                >
                  Lướt xuống Giải mã ↓
                </button>
                <button
                  type="button"
                  onClick={() => void handleNextArtifact()}
                  className="px-5 py-2.5 rounded-xl bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] font-bold text-sm whitespace-nowrap cursor-pointer"
                >
                  {caseIdx + 1 >= orderedArtifacts.length ? 'Xem tổng kết giám định' : 'Hiện vật tiếp theo →'}
                </button>
              </div>
            </div>

            <div id="artifact-deep-dive">
              <DeepDivePanel
                targetType="artifact"
                targetId={currentArtifact.id}
                topicTitle={currentArtifact.artifactName}
                era={currentArtifact.eraOptions[currentArtifact.correctEraIndex]}
                questionPrompt={`Giám định hiện vật: ${currentArtifact.artifactName}`}
                correctAnswer={`${currentArtifact.originOptions[currentArtifact.correctOriginIndex]} — ${currentArtifact.eraOptions[currentArtifact.correctEraIndex]}`}
                deepDive={currentArtifact.deepDive}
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
                onClick={() => void handleNextArtifact()}
                className="px-5 py-2 rounded-lg bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] font-bold text-xs cursor-pointer"
              >
                {caseIdx + 1 >= orderedArtifacts.length ? 'Xem tổng kết giám định' : 'Hiện vật tiếp theo →'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
