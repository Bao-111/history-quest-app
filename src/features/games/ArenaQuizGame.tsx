import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Compass,
  HelpCircle,
  Lightbulb,
  PlusCircle,
  RotateCcw,
  Scissors,
  ShieldAlert,
  Trophy,
  XCircle,
} from 'lucide-react';
import { getImageAsset } from '../../data/imageRegistry';
import { QUIZ_QUESTIONS } from '../../data/questions';
import { HistoricalMedia } from '../../components/HistoricalMedia';
import { DeepDivePanel } from '../../components/DeepDivePanel';
import { useAuth } from '../../contexts/AuthContext';
import type { ConcreteDifficulty, QuizQuestion } from '../../types/history';

interface ArenaQuizGameProps {
  variant: 'arena' | 'blitz60';
  topicId: string;
  difficulty: ConcreteDifficulty;
  onExit: () => void;
  customQuestions?: QuizQuestion[];
  customTopicLabel?: string;
}

interface AnsweredLog {
  question: QuizQuestion;
  chosenIndex: number | null;
  isCorrect: boolean;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function shuffleQuestionOptions(q: QuizQuestion): QuizQuestion {
  const tagged = q.options.map((text, idx) => ({
    text,
    isCorrect: idx === q.correctIndex,
  }));
  const shuffled = shuffle(tagged);
  const nextCorrectIndex = Math.max(
    0,
    shuffled.findIndex((item) => item.isCorrect)
  );
  return {
    ...q,
    options: shuffled.map((item) => item.text) as [string, string, string, string],
    correctIndex: nextCorrectIndex,
  };
}

export function ArenaQuizGame({
  variant,
  topicId,
  difficulty,
  onExit,
  customQuestions,
  customTopicLabel,
}: ArenaQuizGameProps) {
  const { recordGameResult } = useAuth();
  const [replaySeed, setReplaySeed] = useState(0);

  const questionDeck = useMemo(() => {
    const deduplicateByImage = (list: QuizQuestion[]): QuizQuestion[] => {
      const seenImages = new Set<string>();
      const uniqueFirst: QuizQuestion[] = [];
      for (const q of list) {
        if (!seenImages.has(q.imageId)) {
          seenImages.add(q.imageId);
          uniqueFirst.push(shuffleQuestionOptions(q));
        }
      }
      return uniqueFirst;
    };

    if (customQuestions && customQuestions.length > 0) {
      return deduplicateByImage(customQuestions);
    }

    const topicFiltered = QUIZ_QUESTIONS.filter(
      (q) => topicId === 'all' || q.categoryId === topicId
    );
    const topicOthers = QUIZ_QUESTIONS.filter(
      (q) => !topicFiltered.some((p) => p.id === q.id)
    );

    const sortByDiff = (items: QuizQuestion[]) => [
      ...shuffle(items.filter((q) => q.difficulty === difficulty)),
      ...shuffle(items.filter((q) => q.difficulty !== difficulty)),
    ];

    const prioritizedPool = [...sortByDiff(topicFiltered), ...sortByDiff(topicOthers)];
    const uniqueVisualDeck = deduplicateByImage(prioritizedPool);
    return variant === 'arena'
      ? uniqueVisualDeck.slice(0, Math.min(8, uniqueVisualDeck.length))
      : uniqueVisualDeck;
  }, [customQuestions, topicId, difficulty, variant, replaySeed]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [timeLeft, setTimeLeft] = useState(variant === 'arena' ? 35 : 60);
  const [finished, setFinished] = useState(false);
  const [logs, setLogs] = useState<AnsweredLog[]>([]);

  // Lifelines state (available on demand per user request!)
  const [eliminatedIndices, setEliminatedIndices] = useState<number[]>([]);
  const [showDocClue, setShowDocClue] = useState(false);
  const [showGeoHint, setShowGeoHint] = useState(false);
  const [fiftyRemaining, setFiftyRemaining] = useState(variant === 'arena' ? 2 : 1);
  const [clueRemaining, setClueRemaining] = useState(variant === 'arena' ? 2 : 1);
  const [geoRemaining, setGeoRemaining] = useState(variant === 'arena' ? 2 : 1);
  const [timeBoostRemaining, setTimeBoostRemaining] = useState(1);
  const [lifelinesUsedCount, setLifelinesUsedCount] = useState(0);

  const [savingResult, setSavingResult] = useState(false);
  const [savedBadges, setSavedBadges] = useState<string[]>([]);
  const [savedRecommendation, setSavedRecommendation] = useState<ConcreteDifficulty | null>(null);
  const startedAtRef = useRef<number>(Date.now());
  const savedOnceRef = useRef(false);

  const currentQuestion = questionDeck[currentIndex % questionDeck.length];
  const backdrop = getImageAsset(currentQuestion.backdropImageId);

  const finalizeGame = useCallback(
    async (finalLogs: AnsweredLog[], finalScore: number, finalMaxStreak: number, totalLifelines: number) => {
      setFinished(true);
      if (savedOnceRef.current) return;
      savedOnceRef.current = true;
      setSavingResult(true);
      try {
        const correctCount = finalLogs.filter((l) => l.isCorrect).length;
        const totalQuestions = Math.max(1, finalLogs.length);
        const xpEarned = Math.min(900, Math.round(finalScore * 0.35) + correctCount * 25 + 40);
        const durationSeconds = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));
        const res = await recordGameResult({
          mode: variant,
          topicId: customQuestions?.length ? 'ai-custom' : topicId,
          difficulty,
          score: finalScore,
          correctCount,
          totalQuestions,
          xpEarned,
          durationSeconds,
          lifelinesUsed: totalLifelines,
          maxStreak: finalMaxStreak,
        });
        setSavedBadges(res.newBadges);
        setSavedRecommendation(res.recommendedDifficulty);
      } catch {
        // Handled cleanly in context
      } finally {
        setSavingResult(false);
      }
    },
    [difficulty, recordGameResult, topicId, variant]
  );

