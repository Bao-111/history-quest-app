import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Clock, Compass, Play, Search, Swords, Timer } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { HISTORICAL_CATEGORIES } from '../data/categories';
import { getImageAsset } from '../data/imageRegistry';
import { ArenaQuizGame } from '../features/games/ArenaQuizGame';
import { TimelineChallengeGame } from '../features/games/TimelineChallengeGame';
import { HistoryDetectiveGame } from '../features/games/HistoryDetectiveGame';
import { ArtifactMysteryGame } from '../features/games/ArtifactMysteryGame';
import type { ConcreteDifficulty, GameModeId } from '../types/history';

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
    subtitle: 'Đấu trường Câu hỏi Hình ảnh',
    rules: '8 câu hỏi hình ảnh & bản đồ, 35 giây/câu. Hỗ trợ đủ 4 quyền trợ giúp (50/50, Tư liệu, Mốc thời gian, +15s) và Giải mã chuyên sâu sau mỗi câu.',
    imageId: 'BG-VN-DBP',
    icon: Swords,
  },
  {
    id: 'timeline',
    title: 'Timeline Challenge',
    subtitle: 'Thử thách Dòng Thời Gian',
    rules: 'Sắp xếp 4–6 sự kiện có hình minh họa theo đúng thứ tự niên đại từ sớm nhất đến muộn nhất. Có quyền trợ giúp ghim mốc sớm nhất.',
    imageId: 'BG-SEA-CAVE',
    icon: Clock,
  },
  {
    id: 'detective',
    title: 'History Detective',
    subtitle: 'Thám tử Lịch sử',
    rules: 'Quan sát tư liệu hình ảnh, mở dần tối đa 3 manh mối sơ cấp để suy luận nhân vật hoặc sự kiện. Giải càng sớm điểm thưởng càng cao.',
    imageId: 'BG-INK-CAVALRY',
    icon: Search,
  },
  {
    id: 'blitz60',
    title: '60 Seconds Challenge',
    subtitle: 'Tốc chiến 60 Giây',
    rules: 'Trả lời càng nhiều câu hỏi hình ảnh càng tốt trong 60 giây với hệ số chuỗi đúng và quyền +15s đóng băng thời gian.',
    imageId: 'BG-ANCIENT-CHARIOT',
    icon: Timer,
  },
  {
    id: 'artifact',
    title: 'Artifact Mystery',
    subtitle: 'Bí ẩn Hiện vật Bảo tàng',
    rules: 'Nhập vai giám tuyển bảo tàng giám định hiện vật qua 3 tiêu chí: Nguồn gốc văn minh, Niên đại và Công năng lịch sử.',
    imageId: 'PLATE-VN-DONGSON',
    icon: Compass,
  },
];

