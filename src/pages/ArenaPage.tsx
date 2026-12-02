import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Clock, Compass, Loader2, Play, Search, Sparkles, Swords, Timer } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { HISTORICAL_CATEGORIES, getCategoryById } from '../data/categories';
import { getImageAsset } from '../data/imageRegistry';
import { requestCustomAiQuiz } from '../services/aiService';
import { ArenaQuizGame } from '../features/games/ArenaQuizGame';
import { TimelineChallengeGame } from '../features/games/TimelineChallengeGame';
import { HistoryDetectiveGame } from '../features/games/HistoryDetectiveGame';
import { ArtifactMysteryGame } from '../features/games/ArtifactMysteryGame';
import type { ConcreteDifficulty, GameModeId, QuizQuestion } from '../types/history';

const AI_TOPIC_CHIPS = [
  'Chiến thắng Bạch Đằng 938',
  'Cách mạng Pháp 1789',
  'Văn minh Lưỡng Hà',
  'Chiến tranh Lạnh',
];

interface ArenaLocationState {
  aiTopic?: string;
  aiQuestions?: QuizQuestion[];
  aiDifficulty?: ConcreteDifficulty;
}

const MODES: {
  id: GameModeId;
  title: string;
  subtitle: string;
  rules: string;
  imageId: string;
  icon: typeof Swords;
}[] = [
  {
    id: 'arena',
    title: 'Historical Arena',
    subtitle: 'Đấu trường Hình ảnh',
    rules: '8 câu hỏi hình ảnh & bản đồ, kèm 4 quyền trợ giúp.',
    imageId: 'ART-VN-1975',
    icon: Swords,
  },
  {
    id: 'timeline',
    title: 'Timeline Challenge',
    subtitle: 'Dòng Thời Gian',
    rules: 'Xếp đúng thứ tự niên đại các sự kiện lịch sử.',
    imageId: 'ART-WORLD-MAP',
    icon: Clock,
  },
  {
    id: 'detective',
    title: 'History Detective',
    subtitle: 'Thám tử Lịch sử',
    rules: 'Mở 3 manh mối sơ cấp để giải mã nhân vật ẩn.',
    imageId: 'ART-VN-HICH',
    icon: Search,
  },
  {
    id: 'blitz60',
    title: '60 Seconds Challenge',
    subtitle: 'Tốc chiến 60 Giây',
    rules: 'Trả lời liên hoàn nhanh trong 60 giây để nhân điểm.',
    imageId: 'ART-ROME-FORUM',
    icon: Timer,
  },
  {
    id: 'artifact',
    title: 'Artifact Mystery',
    subtitle: 'Bí ẩn Hiện vật',
    rules: 'Giám định nguồn gốc, niên đại và công năng cổ vật.',
    imageId: 'PLATE-VN-DONGSON',
    icon: Compass,
  },
];