  // Countdown timer
  useEffect(() => {
    if (finished) return;
    if (variant === 'arena' && answered) return;

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          if (variant === 'blitz60') {
            void finalizeGame(logs, score, maxStreak, lifelinesUsedCount);
          } else {
            // Arena timeout counts as unanswered/incorrect
            setAnswered(true);
            setSelectedOption(null);
            setStreak(0);
            setLogs((old) => [
              ...old,
              { question: currentQuestion, chosenIndex: null, isCorrect: false },
            ]);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [answered, currentQuestion, finalizeGame, finished, lifelinesUsedCount, logs, maxStreak, score, variant]);

  const handleSelectOption = (optionIdx: number) => {
    if (answered || finished) return;
    if (eliminatedIndices.includes(optionIdx)) return;

    const isCorrect = optionIdx === currentQuestion.correctIndex;
    const nextStreak = isCorrect ? streak + 1 : 0;
    const nextMaxStreak = Math.max(maxStreak, nextStreak);
    const difficultyMultiplier = difficulty === 'hard' ? 1.3 : difficulty === 'medium' ? 1.15 : 1;
    const timeBonus = variant === 'arena' ? Math.round(timeLeft * 2) : 25;
    const pointsGained = isCorrect
      ? Math.round((100 + timeBonus + nextStreak * 15) * difficultyMultiplier)
      : 0;
    const nextScore = score + pointsGained;
    const nextLogs = [...logs, { question: currentQuestion, chosenIndex: optionIdx, isCorrect }];

    setSelectedOption(optionIdx);
    setAnswered(true);
    setStreak(nextStreak);
    setMaxStreak(nextMaxStreak);
    setScore(nextScore);
    setLogs(nextLogs);

    if (variant === 'blitz60') {
      // Auto-advance rapidly in 60s Blitz after brief visual confirmation
      window.setTimeout(() => {
        setCurrentIndex((idx) => idx + 1);
        setSelectedOption(null);
        setAnswered(false);
        setEliminatedIndices([]);
        setShowDocClue(false);
        setShowGeoHint(false);
      }, 650);
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 >= questionDeck.length) {
      void finalizeGame(logs, score, maxStreak, lifelinesUsedCount);
      return;
    }
    setCurrentIndex((idx) => idx + 1);
    setSelectedOption(null);
    setAnswered(false);
    setTimeLeft(35);
    setEliminatedIndices([]);
    setShowDocClue(false);
    setShowGeoHint(false);
  };

  // === LIFELINE HANDLERS ===
  const useFiftyFifty = () => {
    if (answered || fiftyRemaining <= 0 || eliminatedIndices.length > 0) return;
    const wrongIndices = [0, 1, 2, 3].filter((i) => i !== currentQuestion.correctIndex);
    const toRemove = shuffle(wrongIndices).slice(0, 2);
    setEliminatedIndices(toRemove);
    setFiftyRemaining((n) => n - 1);
    setLifelinesUsedCount((c) => c + 1);
  };

  const useDocClue = () => {
    if (answered || clueRemaining <= 0 || showDocClue) return;
    setShowDocClue(true);
    setClueRemaining((n) => n - 1);
    setLifelinesUsedCount((c) => c + 1);
  };

  const useGeoHint = () => {
    if (answered || geoRemaining <= 0 || showGeoHint) return;
    setShowGeoHint(true);
    setGeoRemaining((n) => n - 1);
    setLifelinesUsedCount((c) => c + 1);
  };

  const useTimeBoost = () => {
    if ((variant === 'arena' && answered) || timeBoostRemaining <= 0) return;
    setTimeLeft((t) => t + 15);
    setTimeBoostRemaining((n) => n - 1);
    setLifelinesUsedCount((c) => c + 1);
  };

  const handleReplay = () => {
    setReplaySeed((s) => s + 1);
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setSelectedOption(null);
    setAnswered(false);
    setTimeLeft(variant === 'arena' ? 35 : 60);
    setFinished(false);
    setLogs([]);
    setEliminatedIndices([]);
    setShowDocClue(false);
    setShowGeoHint(false);
    setFiftyRemaining(variant === 'arena' ? 2 : 1);
    setClueRemaining(variant === 'arena' ? 2 : 1);
    setGeoRemaining(variant === 'arena' ? 2 : 1);
    setTimeBoostRemaining(1);
    setLifelinesUsedCount(0);
    setSavedBadges([]);
    setSavedRecommendation(null);
    startedAtRef.current = Date.now();
    savedOnceRef.current = false;
  };

  // Keyboard shortcuts for minimal-click gameplay (1-4 / A-D to pick, Enter/Space to advance, H for 50/50)
  useEffect(() => {
    if (finished) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const key = e.key.toLowerCase();
      if (!answered) {
        const keyMap: Record<string, number> = {
          '1': 0,
          a: 0,
          '2': 1,
          b: 1,
          '3': 2,
          c: 2,
          '4': 3,
          d: 3,
        };
        if (key in keyMap) {
          e.preventDefault();
          handleSelectOption(keyMap[key]);
          return;
        }
        if (key === 'h') {
          e.preventDefault();
          useFiftyFifty();
        }
      } else if (variant === 'arena' && (key === 'enter' || key === ' ')) {
        e.preventDefault();
        handleNextQuestion();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  // === RESULTS SCREEN ===
  if (finished) {
    const correctCount = logs.filter((l) => l.isCorrect).length;
    const accuracy = logs.length > 0 ? Math.round((correctCount / logs.length) * 100) : 0;
    return (
      <div className="space-y-8">
        <div className="rounded-2xl border border-[#C6A15B]/50 bg-[#171C29] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#806744]/30 pb-5">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-[#C6A15B]/15 border border-[#C6A15B]/50 flex items-center justify-center">
                <Trophy className="w-6 h-6 text-[#C6A15B]" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C6A15B]">
                  {variant === 'arena' ? 'HOÀN THÀNH ĐẤU TRƯỜNG LỊCH SỬ' : 'HẾT GIỜ · THỬ THÁCH 60 GIÂY'}
                </p>
                <h2 className="font-museum text-2xl sm:text-3xl font-bold text-[#FFFFFF]">
                  Tổng kết phiên thử thách
                </h2>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#101827] hover:bg-[#1e2638] text-[#F0D08A] border border-[#C6A15B]/55 font-bold text-sm cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Chơi lại ngay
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

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-[#101827] border border-[#806744]/35">
              <p className="text-xs text-[#C6A15B]">Tổng điểm</p>
              <p className="font-mono text-2xl font-bold text-[#FFFFFF] tabular-nums mt-1">{score}</p>
            </div>
            <div className="p-4 rounded-xl bg-[#101827] border border-[#806744]/35">
              <p className="text-xs text-[#C6A15B]">Chính xác</p>
              <p className="font-mono text-2xl font-bold text-[#FFFFFF] tabular-nums mt-1">
                {correctCount}/{logs.length} ({accuracy}%)
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#101827] border border-[#806744]/35">
              <p className="text-xs text-[#C6A15B]">Chuỗi đúng cao nhất</p>
              <p className="font-mono text-2xl font-bold text-[#FFFFFF] tabular-nums mt-1">{maxStreak}</p>
            </div>
            <div className="p-4 rounded-xl bg-[#101827] border border-[#806744]/35">
              <p className="text-xs text-[#C6A15B]">Quyền trợ giúp đã dùng</p>
              <p className="font-mono text-2xl font-bold text-[#FFFFFF] tabular-nums mt-1">
                {lifelinesUsedCount}
              </p>
            </div>
          </div>

          <div className="text-xs text-[#F4F0E7]/85 flex flex-wrap items-center gap-4">
            <span>
              {savingResult
                ? 'Đang lưu kết quả và XP lên Cloud Firestore...'
                : 'Kết quả, XP và thống kê đã được ghi nhận vào hồ sơ bảo mật của bạn.'}
            </span>
            {savedRecommendation && (
              <span className="text-[#C6A15B] font-semibold">
                Độ khó đề xuất mới:{' '}
                {savedRecommendation === 'hard'
                  ? 'Học giả'
                  : savedRecommendation === 'medium'
                    ? 'Tiêu chuẩn'
                    : 'Khám phá'}
              </span>
            )}
            {savedBadges.length > 0 && (
              <span className="text-emerald-300 font-semibold">
                Mở khóa {savedBadges.length} huy hiệu mới!
              </span>
            )}
          </div>
        </div>

        {/* Full Post-Game Review with Deep Dive on Every Question */}
        {logs.length > 0 && (
          <div className="space-y-4">
            <h3 className="font-museum text-xl font-bold text-[#FFFFFF]">
              Ôn tập &amp; Giải mã chuyên sâu các câu hỏi vừa trải qua
            </h3>
            {logs.map((entry, i) => (
              <div
                key={`${entry.question.id}-${i}`}
                className="rounded-xl border border-[#806744]/35 bg-[#171C29] p-5 space-y-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#C6A15B] font-mono">
                      Câu {i + 1} · {entry.question.eventTitle} ({entry.question.era})
                    </p>
                    <p className="text-sm font-semibold text-[#FFFFFF] mt-1">{entry.question.question}</p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-bold whitespace-nowrap shrink-0 ${
                      entry.isCorrect ? 'text-emerald-300' : 'text-red-300'
                    }`}
                  >
                    {entry.isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" /> Đúng
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" /> Chưa đúng
                      </>
                    )}
                  </span>
                </div>
                <p className="text-xs text-emerald-200">
                  <span className="font-semibold">Đáp án đúng:</span>{' '}
                  {entry.question.options[entry.question.correctIndex]}
                </p>
                <DeepDivePanel
                  targetType="question"
                  targetId={entry.question.id}
                  topicTitle={entry.question.eventTitle}
                  era={entry.question.era}
                  questionPrompt={entry.question.question}
                  correctAnswer={entry.question.options[entry.question.correctIndex]}
                  deepDive={entry.question.deepDive}
                />
              </div>
            ))}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#806744]/30">
              <button
                type="button"
                onClick={onExit}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] font-bold text-sm cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Quay lại chọn trò chơi
              </button>
              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#171C29] hover:bg-[#1e2638] text-[#F0D08A] border border-[#C6A15B]/55 font-bold text-sm cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Chơi lại ngay
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // === ACTIVE GAME PLAY VIEW ===
  const progressPercent =
    variant === 'arena'
      ? Math.round(((currentIndex + (answered ? 1 : 0)) / questionDeck.length) * 100)
      : Math.round((timeLeft / 60) * 100);

  return (
    <div className="relative rounded-2xl overflow-hidden border border-[#C6A15B]/45 bg-[#101827] shadow-2xl">
      {/* Contextual Historical Artwork Backdrop behind Question Card */}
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
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#101827]/90 via-[#101827]/92 to-[#101827]/97 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 p-5 sm:p-8 space-y-6">
        {/* Top HUD Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#806744]/35 pb-4">
          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="font-bold text-[#F0D08A]">
              {customTopicLabel ? `AI: ${customTopicLabel} · ` : ''}
              {variant === 'arena'
                ? `CÂU ${currentIndex + 1} / ${questionDeck.length}`
                : `ĐÃ TRẢ LỜI: ${logs.length}`}
            </span>
            <span aria-hidden="true" className="text-[#806744]">·</span>
            <span className="text-[#FFFFFF] font-semibold tabular-nums">ĐIỂM: {score}</span>
            <span aria-hidden="true" className="text-[#806744]">·</span>
            <span className="text-[#C6A15B] tabular-nums">CHUỖI: {streak}</span>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-sm font-bold tabular-nums border ${
                timeLeft <= 10
                  ? 'bg-red-950/80 border-red-400 text-red-200'
                  : 'bg-[#171C29] border-[#C6A15B]/50 text-[#F0D08A]'
              }`}
            >
              <Clock className="w-4 h-4" />
              {timeLeft}s
            </div>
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

        {/* Progress Bar */}
        <div className="w-full h-1.5 rounded-full bg-[#171C29] overflow-hidden">
          <div
            className="h-full bg-[#C6A15B] transition-all duration-300"
            style={{ width: `${Math.min(100, Math.max(0, progressPercent))}%` }}
          />
        </div>

        {/* Main 2-Column Illustrated Question Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Large Clear Historical Image / Map */}
          <div className="lg:col-span-6">
            <HistoricalMedia
              imageId={currentQuestion.imageId}
              aspectClass="aspect-[4/3]"
              priority
              showCaption
            />
          </div>

          {/* Right: Question, Lifelines & Answer Options */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="text-xs font-bold tracking-wider uppercase text-[#F0D08A]">
                {currentQuestion.eventTitle} · {currentQuestion.era}
              </p>
              <h3 className="font-museum text-xl sm:text-2xl font-bold text-[#FFFFFF] mt-2 leading-snug">
                {currentQuestion.question}
              </h3>
            </div>

            {/* ON-DEMAND LIFELINES (Quyền trợ giúp theo yêu cầu người dùng) */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#C6A15B] mr-1">
                  <HelpCircle className="w-3.5 h-3.5" />
                  Quyền trợ giúp:
                </span>

                <button
                  type="button"
                  disabled={answered || fiftyRemaining <= 0 || eliminatedIndices.length > 0}
                  onClick={useFiftyFifty}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#171C29] hover:bg-[#232b40] text-[#F4F0E7] border border-[#C6A15B]/45 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  <Scissors className="w-3.5 h-3.5 text-[#C6A15B]" />
                  50/50 ({fiftyRemaining})
                </button>

                <button
                  type="button"
                  disabled={answered || clueRemaining <= 0 || showDocClue}
                  onClick={useDocClue}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#171C29] hover:bg-[#232b40] text-[#F4F0E7] border border-[#C6A15B]/45 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  <Lightbulb className="w-3.5 h-3.5 text-[#C6A15B]" />
                  Gợi ý tư liệu ({clueRemaining})
                </button>

                <button
                  type="button"
                  disabled={answered || geoRemaining <= 0 || showGeoHint}
                  onClick={useGeoHint}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#171C29] hover:bg-[#232b40] text-[#F4F0E7] border border-[#C6A15B]/45 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  <Compass className="w-3.5 h-3.5 text-[#C6A15B]" />
                  Mốc thời gian ({geoRemaining})
                </button>

                <button
                  type="button"
                  disabled={(variant === 'arena' && answered) || timeBoostRemaining <= 0}
                  onClick={useTimeBoost}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#171C29] hover:bg-[#232b40] text-[#F4F0E7] border border-[#C6A15B]/45 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  <PlusCircle className="w-3.5 h-3.5 text-[#C6A15B]" />
                  +15 giây ({timeBoostRemaining})
                </button>
              </div>

              {showDocClue && (
                <div className="p-3 rounded-lg bg-[#1e2638] border border-[#C6A15B]/55 text-xs text-[#F4F0E7] leading-relaxed">
                  <span className="font-bold text-[#F0D08A]">Gợi ý tư liệu: </span>
                  {currentQuestion.lifelines.documentClue}
                </div>
              )}

              {showGeoHint && (
                <div className="p-3 rounded-lg bg-[#1e2638] border border-[#C6A15B]/55 text-xs text-[#F4F0E7] leading-relaxed">
                  <span className="font-bold text-[#F0D08A]">Gợi ý niên đại &amp; địa lý: </span>
                  {currentQuestion.lifelines.chronologyGeoHint}
                </div>
              )}
            </div>

            {/* Answer Choices */}
            <div className="space-y-2.5">
              {currentQuestion.options.map((opt, idx) => {
                const isEliminated = eliminatedIndices.includes(idx);
                const isCorrectOpt = idx === currentQuestion.correctIndex;
                const isSelected = selectedOption === idx;

                let btnStyle =
                  'bg-[#171C29] hover:bg-[#1e2638] border-[#806744]/50 hover:border-[#C6A15B] text-[#FFFFFF]';
                if (isEliminated) {
                  btnStyle = 'bg-[#101827]/50 border-[#806744]/20 text-[#F4F0E7]/30 line-through';
                } else if (answered) {
                  if (isCorrectOpt) {
                    btnStyle = 'bg-emerald-950/80 border-emerald-400 text-emerald-100 font-semibold';
                  } else if (isSelected && !isCorrectOpt) {
                    btnStyle = 'bg-red-950/80 border-red-400 text-red-100';
                  } else {
                    btnStyle = 'bg-[#171C29]/60 border-[#806744]/25 text-[#F4F0E7]/55';
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={answered || isEliminated}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full p-4 rounded-xl border text-left text-sm leading-relaxed transition-all flex items-start gap-3 cursor-pointer disabled:cursor-default ${btnStyle}`}
                  >
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#101827]/70 text-[#F0D08A] shrink-0 mt-0.5">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="flex-1">{opt}</span>
                    {answered && isCorrectOpt && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
                    )}
                    {answered && isSelected && !isCorrectOpt && (
                      <XCircle className="w-5 h-5 text-red-300 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Post-Answer Feedback + Related Documentary Image + Deep Dive Inquiry (Arena mode) */}
        {answered && variant === 'arena' && (
          <div className="pt-5 border-t border-[#806744]/35 space-y-5">
            <div
              className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                selectedOption === currentQuestion.correctIndex
                  ? 'bg-emerald-950/50 border-emerald-500/50'
                  : 'bg-amber-950/50 border-amber-500/50'
              }`}
            >
              <div className="space-y-1">
                <p className="text-sm font-bold text-[#FFFFFF] flex items-center gap-2">
                  {selectedOption === currentQuestion.correctIndex ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                      Chính xác! Bạn đã nắm vững bối cảnh sự kiện.
                    </>
                  ) : selectedOption === null ? (
                    <>
                      <ShieldAlert className="w-4 h-4 text-amber-300" />
                      Hết thời gian! Hãy xem lời giải và phân tích chuyên sâu bên dưới.
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-amber-300" />
                      Chưa chính xác — Đáp án đúng là phương án {String.fromCharCode(65 + currentQuestion.correctIndex)}.
                    </>
                  )}
                </p>
                <p className="text-sm text-[#F4F0E7]/90 leading-relaxed">
                  {currentQuestion.shortExplanation}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById('arena-deep-dive')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                  className="px-3.5 py-2.5 rounded-xl bg-[#171C29] hover:bg-[#1e2638] text-[#F0D08A] border border-[#C6A15B]/50 font-semibold text-xs whitespace-nowrap cursor-pointer"
                >
                  Lướt xuống Giải mã ↓
                </button>
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="px-5 py-2.5 rounded-xl bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] font-bold text-sm whitespace-nowrap cursor-pointer"
                >
                  {currentIndex + 1 >= questionDeck.length ? 'Xem tổng kết' : 'Câu tiếp theo →'}
                </button>
              </div>
            </div>

            {currentQuestion.relatedImageId &&
              currentQuestion.relatedImageId !== currentQuestion.imageId && (
                <div className="max-w-xl">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#C6A15B] mb-2">
                    Tư liệu hình ảnh bổ trợ liên quan
                  </p>
                  <HistoricalMedia
                    imageId={currentQuestion.relatedImageId}
                    aspectClass="aspect-[16/9]"
                    showCaption
                  />
                </div>
              )}

            <div id="arena-deep-dive">
              <DeepDivePanel
                targetType="question"
                targetId={currentQuestion.id}
                topicTitle={currentQuestion.eventTitle}
                era={currentQuestion.era}
                questionPrompt={currentQuestion.question}
                correctAnswer={currentQuestion.options[currentQuestion.correctIndex]}
                deepDive={currentQuestion.deepDive}
                defaultOpen={false}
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
                onClick={handleNextQuestion}
                className="px-5 py-2 rounded-lg bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] font-bold text-xs cursor-pointer"
              >
                {currentIndex + 1 >= questionDeck.length ? 'Xem tổng kết' : 'Câu tiếp theo →'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
