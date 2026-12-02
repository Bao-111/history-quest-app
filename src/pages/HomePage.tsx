import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Search,
  Sparkles,
  Swords,
  Timer,
  Zap,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { HISTORICAL_CATEGORIES, getCategoryById } from '../data/categories';
import { getImageAsset } from '../data/imageRegistry';
import { HISTORICAL_LESSONS } from '../data/lessons';
import { QUIZ_QUESTIONS } from '../data/questions';
import { HistoricalMedia } from '../components/HistoricalMedia';
import { openQuickAiDrawer } from '../components/QuickAiBar';

const SPOTLIGHT_EXHIBITS = [
  { imageId: 'ART-CLASSICAL-HERITAGE', topicId: 'europe', badge: 'Di sản Cổ điển' },
  { imageId: 'ART-VN-THANHGIONG', topicId: 'vietnam', badge: 'Thánh Gióng · Văn Lang' },
  { imageId: 'ART-VN-HAIBATRUNG', topicId: 'vietnam', badge: 'Hai Bà Trưng 40 SCN' },
  { imageId: 'ART-VN-LELOI', topicId: 'vietnam', badge: 'Khởi nghĩa Lam Sơn' },
  { imageId: 'ART-VN-TUYENGON1945', topicId: 'vietnam', badge: 'Tuyên ngôn Độc lập 2/9/1945' },
  { imageId: 'ART-VN-HANOI1954', topicId: 'vietnam', badge: 'Giải phóng Thủ đô 10/10/1954' },
  { imageId: 'ART-VN-1975', topicId: 'vietnam', badge: '30/4/1975' },
  { imageId: 'PLATE-VN-DONGSON', topicId: 'vietnam', badge: 'Đông Sơn' },
  { imageId: 'ART-VN-BACHDANG-DIORAMA', topicId: 'vietnam', badge: 'Bạch Đằng 1288' },
  { imageId: 'BG-VN-DBP', topicId: 'vietnam', badge: 'Điện Biên Phủ 1954' },
  { imageId: 'ART-GR-SOCRATES', topicId: 'greece', badge: 'Triết gia Socrates' },
  { imageId: 'ART-ALEXANDER-GREAT', topicId: 'greece', badge: 'Alexander Đại Đế' },
  { imageId: 'PLATE-GR-PARTHENON', topicId: 'greece', badge: 'Hy Lạp Cổ đại' },
  { imageId: 'PLATE-GR-AGORA', topicId: 'greece', badge: 'Quảng trường Agora' },
  { imageId: 'ART-ROME-FORUM', topicId: 'rome', badge: 'La Mã Cổ đại' },
  { imageId: 'PLATE-RM-COLOSSEUM', topicId: 'rome', badge: 'Colosseum' },
  { imageId: 'PLATE-RM-AQUEDUCT', topicId: 'rome', badge: 'Hạ tầng La Mã' },
  { imageId: 'PLATE-EG-GIZA', topicId: 'egypt', badge: 'Ai Cập Cổ đại' },
  { imageId: 'ART-INDIA-GANGES', topicId: 'china', badge: 'Ấn Độ Cổ đại' },
  { imageId: 'BG-CHINA-SIEGE', topicId: 'china', badge: 'Trung Hoa Cổ đại' },
  { imageId: 'PLATE-JP-CASTLE', topicId: 'japan', badge: 'Nhật Bản Edo' },
  { imageId: 'ART-SISTINE-ADAM', topicId: 'europe', badge: 'Nhà nguyện Sistine' },
  { imageId: 'ART-EU-BAROQUE-CEILING', topicId: 'europe', badge: 'Nghệ thuật Baroque' },
  { imageId: 'ART-WORLD-MAP', topicId: 'europe', badge: 'Bản đồ Cổ' },
  { imageId: 'PLATE-EU-FLORENCE', topicId: 'europe', badge: 'Phục Hưng' },
  { imageId: 'PLATE-EU-CARAVEL', topicId: 'europe', badge: 'Hải trình Caravel' },
  { imageId: 'ART-EU-SALON', topicId: 'revolutions', badge: 'Thời đại Khai sáng' },
  { imageId: 'ART-NAPOLEON-EXILE', topicId: 'revolutions', badge: 'Bộ luật Dân sự 1804' },
  { imageId: 'ART-NAPOLEON-STHELENA', topicId: 'revolutions', badge: 'Saint Helena 1815' },
  { imageId: 'PLATE-REV-STEAM', topicId: 'revolutions', badge: 'Cách mạng Công nghiệp' },
  { imageId: 'ART-WW2-BATTLEFIELD', topicId: 'wars', badge: 'Thế chiến II (1939–1945)' },
  { imageId: 'ART-WW2-PACIFIC', topicId: 'wars', badge: 'Mặt trận Thái Bình Dương' },
  { imageId: 'BG-ANCIENT-CHARIOT', topicId: 'wars', badge: 'Chiến trận Cổ đại' },
  { imageId: 'ART-VN-VONGUYENGIAP', topicId: 'figures', badge: 'Đại tướng Võ Nguyên Giáp' },
  { imageId: 'ART-VN-PARIS1973', topicId: 'figures', badge: 'Hội nghị Paris 1973' },
  { imageId: 'ART-VN-VOTHISAU', topicId: 'figures', badge: 'Chị Võ Thị Sáu' },
  { imageId: 'ART-SCI-EINSTEIN', topicId: 'figures', badge: 'Albert Einstein' },
  { imageId: 'ART-VN-TRANHUNGDAO', topicId: 'figures', badge: 'Hào khí Đông A' },
  { imageId: 'ART-VN-HICH', topicId: 'figures', badge: 'Hịch tướng sĩ' },
  { imageId: 'BG-INK-CAVALRY', topicId: 'figures', badge: 'Danh tướng' },
  { imageId: 'ART-INV-EDISON', topicId: 'inventions', badge: 'Bóng đèn Edison 1879' },
  { imageId: 'ART-INV-TESLA', topicId: 'inventions', badge: 'Nikola Tesla & Dòng AC' },
  { imageId: 'ART-RENAISSANCE-INDUSTRIAL', topicId: 'inventions', badge: 'Phát minh Lịch sử' },
  { imageId: 'PLATE-INV-ARCHIVE', topicId: 'inventions', badge: 'Khoa học & In ấn' },
];

