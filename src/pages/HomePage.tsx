import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, Compass, Search, Sparkles, Swords, Timer, Zap } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { HISTORICAL_CATEGORIES } from '../data/categories';
import { getImageAsset } from '../data/imageRegistry';
import { HISTORICAL_LESSONS } from '../data/lessons';
import { QUIZ_QUESTIONS } from '../data/questions';
import { HistoricalMedia } from '../components/HistoricalMedia';
import { openQuickAiDrawer } from '../components/QuickAiBar';

const GAME_PREVIEWS = [
  {
    id: 'arena',
    title: 'Historical Arena',
    subtitle: 'Đấu trường câu hỏi hình ảnh',
    desc: 'Trả lời câu hỏi tư liệu & bản đồ kèm quyền trợ giúp 50/50, gợi ý sử liệu và phân tích nhân – quả.',
    imageId: 'BG-VN-DBP',
    icon: Swords,
  },
  {
    id: 'timeline',
    title: 'Timeline Challenge',
    subtitle: 'Thử thách Dòng thời gian',
    desc: 'Sắp xếp chính xác các biến cố lớn từ Ai Cập cổ đại đến Điện Biên Phủ 1954 theo đúng niên biểu.',
    imageId: 'BG-SEA-CAVE',
    icon: Clock,
  },
  {
    id: 'detective',
    title: 'History Detective',
    subtitle: 'Thám tử Lịch sử',
    desc: 'Phân tích manh mối sơ cấp kết hợp bản đồ & tranh tư liệu để giải mã sự kiện hoặc danh nhân ẩn giấu.',
    imageId: 'BG-INK-CAVALRY',
    icon: Search,
  },
  {
    id: 'blitz60',
    title: '60 Seconds Challenge',
    subtitle: 'Tốc chiến 60 Giây',
    desc: 'Phản xạ nhanh qua chuỗi câu hỏi lịch sử có hình minh họa với hệ số nhân điểm liên hoàn.',
    imageId: 'BG-ANCIENT-CHARIOT',
    icon: Timer,
  },
  {
    id: 'artifact',
    title: 'Artifact Mystery',
    subtitle: 'Bí ẩn Hiện vật Bảo tàng',
    desc: 'Giám định cổ vật qua 3 vòng: Nguồn gốc văn minh, Niên đại và Công năng lịch sử.',
    imageId: 'PLATE-VN-DONGSON',
    icon: Compass,
  },
];