export function ArenaPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { effectiveDifficulty, profile, activeTopic, setActiveExperience } = useAuth();

  const navState = (location.state ?? {}) as ArenaLocationState;
  const urlMode = searchParams.get('mode') as GameModeId | null;
  const urlTopic = searchParams.get('topic');

  const [activeMode, setActiveMode] = useState<GameModeId | null>(
    navState.aiQuestions?.length
      ? 'arena'
      : urlMode && MODES.some((m) => m.id === urlMode)
        ? urlMode
        : null
  );
  const [selectedTopic, setSelectedTopic] = useState<string>(urlTopic || activeTopic || 'all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<ConcreteDifficulty>(
    navState.aiDifficulty || effectiveDifficulty
  );
  const [aiCustomQuestions, setAiCustomQuestions] = useState<QuizQuestion[] | undefined>(
    navState.aiQuestions
  );
  const [aiCustomTopic, setAiCustomTopic] = useState<string | undefined>(navState.aiTopic);
  const [aiTopicInput, setAiTopicInput] = useState('');
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [showAiGenerator, setShowAiGenerator] = useState(false);

  useEffect(() => {
    if (!urlTopic) {
      setSelectedTopic(activeTopic || 'all');
    }
  }, [activeTopic, urlTopic]);

  useEffect(() => {
    if (navState.aiQuestions && navState.aiQuestions.length > 0) {
      setAiCustomQuestions(navState.aiQuestions);
      setAiCustomTopic(navState.aiTopic);
      if (navState.aiDifficulty) setSelectedDifficulty(navState.aiDifficulty);
      setActiveMode('arena');
    }
  }, [navState.aiDifficulty, navState.aiQuestions, navState.aiTopic]);

  const selectedCategoryObj = selectedTopic !== 'all' ? getCategoryById(selectedTopic) : undefined;
  const arenaBg = selectedCategoryObj
    ? getImageAsset(selectedCategoryObj.coverImageId).url
      ? getImageAsset(selectedCategoryObj.coverImageId)
      : getImageAsset(selectedCategoryObj.backdropImageId)
    : getImageAsset('BG-ANCIENT-CHARIOT');

  const handleStartMode = (modeId: GameModeId) => {
    setAiCustomQuestions(undefined);
    setAiCustomTopic(undefined);
    setActiveMode(modeId);
    const next = new URLSearchParams(searchParams);
    next.set('mode', modeId);
    setSearchParams(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExitMode = () => {
    setActiveMode(null);
    setAiCustomQuestions(undefined);
    setAiCustomTopic(undefined);
    const next = new URLSearchParams(searchParams);
    next.delete('mode');
    setSearchParams(next);
  };

  const handleGenerateAiQuiz = async (topicOverride?: string) => {
    const clean = (topicOverride ?? aiTopicInput).trim();
    if (!clean || aiGenerating) return;
    setAiTopicInput(clean);
    setAiGenerating(true);
    setAiError(null);
    try {
      const res = await requestCustomAiQuiz(clean, selectedDifficulty);
      setAiCustomQuestions(res.questions);
      setAiCustomTopic(res.topic);
      setActiveMode('arena');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Không thể tạo bộ câu hỏi AI.');
    } finally {
      setAiGenerating(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Compact Arena Banner */}
      <section className="relative overflow-hidden border-b border-[#806744]/35">
        {arenaBg.url && (
          <img
            src={arenaBg.url}
            alt={arenaBg.alt}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0b111d]/95 via-[#101827]/85 to-[#101827]/72"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (activeMode) {
                    handleExitMode();
                  } else if (window.history.length > 1) {
                    navigate(-1);
                  } else {
                    navigate('/');
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#171C29]/90 hover:bg-[#1e2638] border border-[#806744]/55 hover:border-[#C6A15B] text-xs font-semibold text-[#F0D08A] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                {activeMode ? 'Quay lại chọn trò chơi' : 'Quay lại'}
              </button>

              {!activeMode && (
                <a
                  href="#arena-modes-grid"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#171C29]/90 hover:bg-[#1e2638] border border-[#806744]/55 hover:border-[#C6A15B] text-xs font-semibold text-[#F4F0E7] hover:text-[#F0D08A] transition-colors"
                >
                  Lướt xuống 5 trò chơi
                </a>
              )}
            </div>

            <span className="text-xs text-[#F0D08A] font-medium">
              Đề xuất:{' '}
              <strong>
                {profile?.recommendedDifficulty === 'hard'
                  ? 'Học giả'
                  : profile?.recommendedDifficulty === 'easy'
                    ? 'Khám phá'
                    : 'Tiêu chuẩn'}
              </strong>
            </span>
          </div>

          <h1 className="font-museum text-2xl sm:text-4xl font-bold text-[#FFFFFF] text-crisp-shadow">
            {selectedCategoryObj
              ? `Đấu trường: ${selectedCategoryObj.name}`
              : 'Đấu trường 5 Chế độ Lịch sử'}
          </h1>
          <p className="text-sm text-[#F4F0E7]/85 max-w-2xl text-crisp-shadow">
            {selectedCategoryObj
              ? selectedCategoryObj.shortDescription
              : 'Chọn chủ đề, bấm vào bất kỳ thẻ trò chơi nào để bắt đầu ngay.'}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {activeMode ? (
          <>
            {(activeMode === 'arena' || activeMode === 'blitz60') && (
              <ArenaQuizGame
                variant={activeMode}
                topicId={selectedTopic}
                difficulty={selectedDifficulty}
                onExit={handleExitMode}
                customQuestions={aiCustomQuestions}
                customTopicLabel={aiCustomTopic}
              />
            )}
            {activeMode === 'timeline' && (
              <TimelineChallengeGame
                topicId={selectedTopic}
                difficulty={selectedDifficulty}
                onExit={handleExitMode}
              />
            )}
            {activeMode === 'detective' && (
              <HistoryDetectiveGame
                topicId={selectedTopic}
                difficulty={selectedDifficulty}
                onExit={handleExitMode}
              />
            )}
            {activeMode === 'artifact' && (
              <ArtifactMysteryGame
                topicId={selectedTopic}
                difficulty={selectedDifficulty}
                onExit={handleExitMode}
              />
            )}
          </>
        ) : (
          <>
            {/* Compact Pre-game Configuration Bar with Dropdowns */}
            <div className="p-4 rounded-xl bg-[#171C29] border border-[#806744]/40 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <label
                    htmlFor="arena-topic-select"
                    className="text-xs font-bold uppercase tracking-wider text-[#C6A15B] whitespace-nowrap"
                  >
                    Chủ đề:
                  </label>
                  <select
                    id="arena-topic-select"
                    value={selectedTopic}
                    onChange={(e) => {
                      const nextVal = e.target.value;
                      setSelectedTopic(nextVal);
                      const nextParams = new URLSearchParams(searchParams);
                      nextParams.set('topic', nextVal);
                      setSearchParams(nextParams);
                      const nextCat = nextVal !== 'all' ? getCategoryById(nextVal) : undefined;
                      setActiveExperience(nextVal, nextCat ? nextCat.coverImageId : null);
                    }}
                    className="px-3.5 py-2 rounded-lg bg-[#101827] border border-[#806744]/55 text-xs sm:text-sm text-[#FFFFFF] focus:outline-none focus:border-[#C6A15B] cursor-pointer"
                  >
                    <option value="all">Tổng hợp Việt Nam &amp; Thế giới</option>
                    {HISTORICAL_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <label
                    htmlFor="arena-diff-select"
                    className="text-xs font-bold uppercase tracking-wider text-[#C6A15B] whitespace-nowrap"
                  >
                    Độ khó:
                  </label>
                  <select
                    id="arena-diff-select"
                    value={selectedDifficulty}
                    onChange={(e) => setSelectedDifficulty(e.target.value as ConcreteDifficulty)}
                    className="px-3.5 py-2 rounded-lg bg-[#101827] border border-[#806744]/55 text-xs sm:text-sm text-[#FFFFFF] focus:outline-none focus:border-[#C6A15B] cursor-pointer"
                  >
                    <option value="easy">Khám phá (Dễ)</option>
                    <option value="medium">Tiêu chuẩn</option>
                    <option value="hard">Học giả (Khó)</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <label
                  htmlFor="arena-mode-jump"
                  className="text-xs font-bold uppercase tracking-wider text-[#C6A15B] whitespace-nowrap"
                >
                  Chế độ:
                </label>
                <select
                  id="arena-mode-jump"
                  defaultValue=""
                  onChange={(e) => {
                    const modeId = e.target.value as GameModeId;
                    if (modeId) handleStartMode(modeId);
                  }}
                  className="px-3.5 py-2 rounded-lg bg-[#101827] border border-[#C6A15B]/55 text-xs sm:text-sm font-semibold text-[#F0D08A] focus:outline-none focus:border-[#C6A15B] cursor-pointer"
                >
                  <option value="">Chọn &amp; vào chơi ngay...</option>
                  {MODES.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.title} ({m.subtitle})
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => setShowAiGenerator((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    showAiGenerator
                      ? 'bg-[#C6A15B] text-[#101827] border-[#C6A15B]'
                      : 'bg-[#101827] hover:bg-[#1e2638] text-[#F0D08A] border-[#806744]/55 hover:border-[#C6A15B]'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {showAiGenerator ? 'Ẩn Tạo Quiz AI' : 'Tạo Quiz AI'}
                </button>
              </div>
            </div>

            {/* On-Demand AI Custom Topic Quiz Generator (only shown when requested) */}
            {showAiGenerator && (
              <div className="p-4 rounded-xl bg-[#171C29] border border-[#C6A15B]/45 space-y-3">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void handleGenerateAiQuiz();
                  }}
                  className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F0D08A] shrink-0">
                    <Sparkles className="w-4 h-4 text-[#C6A15B]" />
                    Quiz AI nhanh:
                  </span>
                  <input
                    type="text"
                    value={aiTopicInput}
                    onChange={(e) => setAiTopicInput(e.target.value)}
                    placeholder="Nhập chủ đề (VD: Khởi nghĩa Lam Sơn, Phục Hưng...)"
                    className="flex-1 min-w-0 px-3.5 py-2 rounded-xl bg-[#101827] border border-[#806744]/55 text-sm text-[#FFFFFF] placeholder:text-[#F4F0E7]/45 focus:outline-none focus:border-[#C6A15B]"
                  />
                  <button
                    type="submit"
                    disabled={aiGenerating || !aiTopicInput.trim()}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] font-bold text-xs sm:text-sm cursor-pointer disabled:opacity-50 shrink-0"
                  >
                    {aiGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                    {aiGenerating ? 'Đang tạo...' : 'Tạo & Chơi'}
                  </button>
                </form>

                <div className="flex flex-wrap items-center gap-2">
                  {AI_TOPIC_CHIPS.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      disabled={aiGenerating}
                      onClick={() => void handleGenerateAiQuiz(chip)}
                      className="px-3 py-1 rounded-lg bg-[#101827] hover:bg-[#1e2638] border border-[#806744]/40 hover:border-[#C6A15B] text-xs text-[#F4F0E7]/90 cursor-pointer disabled:opacity-50"
                    >
                      {chip}
                    </button>
                  ))}
                </div>

                {aiError && (
                  <p className="text-xs text-amber-200 bg-amber-950/60 border border-amber-500/40 rounded-lg px-3 py-2">
                    {aiError}
                  </p>
                )}
              </div>
            )}

            {/* 5 Mode Selection Cards */}
            <div id="arena-modes-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {MODES.map((m) => {
                const asset = getImageAsset(m.imageId);
                const Icon = m.icon;
                return (
                  <article
                    key={m.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleStartMode(m.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleStartMode(m.id);
                      }
                    }}
                    className="group rounded-xl overflow-hidden bg-[#171C29] border border-[#806744]/40 hover:border-[#C6A15B] hover:-translate-y-0.5 hover:shadow-xl transition-all flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B]"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0e1522]">
                      {asset.url && (
                        <img
                          src={asset.url}
                          alt={asset.alt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className={`w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300 ${
                            asset.cropBottom ? 'backdrop-crop-taskbar' : ''
                          }`}
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#101827] via-[#101827]/35 to-transparent" />
                      <div className="absolute bottom-3 left-4 flex items-center gap-2 text-xs font-bold text-[#F0D08A] text-crisp-shadow">
                        <Icon className="w-4 h-4" />
                        <span>{m.subtitle}</span>
                      </div>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <h2 className="font-museum text-xl font-bold text-[#FFFFFF] group-hover:text-[#F0D08A] transition-colors">
                          {m.title}
                        </h2>
                        <p className="text-xs sm:text-sm text-[#F4F0E7]/80 mt-1.5 leading-snug">
                          {m.rules}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleStartMode(m.id);
                        }}
                        className="w-full inline-flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-[#C6A15B] group-hover:bg-[#d9b872] text-[#101827] font-bold text-sm transition-colors cursor-pointer"
                      >
                        <Play className="w-4 h-4" />
                        Chơi {m.title}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