export function ArenaPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { effectiveDifficulty, profile } = useAuth();

  const urlMode = searchParams.get('mode') as GameModeId | null;
  const urlTopic = searchParams.get('topic') || 'all';

  const [activeMode, setActiveMode] = useState<GameModeId | null>(
    urlMode && MODES.some((m) => m.id === urlMode) ? urlMode : null
  );
  const [selectedTopic, setSelectedTopic] = useState<string>(urlTopic);
  const [selectedDifficulty, setSelectedDifficulty] = useState<ConcreteDifficulty>(effectiveDifficulty);

  const arenaBg = getImageAsset('BG-ANCIENT-CHARIOT');

  const handleStartMode = (modeId: GameModeId) => {
    setActiveMode(modeId);
    const next = new URLSearchParams(searchParams);
    next.set('mode', modeId);
    setSearchParams(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExitMode = () => {
    setActiveMode(null);
    const next = new URLSearchParams(searchParams);
    next.delete('mode');
    setSearchParams(next);
  };

  return (
    <div className="space-y-10 pb-14">
      {/* Arena Header Banner */}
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

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-4">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#F0D08A] text-crisp-shadow">
            ĐẤU TRƯỜNG TRI THỨC LỊCH SỬ
          </p>
          <h1 className="font-museum text-3xl sm:text-4xl font-bold text-[#FFFFFF] text-crisp-shadow">
            5 Chế độ Thử thách Tương tác có Hình ảnh &amp; Quyền Trợ Giúp
          </h1>
          <p className="text-sm sm:text-base text-[#F4F0E7]/90 max-w-2xl leading-relaxed text-crisp-shadow">
            Hệ thống tự đề xuất độ khó{' '}
            <span className="font-bold text-[#F0D08A]">
              {profile?.recommendedDifficulty === 'hard'
                ? 'Học giả'
                : profile?.recommendedDifficulty === 'easy'
                  ? 'Khám phá'
                  : 'Tiêu chuẩn'}
            </span>{' '}
            dựa trên độ chính xác thực tế của bạn — bạn luôn có thể tự điều chỉnh trước khi vào trận.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {activeMode ? (
          <>
            {(activeMode === 'arena' || activeMode === 'blitz60') && (
              <ArenaQuizGame
                variant={activeMode}
                topicId={selectedTopic}
                difficulty={selectedDifficulty}
                onExit={handleExitMode}
              />
            )}
            {activeMode === 'timeline' && (
              <TimelineChallengeGame difficulty={selectedDifficulty} onExit={handleExitMode} />
            )}
            {activeMode === 'detective' && (
              <HistoryDetectiveGame difficulty={selectedDifficulty} onExit={handleExitMode} />
            )}
            {activeMode === 'artifact' && (
              <ArtifactMysteryGame difficulty={selectedDifficulty} onExit={handleExitMode} />
            )}
          </>
        ) : (
          <>
            {/* Pre-game Configuration Bar */}
            <div className="p-5 rounded-xl bg-[#171C29] border border-[#806744]/40 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <label htmlFor="arena-topic-select" className="text-xs font-bold uppercase tracking-wider text-[#C6A15B] whitespace-nowrap">
                  Chủ đề (Arena / 60s):
                </label>
                <select
                  id="arena-topic-select"
                  value={selectedTopic}
                  onChange={(e) => setSelectedTopic(e.target.value)}
                  className="px-3.5 py-2 rounded-lg bg-[#101827] border border-[#806744]/55 text-sm text-[#FFFFFF] focus:outline-none focus:border-[#C6A15B]"
                >
                  <option value="all">Tổng hợp Việt Nam &amp; Thế giới</option>
                  {HISTORICAL_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#C6A15B] mr-1">
                  Độ khó:
                </span>
                {(['easy', 'medium', 'hard'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setSelectedDifficulty(lvl)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      selectedDifficulty === lvl
                        ? 'bg-[#C6A15B] text-[#101827]'
                        : 'bg-[#101827] text-[#F4F0E7] border border-[#806744]/45 hover:border-[#C6A15B]'
                    }`}
                  >
                    {lvl === 'easy' ? 'Khám phá' : lvl === 'medium' ? 'Tiêu chuẩn' : 'Học giả'}
                  </button>
                ))}
              </div>
            </div>

            {/* 5 Mode Selection Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {MODES.map((m) => {
                const asset = getImageAsset(m.imageId);
                const Icon = m.icon;
                return (
                  <article
                    key={m.id}
                    className="group rounded-xl overflow-hidden bg-[#171C29] border border-[#806744]/40 hover:border-[#C6A15B] transition-all flex flex-col"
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
                      <div className="absolute inset-0 bg-gradient-to-t from-[#101827] via-[#101827]/40 to-transparent" />
                      <div className="absolute bottom-3 left-4 flex items-center gap-2 text-xs font-bold text-[#F0D08A] text-crisp-shadow">
                        <Icon className="w-4 h-4" />
                        <span>{m.subtitle}</span>
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <h2 className="font-museum text-xl font-bold text-[#FFFFFF]">{m.title}</h2>
                        <p className="text-sm text-[#F4F0E7]/85 mt-2 leading-relaxed">{m.rules}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleStartMode(m.id)}
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] font-bold text-sm transition-colors cursor-pointer"
                      >
                        <Play className="w-4 h-4" />
                        Bắt đầu {m.title}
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