export function HomePage() {
  const navigate = useNavigate();
  const { profile, effectiveDifficulty } = useAuth();
  const heroBg = getImageAsset('BG-DAWN-SKY');

  const accuracy =
    profile && profile.totalQuestionsAnswered > 0
      ? Math.round((profile.totalCorrectAnswers / profile.totalQuestionsAnswered) * 100)
      : 0;

  const difficultyLabel =
    effectiveDifficulty === 'easy'
      ? 'Khám phá'
      : effectiveDifficulty === 'hard'
        ? 'Học giả'
        : 'Tiêu chuẩn';

  const preferredTopic = profile?.interests?.[0] || 'vietnam';
  const nextUnreadLesson =
    HISTORICAL_LESSONS.find((l) => !(profile?.completedLessonIds ?? []).includes(l.id)) ||
    HISTORICAL_LESSONS[0];

  return (
    <div className="space-y-16">
      {/* 1. CINEMATIC MUSEUM HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#806744]/35">
        {heroBg.url && (
          <img
            src={heroBg.url}
            alt={heroBg.alt}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#101827]/95 via-[#101827]/82 to-[#101827]/65"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Hero Copy Column */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#F0D08A] text-crisp-shadow">
                BẢO TÀNG KỸ THUẬT SỐ · CHÀO MỪNG {profile?.displayName?.toUpperCase() || 'NHÀ THÁM HIỂM'}
              </p>
              <h1 className="font-museum text-3xl sm:text-4xl lg:text-[2.85rem] font-bold text-[#FFFFFF] leading-[1.16] text-crisp-shadow">
                Nhìn thấy quá khứ, thấu hiểu nhân quả của từng kỷ nguyên nhân loại
              </h1>
              <p className="text-base text-[#F4F0E7]/95 leading-relaxed max-w-2xl text-crisp-shadow">
                Khám phá lịch sử Việt Nam và các nền văn minh thế giới thông qua hiện vật bảo tàng,
                bản đồ tương tác có chú giải học thuật và 5 đấu trường tri thức trực quan.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <a
                  href="#explore-civilizations"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] font-bold text-sm transition-colors whitespace-nowrap"
                >
                  Bắt đầu khám phá
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  to="/arena"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#171C29]/90 hover:bg-[#1e2638] text-[#FFFFFF] font-semibold text-sm border border-[#C6A15B]/60 transition-colors whitespace-nowrap"
                >
                  Tham gia thử thách
                </Link>
              </div>
            </div>

            {/* Hero Featured Museum Plate */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <HistoricalMedia
                imageId="PLATE-VN-DONGSON"
                aspectClass="aspect-[4/3]"
                priority
                showCaption
                className="shadow-2xl border-[#C6A15B]/45"
              />
            </div>
          </div>

          {/* Full-width Personal Expedition KPI Row below Hero Split */}
          <div className="mt-10 pt-6 border-t border-[#C6A15B]/30 grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-[#101827]/85 border border-[#806744]/40">
              <p className="text-xs text-[#C6A15B] font-medium">Cấp độ &amp; Kinh nghiệm</p>
              <p className="font-mono text-xl font-bold text-[#FFFFFF] tabular-nums mt-1">
                Cấp {profile?.level ?? 1} · {profile?.xp ?? 0} XP
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#101827]/85 border border-[#806744]/40">
              <p className="text-xs text-[#C6A15B] font-medium">Bài học đã hoàn thành</p>
              <p className="font-mono text-xl font-bold text-[#FFFFFF] tabular-nums mt-1">
                {profile?.completedLessonIds.length ?? 0} / {HISTORICAL_LESSONS.length}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#101827]/85 border border-[#806744]/40">
              <p className="text-xs text-[#C6A15B] font-medium">Độ chính xác tích lũy</p>
              <p className="font-mono text-xl font-bold text-[#FFFFFF] tabular-nums mt-1">
                {accuracy}% · {profile?.totalGamesPlayed ?? 0} lượt chơi
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#101827]/85 border border-[#806744]/40">
              <p className="text-xs text-[#C6A15B] font-medium">Độ khó đề xuất hiện tại</p>
              <p className="font-mono text-xl font-bold text-[#FFFFFF] mt-1">{difficultyLabel}</p>
            </div>
          </div>

          {/* 1-Click Quick Action & AI Utilities Strip */}
          <div className="mt-5 p-4 rounded-xl bg-[#101827]/90 border border-[#C6A15B]/40 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F0D08A] shrink-0">
              <Zap className="w-4 h-4 text-[#C6A15B]" />
              Thao tác nhanh 1 chạm
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                to={`/arena?mode=arena&topic=${preferredTopic}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] text-xs font-bold transition-colors whitespace-nowrap"
              >
                <Swords className="w-3.5 h-3.5" />
                Chơi ngay theo sở thích
              </Link>
              <Link
                to={`/library?lesson=${nextUnreadLesson.id}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#171C29] hover:bg-[#1e2638] text-[#F4F0E7] border border-[#806744]/55 text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#C6A15B]" />
                Học tiếp: {nextUnreadLesson.title.slice(0, 28)}…
              </Link>
              <button
                type="button"
                onClick={() => openQuickAiDrawer({ tab: 'quiz' })}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#171C29] hover:bg-[#1e2638] text-[#F0D08A] border border-[#C6A15B]/55 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C6A15B]" />
                Tạo Quiz AI theo chủ đề
              </button>
              <button
                type="button"
                onClick={() => openQuickAiDrawer({ tab: 'assist' })}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#171C29] hover:bg-[#1e2638] text-[#F4F0E7] border border-[#806744]/55 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C6A15B]" />
                Hỏi Trợ lý Sử học AI
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EXPLORE 11 HISTORICAL CIVILIZATIONS & TOPICS */}
      <section id="explore-civilizations" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#806744]/30 pb-5">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C6A15B]">
              11 PHÒNG TRƯNG BÀY CHUYÊN ĐỀ
            </p>
            <h2 className="font-museum text-2xl sm:text-3xl font-bold text-[#FFFFFF] mt-1">
              Khám phá các Nền văn minh &amp; Bước ngoặt Lịch sử
            </h2>
          </div>
          <Link
            to="/library"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C6A15B] hover:text-[#f0d08a] whitespace-nowrap"
          >
            Xem toàn bộ Thư viện tư liệu
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HISTORICAL_CATEGORIES.map((cat) => {
            const lessonCount = HISTORICAL_LESSONS.filter((l) => l.categoryId === cat.id).length;
            const questionCount = QUIZ_QUESTIONS.filter((q) => q.categoryId === cat.id).length;
            const asset = getImageAsset(cat.coverImageId);
            const isPreferred = profile?.interests?.includes(cat.id);

            return (
              <article
                key={cat.id}
                role="button"
                tabIndex={0}
                onClick={() => navigate(`/library?category=${cat.id}`)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(`/library?category=${cat.id}`);
                  }
                }}
                className="group cursor-pointer rounded-xl overflow-hidden bg-[#171C29] border border-[#806744]/35 hover:border-[#C6A15B]/75 hover:-translate-y-0.5 transition-all duration-200 flex flex-col focus:outline-none focus:ring-2 focus:ring-[#C6A15B]"
              >
                {/* Prominent Historical Image Header */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0e1522]">
                  {asset.kind === 'interactive_map' ? (
                    <HistoricalMedia
                      imageId={cat.coverImageId}
                      showCaption={false}
                      showMetadataToggle={false}
                      allowZoom={false}
                      compactMap
                      className="rounded-none border-0 h-full"
                    />
                  ) : (
                    <img
                      src={asset.url}
                      alt={asset.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300 ${
                        asset.cropBottom ? 'backdrop-crop-taskbar' : ''
                      }`}
                    />
                  )}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#101827] via-[#101827]/25 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-xs text-[#F0D08A] font-medium text-crisp-shadow">
                    <span>{cat.eraRange}</span>
                    {isPreferred && <span className="text-[#FFFFFF] font-semibold">Quan tâm</span>}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <p className="text-xs text-[#C6A15B] font-medium">
                      {cat.region} · {lessonCount} bài học · {questionCount} câu hỏi ảnh
                    </p>
                    <h3 className="font-museum text-xl font-bold text-[#FFFFFF] mt-1.5 group-hover:text-[#F0D08A] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-sm text-[#F4F0E7]/85 mt-2 leading-relaxed">
                      {cat.shortDescription}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#806744]/25 flex items-center justify-between gap-3">
                    <Link
                      to={`/library?category=${cat.id}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#C6A15B] hover:text-[#f0d08a]"
                    >
                      <BookOpen className="w-4 h-4" />
                      Khám phá ngay
                    </Link>
                    <Link
                      to={`/arena?mode=arena&topic=${cat.id}`}
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs font-semibold text-[#F4F0E7]/80 hover:text-[#FFFFFF] whitespace-nowrap"
                    >
                      Thử thách →
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. FIVE INTERACTIVE GAME MODES SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#806744]/30 pb-5">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C6A15B]">
              HỆ THỐNG TRÒ CHƠI GIÁO DỤC CAO CẤP
            </p>
            <h2 className="font-museum text-2xl sm:text-3xl font-bold text-[#FFFFFF] mt-1">
              5 Chế độ Thử thách &amp; Giải mã Lịch sử
            </h2>
          </div>
          <Link
            to="/arena"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C6A15B] hover:text-[#f0d08a] whitespace-nowrap"
          >
            Vào Đấu trường tổng hợp
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GAME_PREVIEWS.map((game, idx) => {
            const asset = getImageAsset(game.imageId);
            const Icon = game.icon;
            return (
              <Link
                key={game.id}
                to={`/arena?mode=${game.id}`}
                className={`group relative overflow-hidden rounded-xl border border-[#806744]/40 hover:border-[#C6A15B] bg-[#171C29] transition-all flex flex-col justify-end min-h-[250px] ${
                  idx === 0 ? 'lg:col-span-2' : ''
                }`}
              >
                {asset.url && (
                  <img
                    src={asset.url}
                    alt={asset.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300 ${
                      asset.cropBottom ? 'backdrop-crop-taskbar' : ''
                    }`}
                  />
                )}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0b111d] via-[#101827]/78 to-[#101827]/35"
                  aria-hidden="true"
                />
                <div className="relative z-10 p-6 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#F0D08A] text-crisp-shadow">
                    <Icon className="w-4 h-4" />
                    <span>{game.subtitle}</span>
                  </div>
                  <h3 className="font-museum text-2xl font-bold text-[#FFFFFF] text-crisp-shadow">
                    {game.title}
                  </h3>
                  <p className="text-sm text-[#F4F0E7]/90 leading-relaxed max-w-xl text-crisp-shadow">
                    {game.desc}
                  </p>
                  <span className="inline-flex items-center gap-1.5 pt-2 text-xs font-bold text-[#C6A15B] group-hover:translate-x-1 transition-transform">
                    Chơi ngay <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