const DEFAULT_FEATURED_IDS = [
  'ART-VN-THANHGIONG',
  'ART-VN-LELOI',
  'ART-VN-TUYENGON1945',
  'ART-VN-VONGUYENGIAP',
  'ART-VN-PARIS1973',
  'ART-VN-HANOI1954',
  'ART-GR-SOCRATES',
  'ART-INV-EDISON',
  'ART-INV-TESLA',
  'ART-SCI-EINSTEIN',
  'ART-WW2-BATTLEFIELD',
  'ART-NAPOLEON-STHELENA',
  'ART-CLASSICAL-HERITAGE',
  'ART-VN-HAIBATRUNG',
];

const GAME_PREVIEWS = [
  {
    id: 'arena',
    title: 'Historical Arena',
    subtitle: 'Đấu trường Hình ảnh',
    desc: '8 câu hỏi hình ảnh & bản đồ, 4 quyền trợ giúp.',
    imageId: 'ART-VN-1975',
    icon: Swords,
  },
  {
    id: 'timeline',
    title: 'Timeline Challenge',
    subtitle: 'Dòng Thời Gian',
    desc: 'Xếp đúng thứ tự niên đại các biến cố lịch sử.',
    imageId: 'ART-WORLD-MAP',
    icon: Clock,
  },
  {
    id: 'detective',
    title: 'History Detective',
    subtitle: 'Thám tử Lịch sử',
    desc: 'Mở 3 manh mối sơ cấp để giải mã nhân vật ẩn.',
    imageId: 'ART-VN-HICH',
    icon: Search,
  },
  {
    id: 'blitz60',
    title: '60 Seconds Challenge',
    subtitle: 'Tốc chiến 60 Giây',
    desc: 'Trả lời liên hoàn nhanh với hệ số nhân điểm.',
    imageId: 'ART-ROME-FORUM',
    icon: Timer,
  },
  {
    id: 'artifact',
    title: 'Artifact Mystery',
    subtitle: 'Bí ẩn Hiện vật',
    desc: 'Giám định cổ vật qua nguồn gốc, niên đại, công năng.',
    imageId: 'PLATE-VN-DONGSON',
    icon: Compass,
  },
];

export function HomePage() {
  const navigate = useNavigate();
  const { profile, effectiveDifficulty, activeTopic, activeWallpaper, setActiveExperience } = useAuth();
  const [slideIdx, setSlideIdx] = useState(0);

  const selectedCategory = activeTopic !== 'all' ? getCategoryById(activeTopic) : undefined;

  const heroBg = useMemo(() => {
    if (selectedCategory) {
      const cover = getImageAsset(selectedCategory.coverImageId);
      return cover.url ? cover : getImageAsset(selectedCategory.backdropImageId);
    }
    if (activeWallpaper) {
      return getImageAsset(activeWallpaper);
    }
    return getImageAsset('ART-CLASSICAL-HERITAGE');
  }, [activeWallpaper, selectedCategory]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const activeExhibits = useMemo(() => {
    if (selectedCategory) {
      const matching = SPOTLIGHT_EXHIBITS.filter((ex) => ex.topicId === selectedCategory.id);
      if (matching.length > 0) return matching;
    }
    return SPOTLIGHT_EXHIBITS.filter((ex) => DEFAULT_FEATURED_IDS.includes(ex.imageId));
  }, [selectedCategory]);

  useEffect(() => {
    setSlideIdx(0);
  }, [activeTopic]);

  useEffect(() => {
    if (activeExhibits.length <= 1) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % activeExhibits.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [activeExhibits.length]);

  const currentExhibit = activeExhibits[slideIdx % activeExhibits.length] ?? SPOTLIGHT_EXHIBITS[0];
  const exhibitAsset = getImageAsset(currentExhibit.imageId);

  const focusedLessons = useMemo(() => {
    if (!selectedCategory) return [];
    return HISTORICAL_LESSONS.filter((l) => l.categoryId === selectedCategory.id);
  }, [selectedCategory]);

  const orderedCategories = useMemo(() => {
    if (!selectedCategory) return HISTORICAL_CATEGORIES;
    return [
      selectedCategory,
      ...HISTORICAL_CATEGORIES.filter((c) => c.id !== selectedCategory.id),
    ];
  }, [selectedCategory]);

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

  const preferredTopic = selectedCategory?.id || profile?.interests?.[0] || 'vietnam';
  const nextUnreadLesson =
    (selectedCategory
      ? HISTORICAL_LESSONS.find(
          (l) =>
            l.categoryId === selectedCategory.id &&
            !(profile?.completedLessonIds ?? []).includes(l.id)
        ) || HISTORICAL_LESSONS.find((l) => l.categoryId === selectedCategory.id)
      : undefined) ||
    HISTORICAL_LESSONS.find((l) => !(profile?.completedLessonIds ?? []).includes(l.id)) ||
    HISTORICAL_LESSONS[0];

  return (
    <div className="space-y-12 pb-10">
      {/* 1. VISUAL-FIRST MUSEUM HERO ADAPTED TO CHOSEN TOPIC / BACKDROP */}
      <section className="relative overflow-hidden border-b border-[#806744]/35">
        {heroBg.url && (
          <img
            src={heroBg.url}
            alt={heroBg.alt}
            referrerPolicy="no-referrer"
            className={`absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none ${
              heroBg.cropBottom ? 'backdrop-crop-taskbar' : ''
            }`}
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#101827]/95 via-[#101827]/80 to-[#101827]/65"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
            {/* Hero Copy Column */}
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#F0D08A] text-crisp-shadow">
                {selectedCategory
                  ? `BỐI CẢNH ĐÃ CHỌN · ${selectedCategory.eraRange}`
                  : `XIN CHÀO ${profile?.displayName?.toUpperCase() || 'NHÀ THÁM HIỂM'}`}
              </p>
              <h1 className="font-museum text-3xl sm:text-4xl lg:text-[2.7rem] font-bold text-[#FFFFFF] leading-[1.15] text-crisp-shadow">
                {selectedCategory
                  ? selectedCategory.name
                  : 'Chạm vào Quá khứ qua Hình ảnh & Trò chơi'}
              </h1>
              <p className="text-sm sm:text-base text-[#F4F0E7]/90 leading-relaxed max-w-xl text-crisp-shadow">
                {selectedCategory
                  ? selectedCategory.shortDescription
                  : 'Ngắm hiện vật, đọc nhanh ý chính và chinh phục 5 đấu trường lịch sử trực quan.'}
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                <Link
                  to={`/arena?mode=arena&topic=${preferredTopic}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] font-bold text-sm transition-colors whitespace-nowrap"
                >
                  <Swords className="w-4 h-4" />
                  {selectedCategory ? `Đấu trường ${selectedCategory.name}` : 'Chơi Thử thách ngay'}
                </Link>
                {selectedCategory ? (
                  <Link
                    to={`/library?category=${selectedCategory.id}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#171C29]/90 hover:bg-[#1e2638] text-[#FFFFFF] font-semibold text-sm border border-[#C6A15B]/55 transition-colors whitespace-nowrap"
                  >
                    <BookOpen className="w-4 h-4 text-[#C6A15B]" />
                    Mục bài {selectedCategory.name}
                  </Link>
                ) : (
                  <a
                    href="#explore-civilizations"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#171C29]/90 hover:bg-[#1e2638] text-[#FFFFFF] font-semibold text-sm border border-[#C6A15B]/55 transition-colors whitespace-nowrap"
                  >
                    Lướt xuống 11 Văn minh
                    <ArrowRight className="w-4 h-4" />
                  </a>
                )}

                <select
                  aria-label="Lướt xuống mục trên trang chủ"
                  defaultValue=""
                  onChange={(e) => {
                    const id = e.target.value;
                    if (!id) return;
                    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    e.target.value = '';
                  }}
                  className="px-3.5 py-2.5 rounded-xl bg-[#171C29]/95 border border-[#C6A15B]/55 text-xs sm:text-sm font-semibold text-[#F0D08A] focus:outline-none focus:border-[#C6A15B] cursor-pointer"
                >
                  <option value="">Lướt xuống mục...</option>
                  {selectedCategory && focusedLessons.length > 0 && (
                    <option value="home-focused-lessons">
                      Mục bài {selectedCategory.name} ({focusedLessons.length} bài)
                    </option>
                  )}
                  <option value="home-arenas">5 Đấu trường Thử thách</option>
                  <option value="explore-civilizations">11 Phòng trưng bày Văn minh</option>
                </select>
              </div>
            </div>

            {/* Interactive Exhibition Spotlight Carousel */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-[#C6A15B]/50 bg-[#101827] shadow-2xl">
                <button
                  type="button"
                  onClick={() => navigate(`/library?category=${currentExhibit.topicId}`)}
                  className="block w-full text-left cursor-pointer group focus:outline-none"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    {exhibitAsset.url && (
                      <img
                        src={exhibitAsset.url}
                        alt={exhibitAsset.alt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    )}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#0b111d] via-[#101827]/20 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#F0D08A] text-crisp-shadow">
                          {currentExhibit.badge} · {exhibitAsset.era}
                        </p>
                        <p className="font-museum text-lg sm:text-xl font-bold text-[#FFFFFF] truncate text-crisp-shadow">
                          {exhibitAsset.title}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#C6A15B] text-[#101827] text-xs font-bold shrink-0">
                        Xem
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </button>

                {activeExhibits.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Ảnh trước"
                      onClick={() =>
                        setSlideIdx((prev) => (prev - 1 + activeExhibits.length) % activeExhibits.length)
                      }
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#101827]/80 hover:bg-[#171C29] text-[#F0D08A] border border-[#C6A15B]/45 flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Ảnh tiếp theo"
                      onClick={() => setSlideIdx((prev) => (prev + 1) % activeExhibits.length)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#101827]/80 hover:bg-[#171C29] text-[#F0D08A] border border-[#C6A15B]/45 flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                <div className="px-4 py-2.5 bg-[#101827]/95 border-t border-[#806744]/30 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-[#F4F0E7]/70 truncate">
                    {selectedCategory
                      ? `Tư liệu ${selectedCategory.name}`
                      : 'Triển lãm nổi bật'}{' '}
                    ({(slideIdx % activeExhibits.length) + 1}/{activeExhibits.length})
                  </span>
                  <div className="flex items-center gap-1.5">
                    {activeExhibits.map((ex, i) => (
                      <button
                        key={ex.imageId}
                        type="button"
                        aria-label={`Chọn triển lãm ${i + 1}`}
                        onClick={() => setSlideIdx(i)}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          i === slideIdx % activeExhibits.length
                            ? 'w-5 bg-[#C6A15B]'
                            : 'w-2 bg-[#806744]/50 hover:bg-[#C6A15B]/60'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sleek Single-Row Stats + Quick Utilities Bar */}
          <div className="mt-7 p-3.5 rounded-xl bg-[#101827]/90 border border-[#C6A15B]/35 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono text-[#F4F0E7]/90">
              <span>
                <strong className="text-[#F0D08A]">Cấp {profile?.level ?? 1}</strong> · {profile?.xp ?? 0} XP
              </span>
              <span aria-hidden="true" className="text-[#806744]">|</span>
              <span>
                Bài học:{' '}
                <strong className="text-[#FFFFFF]">
                  {profile?.completedLessonIds.length ?? 0}/{HISTORICAL_LESSONS.length}
                </strong>
              </span>
              <span aria-hidden="true" className="text-[#806744]">|</span>
              <span>
                Chính xác: <strong className="text-[#FFFFFF]">{accuracy}%</strong>
              </span>
              <span aria-hidden="true" className="text-[#806744]">|</span>
              <span>
                Độ khó: <strong className="text-[#C6A15B]">{difficultyLabel}</strong>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                to={`/arena?mode=arena&topic=${preferredTopic}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] text-xs font-bold whitespace-nowrap"
              >
                <Zap className="w-3.5 h-3.5" />
                {selectedCategory ? `Chơi ${selectedCategory.name}` : 'Chơi theo sở thích'}
              </Link>
              <Link
                to={`/library?category=${nextUnreadLesson.categoryId}&lesson=${nextUnreadLesson.id}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#171C29] hover:bg-[#1e2638] text-[#F4F0E7] border border-[#806744]/50 text-xs font-semibold whitespace-nowrap"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#C6A15B]" />
                Học tiếp
              </Link>
              <button
                type="button"
                onClick={() => openQuickAiDrawer({ tab: 'quiz', query: selectedCategory?.name })}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#171C29] hover:bg-[#1e2638] text-[#F0D08A] border border-[#C6A15B]/50 text-xs font-semibold cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C6A15B]" />
                Quiz AI 1 chạm
              </button>
              <button
                type="button"
                onClick={() => openQuickAiDrawer({ tab: 'assist', query: selectedCategory?.name })}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#171C29] hover:bg-[#1e2638] text-[#F4F0E7] border border-[#806744]/50 text-xs font-semibold cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C6A15B]" />
                Hỏi AI
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* DEDICATED LESSONS SECTION FOR CHOSEN LOGIN TOPIC */}
      {selectedCategory && focusedLessons.length > 0 && (
        <section id="home-focused-lessons" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#C6A15B]/40 pb-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C6A15B]">
                MỤC BÀI BẠN ĐÃ CHỌN KHI ĐĂNG NHẬP
              </p>
              <h2 className="font-museum text-2xl sm:text-3xl font-bold text-[#FFFFFF] mt-1">
                Chuyên đề {selectedCategory.name} ({focusedLessons.length} bài)
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <select
                aria-label="Chọn bài học trong chuyên đề"
                defaultValue=""
                onChange={(e) => {
                  const lessonId = e.target.value;
                  if (lessonId) {
                    navigate(`/library?category=${selectedCategory.id}&lesson=${lessonId}`);
                  }
                }}
                className="px-3 py-1.5 rounded-lg bg-[#171C29] border border-[#C6A15B]/50 text-xs font-semibold text-[#F0D08A] focus:outline-none focus:border-[#C6A15B] cursor-pointer"
              >
                <option value="">Chọn bài trong mục này...</option>
                {focusedLessons.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.title}
                  </option>
                ))}
              </select>
              <Link
                to={`/library?category=${selectedCategory.id}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C6A15B] hover:text-[#f0d08a] whitespace-nowrap"
              >
                Vào Thư viện mục này
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => setActiveExperience('all', null)}
                className="px-3 py-1.5 rounded-lg bg-[#171C29] hover:bg-[#1e2638] border border-[#806744]/45 text-xs font-semibold text-[#F4F0E7]/85 cursor-pointer whitespace-nowrap"
              >
                Quay lại tất cả
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {focusedLessons.map((lesson) => {
              const isDone = profile?.completedLessonIds.includes(lesson.id) ?? false;
              const asset = getImageAsset(lesson.heroImageId);
              return (
                <article
                  key={lesson.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => navigate(`/library?category=${lesson.categoryId}&lesson=${lesson.id}`)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(`/library?category=${lesson.categoryId}&lesson=${lesson.id}`);
                    }
                  }}
                  className="group cursor-pointer rounded-xl overflow-hidden bg-[#171C29] border border-[#C6A15B]/55 hover:border-[#F0D08A] hover:-translate-y-0.5 transition-all flex flex-col focus:outline-none focus:ring-2 focus:ring-[#C6A15B]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0e1522]">
                    {asset.kind === 'interactive_map' ? (
                      <HistoricalMedia
                        imageId={lesson.heroImageId}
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
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101827] via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-[#F0D08A] font-semibold text-crisp-shadow">
                      <span>{lesson.period}</span>
                      {isDone && (
                        <span className="inline-flex items-center gap-1 text-emerald-300">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Đã học
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <p className="text-xs text-[#C6A15B] font-medium">
                        {lesson.countryOrRegion} · {lesson.estimatedMinutes} phút · {lesson.sections.length + 1} ảnh
                      </p>
                      <h3 className="font-museum text-lg font-bold text-[#FFFFFF] mt-1 group-hover:text-[#F0D08A] transition-colors">
                        {lesson.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#F4F0E7]/80 mt-1.5 leading-snug line-clamp-2">
                        {lesson.introduction}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C6A15B]">
                      <BookOpen className="w-3.5 h-3.5" />
                      Mở bài học ngay →
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* 2. FIVE INTERACTIVE GAME MODES SHOWCASE */}
      <section id="home-arenas" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#806744]/30 pb-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C6A15B]">
              TRÒ CHƠI LỊCH SỬ TRỰC QUAN
            </p>
            <h2 className="font-museum text-2xl sm:text-3xl font-bold text-[#FFFFFF] mt-1">
              {selectedCategory ? `5 Đấu trường · Chủ đề ${selectedCategory.name}` : '5 Đấu trường Thử thách'}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <select
              aria-label="Chọn nhanh chế độ chơi"
              defaultValue=""
              onChange={(e) => {
                const modeId = e.target.value;
                if (modeId) {
                  navigate(`/arena?mode=${modeId}&topic=${activeTopic}`);
                }
              }}
              className="px-3 py-1.5 rounded-lg bg-[#171C29] border border-[#C6A15B]/50 text-xs font-semibold text-[#F0D08A] focus:outline-none focus:border-[#C6A15B] cursor-pointer"
            >
              <option value="">Chọn chế độ chơi ngay...</option>
              {GAME_PREVIEWS.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.title} ({g.subtitle})
                </option>
              ))}
            </select>
            <Link
              to={`/arena?topic=${activeTopic}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C6A15B] hover:text-[#f0d08a] whitespace-nowrap"
            >
              Mở toàn bộ Đấu trường
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {GAME_PREVIEWS.map((game, idx) => {
            const displayImageId =
              idx === 0 && selectedCategory && getImageAsset(selectedCategory.coverImageId).url
                ? selectedCategory.coverImageId
                : game.imageId;
            const asset = getImageAsset(displayImageId);
            const Icon = game.icon;
            return (
              <Link
                key={game.id}
                to={`/arena?mode=${game.id}&topic=${activeTopic}`}
                className={`group relative overflow-hidden rounded-xl border border-[#806744]/40 hover:border-[#C6A15B] bg-[#171C29] transition-all flex flex-col justify-end min-h-[220px] ${
                  idx === 0 ? 'lg:col-span-2' : ''
                }`}
              >
                {asset.url && (
                  <img
                    src={asset.url}
                    alt={asset.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300 ${
                      asset.cropBottom ? 'backdrop-crop-taskbar' : ''
                    }`}
                  />
                )}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0b111d] via-[#101827]/72 to-[#101827]/25"
                  aria-hidden="true"
                />
                <div className="relative z-10 p-5 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#F0D08A] text-crisp-shadow">
                    <Icon className="w-4 h-4" />
                    <span>{game.subtitle}</span>
                  </div>
                  <h3 className="font-museum text-xl sm:text-2xl font-bold text-[#FFFFFF] text-crisp-shadow">
                    {game.title}
                  </h3>
                  <p className="text-sm text-[#F4F0E7]/90 max-w-lg text-crisp-shadow">
                    {game.desc}
                  </p>
                  <span className="inline-flex items-center gap-1 pt-1 text-xs font-bold text-[#C6A15B] group-hover:translate-x-1 transition-transform">
                    Chơi ngay <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. EXPLORE 11 HISTORICAL CIVILIZATIONS & TOPICS */}
      <section id="explore-civilizations" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#806744]/30 pb-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C6A15B]">
              11 PHÒNG TRƯNG BÀY CHUYÊN ĐỀ
            </p>
            <h2 className="font-museum text-2xl sm:text-3xl font-bold text-[#FFFFFF] mt-1">
              Khám phá Các Nền Văn minh
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <select
              aria-label="Chọn nhanh nền văn minh"
              defaultValue=""
              onChange={(e) => {
                const catId = e.target.value;
                if (!catId) return;
                const cat = getCategoryById(catId);
                if (cat) {
                  setActiveExperience(cat.id, cat.coverImageId);
                  navigate(`/library?category=${cat.id}`);
                }
              }}
              className="px-3 py-1.5 rounded-lg bg-[#171C29] border border-[#C6A15B]/50 text-xs font-semibold text-[#F0D08A] focus:outline-none focus:border-[#C6A15B] cursor-pointer"
            >
              <option value="">Chọn nhanh phòng chuyên đề...</option>
              {HISTORICAL_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name} ({cat.eraRange})
                </option>
              ))}
            </select>
            <Link
              to="/library"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C6A15B] hover:text-[#f0d08a] whitespace-nowrap"
            >
              Mở Thư viện tư liệu
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {orderedCategories.map((cat) => {
            const lessonCount = HISTORICAL_LESSONS.filter((l) => l.categoryId === cat.id).length;
            const questionCount = QUIZ_QUESTIONS.filter((q) => q.categoryId === cat.id).length;
            const asset = getImageAsset(cat.coverImageId);
            const isSelected = selectedCategory?.id === cat.id;
            const isPreferred = profile?.interests?.includes(cat.id);

            return (
              <article
                key={cat.id}
                role="button"
                tabIndex={0}
                onClick={() => {
                  setActiveExperience(cat.id, cat.coverImageId);
                  navigate(`/library?category=${cat.id}`);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveExperience(cat.id, cat.coverImageId);
                    navigate(`/library?category=${cat.id}`);
                  }
                }}
                className={`group cursor-pointer rounded-xl overflow-hidden bg-[#171C29] border hover:-translate-y-0.5 transition-all duration-200 flex flex-col focus:outline-none focus:ring-2 focus:ring-[#C6A15B] ${
                  isSelected
                    ? 'border-[#C6A15B] ring-1 ring-[#C6A15B]/50'
                    : 'border-[#806744]/35 hover:border-[#C6A15B]/75'
                }`}
              >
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
                    {isSelected ? (
                      <span className="text-[#FFFFFF] font-bold">Đang chọn</span>
                    ) : isPreferred ? (
                      <span className="text-[#FFFFFF] font-semibold">Yêu thích</span>
                    ) : null}
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <p className="text-xs text-[#C6A15B] font-medium">
                      {cat.region} · {lessonCount} bài · {questionCount} câu ảnh
                    </p>
                    <h3 className="font-museum text-lg font-bold text-[#FFFFFF] mt-1 group-hover:text-[#F0D08A] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#F4F0E7]/80 mt-1.5 leading-snug line-clamp-2">
                      {cat.shortDescription}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-[#806744]/25 flex items-center justify-between gap-3">
                    <Link
                      to={`/library?category=${cat.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveExperience(cat.id, cat.coverImageId);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C6A15B] hover:text-[#f0d08a]"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      Xem bài học
                    </Link>
                    <Link
                      to={`/arena?mode=arena&topic=${cat.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveExperience(cat.id, cat.coverImageId);
                      }}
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

        <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#806744]/30">
          {selectedCategory ? (
            <button
              type="button"
              onClick={() => setActiveExperience('all', null)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#171C29] border border-[#C6A15B]/45 hover:border-[#C6A15B] text-xs font-semibold text-[#F0D08A] cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Quay lại Tất cả chủ đề
            </button>
          ) : (
            <span className="text-xs text-[#F4F0E7]/65">
              Đã hiển thị đủ 11 phòng trưng bày lịch sử
            </span>
          )}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#171C29] border border-[#806744]/45 hover:border-[#C6A15B] text-xs font-semibold text-[#F0D08A] cursor-pointer"
          >
            Quay lại đầu trang ↑
          </button>
        </div>
      </section>
    </div>
  );
}
