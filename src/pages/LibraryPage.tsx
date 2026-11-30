import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookmarkCheck,
  BookmarkPlus,
  CheckCircle2,
  Clock,
  FileText,
  Landmark,
  Loader2,
  Moon,
  Search,
  Sparkles,
  Sun,
  Swords,
  Users,
  Zap,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { HISTORICAL_CATEGORIES, getCategoryById } from '../data/categories';
import { getImageAsset } from '../data/imageRegistry';
import { HISTORICAL_LESSONS } from '../data/lessons';
import { HistoricalMedia } from '../components/HistoricalMedia';
import { DeepDivePanel } from '../components/DeepDivePanel';
import { requestLessonToolkit, type LessonToolkitAction } from '../services/aiService';
import type { ConcreteDifficulty, HistoricalLesson } from '../types/history';

export function LibraryPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { profile, completeLesson, saveStudyNote } = useAuth();

  const handleBackPage = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  const activeCategory = searchParams.get('category') || 'all';
  const activeLessonId = searchParams.get('lesson') || '';

  const [queryText, setQueryText] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | ConcreteDifficulty>('all');
  const [paperMode, setPaperMode] = useState(false);
  const [completing, setCompleting] = useState(false);
  const [completionToast, setCompletionToast] = useState<string | null>(null);

  // 1-click AI Lesson Toolkit state
  const [toolkitLoading, setToolkitLoading] = useState<LessonToolkitAction | null>(null);
  const [toolkitResult, setToolkitResult] = useState<{
    action: LessonToolkitAction;
    title: string;
    content: string;
    noteDraft: string;
  } | null>(null);
  const [toolkitError, setToolkitError] = useState<string | null>(null);
  const [toolkitSaving, setToolkitSaving] = useState(false);
  const [toolkitSaved, setToolkitSaved] = useState(false);

  const seaBackdrop = getImageAsset('BG-SEA-WAVE');

  const selectedLesson: HistoricalLesson | undefined = useMemo(
    () => HISTORICAL_LESSONS.find((l) => l.id === activeLessonId),
    [activeLessonId]
  );

  const nextUnreadLesson: HistoricalLesson | undefined = useMemo(
    () => HISTORICAL_LESSONS.find((l) => !(profile?.completedLessonIds ?? []).includes(l.id)),
    [profile?.completedLessonIds]
  );

  const nextLessonAfterSelected: HistoricalLesson | undefined = useMemo(() => {
    if (!selectedLesson) return undefined;
    const idx = HISTORICAL_LESSONS.findIndex((l) => l.id === selectedLesson.id);
    if (idx < 0 || idx + 1 >= HISTORICAL_LESSONS.length) return HISTORICAL_LESSONS[0];
    return HISTORICAL_LESSONS[idx + 1];
  }, [selectedLesson]);

  const filteredLessons = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return HISTORICAL_LESSONS.filter((lesson) => {
      if (activeCategory !== 'all' && lesson.categoryId !== activeCategory) return false;
      if (difficultyFilter !== 'all' && lesson.difficulty !== difficultyFilter) return false;
      if (!q) return true;
      return (
        lesson.title.toLowerCase().includes(q) ||
        lesson.civilization.toLowerCase().includes(q) ||
        lesson.countryOrRegion.toLowerCase().includes(q) ||
        lesson.period.toLowerCase().includes(q) ||
        lesson.introduction.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, difficultyFilter, queryText]);

  const handleOpenLesson = (lessonId: string) => {
    setCompletionToast(null);
    setToolkitResult(null);
    setToolkitError(null);
    setToolkitSaved(false);
    const next = new URLSearchParams(searchParams);
    next.set('lesson', lessonId);
    setSearchParams(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRunLessonToolkit = async (lesson: HistoricalLesson, action: LessonToolkitAction) => {
    setToolkitLoading(action);
    setToolkitError(null);
    setToolkitSaved(false);
    try {
      const milestonesSummary = lesson.milestones.map((m) => `${m.year}: ${m.event}`).join('; ');
      const res = await requestLessonToolkit({
        lessonTitle: lesson.title,
        period: lesson.period,
        civilization: lesson.civilization,
        introduction: lesson.introduction,
        outcomes: lesson.outcomes,
        significance: lesson.significance,
        milestonesSummary,
        action,
      });
      setToolkitResult({ action, ...res });
    } catch (err) {
      setToolkitError(err instanceof Error ? err.message : 'Không thể tạo tiện ích AI lúc này.');
    } finally {
      setToolkitLoading(null);
    }
  };

  const handleSaveToolkitNote = async (lesson: HistoricalLesson) => {
    if (!toolkitResult || toolkitSaving) return;
    setToolkitSaving(true);
    try {
      await saveStudyNote(
        'lesson',
        `${lesson.id}_${toolkitResult.action}`,
        toolkitResult.title.slice(0, 150),
        toolkitResult.noteDraft
      );
      setToolkitSaved(true);
    } catch (err) {
      setToolkitError(err instanceof Error ? err.message : 'Không thể lưu vào sổ tay.');
    } finally {
      setToolkitSaving(false);
    }
  };

  const handleBackToList = () => {
    const next = new URLSearchParams(searchParams);
    next.delete('lesson');
    setSearchParams(next);
  };

  const handleCompleteLesson = async (lesson: HistoricalLesson) => {
    setCompleting(true);
    setCompletionToast(null);
    try {
      const res = await completeLesson(lesson.id);
      if (res.alreadyCompleted) {
        setCompletionToast('Bạn đã hoàn thành bài học này trước đó.');
      } else {
        setCompletionToast(`Chúc mừng! Bạn vừa hoàn thành bài học và nhận +${res.xpAwarded} XP.`);
      }
    } catch (err) {
      setCompletionToast(err instanceof Error ? err.message : 'Không thể ghi nhận tiến trình lúc này.');
    } finally {
      setCompleting(false);
    }
  };

  // === LESSON DETAIL VIEW (Museum Editorial Monograph) ===
  if (selectedLesson) {
    const isCompleted = profile?.completedLessonIds.includes(selectedLesson.id) ?? false;
    const lessonBg = getImageAsset(selectedLesson.backdropImageId);
    const cat = getCategoryById(selectedLesson.categoryId);

    return (
      <div className="pb-16">
        {/* Lesson Hero Header */}
        <section className="relative overflow-hidden border-b border-[#806744]/35">
          {lessonBg.url && (
            <img
              src={lessonBg.url}
              alt={lessonBg.alt}
              referrerPolicy="no-referrer"
              className={`absolute inset-0 w-full h-full object-cover pointer-events-none select-none ${
                lessonBg.cropBottom ? 'backdrop-crop-taskbar' : ''
              }`}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#101827] via-[#101827]/85 to-[#101827]/65" />

          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleBackToList}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#F0D08A] hover:text-[#FFFFFF] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Quay lại Thư viện Lịch sử
              </button>

              <button
                type="button"
                onClick={() => setPaperMode((v) => !v)}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#171C29]/90 border border-[#C6A15B]/45 text-[#F4F0E7] hover:border-[#C6A15B] cursor-pointer"
              >
                {paperMode ? <Moon className="w-3.5 h-3.5 text-[#C6A15B]" /> : <Sun className="w-3.5 h-3.5 text-[#C6A15B]" />}
                {paperMode ? 'Chế độ Phòng tối Bảo tàng' : 'Chế độ Giấy lưu trữ sáng'}
              </button>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold text-[#F0D08A] text-crisp-shadow">
                {cat?.name || selectedLesson.civilization} · {selectedLesson.countryOrRegion} · {selectedLesson.period}
              </p>
              <h1 className="font-museum text-3xl sm:text-4xl font-bold text-[#FFFFFF] leading-tight text-crisp-shadow">
                {selectedLesson.title}
              </h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#F4F0E7]/85">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#C6A15B]" />
                  {selectedLesson.estimatedMinutes} phút đọc
                </span>
                <span aria-hidden="true">·</span>
                <span>Thế kỷ: {selectedLesson.century}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedLesson.sections.length + 1} tư liệu hình ảnh &amp; bản đồ</span>
              </div>
            </div>
          </div>
        </section>

        {/* Monograph Reading Surface (Dark Museum OR Warm Ivory Archival Paper) */}
        <article
          className={`max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 rounded-2xl border transition-colors ${
            paperMode
              ? 'bg-[#F4F0E7] text-[#171C29] border-[#806744]/40 p-6 sm:p-10'
              : 'bg-[#171C29] text-[#F4F0E7] border-[#806744]/35 p-6 sm:p-10'
          }`}
        >
          <div className="space-y-10">
            {/* Lead Museum Plate */}
            <HistoricalMedia imageId={selectedLesson.heroImageId} aspectClass="aspect-[16/9]" priority />

            {/* 1-Click AI Study Toolkit Strip (Zero typing required) */}
            <div
              className={`p-4 sm:p-5 rounded-xl border space-y-3 ${
                paperMode
                  ? 'bg-[#EBE5D8] border-[#806744]/40 text-[#171C29]'
                  : 'bg-[#101827] border-[#C6A15B]/45 text-[#F4F0E7]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C6A15B]">
                  <Sparkles className="w-4 h-4" />
                  Tiện ích học nhanh AI · 1 chạm
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {(
                    [
                      { id: 'tldr', label: 'Tóm tắt 30s' },
                      { id: 'flashcards', label: '3 Thẻ ghi nhớ' },
                      { id: 'exam_tips', label: 'Mẹo tránh nhầm lẫn' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      disabled={toolkitLoading !== null}
                      onClick={() => void handleRunLessonToolkit(selectedLesson, item.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer disabled:opacity-50 ${
                        toolkitResult?.action === item.id
                          ? 'bg-[#C6A15B] text-[#101827]'
                          : paperMode
                            ? 'bg-[#F4F0E7] hover:bg-[#e5decb] text-[#171C29] border border-[#806744]/40'
                            : 'bg-[#171C29] hover:bg-[#1e2638] text-[#F4F0E7] border border-[#C6A15B]/40'
                      }`}
                    >
                      {toolkitLoading === item.id && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {toolkitError && (
                <p className="text-xs text-amber-300">{toolkitError}</p>
              )}

              {toolkitResult && (
                <div
                  className={`p-4 rounded-xl border space-y-3 ${
                    paperMode
                      ? 'bg-[#F4F0E7] border-[#806744]/35 text-[#171C29]'
                      : 'bg-[#171C29] border-[#806744]/40 text-[#F4F0E7]'
                  }`}
                >
                  <p className="text-xs font-bold text-[#C6A15B] uppercase tracking-wider">
                    {toolkitResult.title}
                  </p>
                  <div className="text-sm leading-relaxed whitespace-pre-line">
                    {toolkitResult.content}
                  </div>
                  <div className="pt-2 border-t border-[#806744]/25 flex justify-end">
                    <button
                      type="button"
                      disabled={toolkitSaving || toolkitSaved}
                      onClick={() => void handleSaveToolkitNote(selectedLesson)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] cursor-pointer disabled:opacity-65"
                    >
                      {toolkitSaved ? (
                        <>
                          <BookmarkCheck className="w-3.5 h-3.5" />
                          Đã lưu vào Sổ tay
                        </>
                      ) : (
                        <>
                          <BookmarkPlus className="w-3.5 h-3.5" />
                          {toolkitSaving ? 'Đang lưu...' : 'Lưu vào Sổ tay 1 chạm'}
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Introduction & Context */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-4">
                <h2 className="font-museum text-2xl font-bold">Giới thiệu &amp; Bối cảnh lịch sử</h2>
                <p className="text-base leading-[1.8]">{selectedLesson.introduction}</p>
                <p className={`text-sm leading-[1.8] ${paperMode ? 'text-[#2b3140]' : 'text-[#F4F0E7]/85'}`}>
                  {selectedLesson.context}
                </p>
              </div>

              {/* Margin Milestones & Figures */}
              <aside
                className={`lg:col-span-5 p-5 rounded-xl border space-y-5 ${
                  paperMode
                    ? 'bg-[#EBE5D8] border-[#806744]/35'
                    : 'bg-[#101827] border-[#806744]/35'
                }`}
              >
                <div>
                  <h3 className="text-xs font-bold tracking-wider uppercase text-[#A6823E] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    Mốc thời gian trọng yếu
                  </h3>
                  <dl className="mt-3 space-y-2.5">
                    {selectedLesson.milestones.map((m) => (
                      <div key={m.year + m.event} className="text-xs border-b border-[#806744]/20 pb-2 last:border-0">
                        <dt className="font-mono font-bold text-[#C6A15B]">{m.year}</dt>
                        <dd className={`mt-0.5 leading-relaxed ${paperMode ? 'text-[#171C29]' : 'text-[#F4F0E7]/85'}`}>
                          {m.event}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div>
                  <h3 className="text-xs font-bold tracking-wider uppercase text-[#A6823E] flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5" />
                    Nhân vật liên quan
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {selectedLesson.keyFigures.map((fig) => (
                      <li key={fig.name} className="text-xs">
                        <span className="font-bold">{fig.name}</span>
                        <span className="text-[#A6823E] ml-1.5 font-mono">({fig.years})</span>
                        <p className={`mt-0.5 ${paperMode ? 'text-[#2b3140]' : 'text-[#F4F0E7]/75'}`}>{fig.role}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>

            {/* Multi-Image Illustrated Sections */}
            <div className="space-y-10 pt-4 border-t border-[#806744]/30">
              {selectedLesson.sections.map((sec) => (
                <section key={sec.heading} className="space-y-4">
                  <h2 className="font-museum text-2xl font-bold">{sec.heading}</h2>
                  <p className="text-base leading-[1.8] max-w-3xl">{sec.body}</p>
                  <HistoricalMedia imageId={sec.imageId} aspectClass="aspect-[16/9]" />
                  <div
                    className={`p-4 rounded-xl border text-sm leading-relaxed ${
                      paperMode
                        ? 'bg-[#EBE5D8] border-[#806744]/40 text-[#171C29]'
                        : 'bg-[#101827] border-[#C6A15B]/40 text-[#F4F0E7]'
                    }`}
                  >
                    <span className="font-bold text-[#C6A15B]">Điểm cốt lõi cần ghi nhớ: </span>
                    {sec.keyTakeaway}
                  </div>
                </section>
              ))}
            </div>

            {/* Outcomes, Significance & Historiographical Note */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#806744]/30">
              <div
                className={`p-5 rounded-xl border ${
                  paperMode ? 'bg-[#EBE5D8] border-[#806744]/35' : 'bg-[#101827] border-[#806744]/35'
                }`}
              >
                <h3 className="font-museum text-lg font-bold text-[#C6A15B]">Kết quả lịch sử</h3>
                <p className="mt-2 text-sm leading-relaxed">{selectedLesson.outcomes}</p>
              </div>
              <div
                className={`p-5 rounded-xl border ${
                  paperMode ? 'bg-[#EBE5D8] border-[#806744]/35' : 'bg-[#101827] border-[#806744]/35'
                }`}
              >
                <h3 className="font-museum text-lg font-bold text-[#C6A15B]">Ý nghĩa lâu dài</h3>
                <p className="mt-2 text-sm leading-relaxed">{selectedLesson.significance}</p>
              </div>
            </div>

            {selectedLesson.historiographicalNote && (
              <div
                className={`p-5 rounded-xl border ${
                  paperMode ? 'bg-[#E6DFCE] border-[#806744]/45' : 'bg-[#1e2436] border-[#C6A15B]/40'
                }`}
              >
                <h3 className="text-xs font-bold tracking-wider uppercase text-[#C6A15B]">
                  Lưu ý sử học &amp; Thảo luận học thuật
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed">{selectedLesson.historiographicalNote}</p>
              </div>
            )}

            {/* References */}
            <div className="pt-4 border-t border-[#806744]/30">
              <h3 className="text-xs font-bold tracking-wider uppercase text-[#C6A15B] flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" />
                Nguồn tham khảo đáng tin cậy
              </h3>
              <ul className="mt-3 space-y-1.5 text-xs">
                {selectedLesson.references.map((ref) => (
                  <li key={ref.title}>
                    <span className="font-semibold">{ref.title}</span> — {ref.authorOrOrg}
                    {ref.year ? ` (${ref.year})` : ''}
                  </li>
                ))}
              </ul>
            </div>

            {/* Deep Dive Interactive Panel on the Lesson */}
            <DeepDivePanel
              targetType="lesson"
              targetId={selectedLesson.id}
              topicTitle={selectedLesson.title}
              era={selectedLesson.period}
              questionPrompt={`Phân tích chuyên sâu bài học: ${selectedLesson.title}`}
              correctAnswer={selectedLesson.significance}
              deepDive={{
                whyCorrect: selectedLesson.introduction + ' ' + selectedLesson.outcomes,
                wrongOptionsContrast:
                  'Cần đặt sự kiện vào đúng điều kiện địa lý, kinh tế và kỹ thuật của thời đại đó thay vì đánh giá theo tiêu chuẩn hiện đại.',
                causalChain: {
                  cause: selectedLesson.context,
                  decisionOrTurningPoint: selectedLesson.sections[0]?.keyTakeaway || selectedLesson.title,
                  longTermImpact: selectedLesson.significance,
                },
                historiographicalDebate: selectedLesson.historiographicalNote,
                sources: selectedLesson.references.map((r) => `${r.title} (${r.authorOrOrg})`),
                followUpSuggestions: [
                  `Vì sao ${selectedLesson.title} lại trở thành bước ngoặt của thời đại ${selectedLesson.period}?`,
                  `Bài học lớn nhất từ ${selectedLesson.civilization} đối với thế giới ngày nay là gì?`,
                ],
              }}
            />

            {/* Completion & Launch Quiz Bar */}
            <div className="pt-6 border-t border-[#806744]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                {completionToast && <p className="text-sm font-semibold text-[#C6A15B]">{completionToast}</p>}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={completing}
                  onClick={() => void handleCompleteLesson(selectedLesson)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                    isCompleted
                      ? 'bg-emerald-700 text-white'
                      : 'bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {isCompleted ? 'Đã hoàn thành bài học' : 'Đánh dấu hoàn thành (+120 XP)'}
                </button>
                <Link
                  to={`/arena?mode=arena&topic=${selectedLesson.categoryId}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#101827] hover:bg-[#1e2638] text-[#F4F0E7] border border-[#C6A15B]/55"
                >
                  <Swords className="w-4 h-4 text-[#C6A15B]" />
                  Thử thách chủ đề này
                </Link>
                {nextLessonAfterSelected && nextLessonAfterSelected.id !== selectedLesson.id && (
                  <button
                    type="button"
                    onClick={() => handleOpenLesson(nextLessonAfterSelected.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#1e2436] hover:bg-[#273047] text-[#F0D08A] border border-[#806744]/45 cursor-pointer"
                  >
                    Bài tiếp theo
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </article>
      </div>
    );
  }

  // === LIBRARY CATALOG VIEW ===
  return (
    <div className="space-y-10 pb-12">
      {/* Sea Wave Ambient Library Banner (User's Sea Image strictly as backdrop) */}
      <section className="relative overflow-hidden border-b border-[#806744]/35">
        {seaBackdrop.url && (
          <img
            src={seaBackdrop.url}
            alt={seaBackdrop.alt}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full backdrop-crop-taskbar pointer-events-none select-none"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0b111d]/95 via-[#101827]/84 to-[#101827]/72"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleBackPage}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#171C29]/90 border border-[#C6A15B]/45 hover:border-[#C6A15B] text-xs font-semibold text-[#F0D08A] hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Quay lại
            </button>
          </div>
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#F0D08A] text-crisp-shadow">
            THƯ VIỆN TƯ LIỆU &amp; HÌNH ẢNH LỊCH SỬ
          </p>
          <h1 className="font-museum text-3xl sm:text-4xl font-bold text-[#FFFFFF] text-crisp-shadow max-w-3xl">
            Kho Tri thức Đa chiều có Trích dẫn &amp; Bản đồ Tương tác
          </h1>
          <p className="text-sm sm:text-base text-[#F4F0E7]/95 max-w-2xl leading-relaxed text-crisp-shadow">
            Mỗi chuyên đề gồm nhiều tư liệu hình ảnh, sơ đồ lịch sử, mốc niên biểu, nhân vật và
            trích dẫn nguồn sử liệu đáng tin cậy.
          </p>

          {/* Search, Difficulty & 1-Click Continue Controls */}
          <div className="pt-2 flex flex-col lg:flex-row gap-3 max-w-5xl">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#C6A15B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
                placeholder="Tìm bài học theo nền văn minh, quốc gia, sự kiện, nhân vật..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#101827]/95 border border-[#C6A15B]/50 text-sm text-[#FFFFFF] placeholder:text-[#F4F0E7]/50 focus:outline-none focus:border-[#C6A15B]"
              />
            </div>

            <div className="flex items-center gap-1 p-1 rounded-xl bg-[#101827]/95 border border-[#806744]/50 shrink-0">
              {(['all', 'easy', 'medium', 'hard'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setDifficultyFilter(lvl)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    difficultyFilter === lvl
                      ? 'bg-[#C6A15B] text-[#101827]'
                      : 'text-[#F4F0E7]/85 hover:text-[#FFFFFF]'
                  }`}
                >
                  {lvl === 'all' ? 'Mọi cấp độ' : lvl === 'easy' ? 'Cơ bản' : lvl === 'medium' ? 'Tiêu chuẩn' : 'Chuyên sâu'}
                </button>
              ))}
            </div>

            {nextUnreadLesson && (
              <button
                type="button"
                onClick={() => handleOpenLesson(nextUnreadLesson.id)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5" />
                Mở bài chưa đọc
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          <button
            type="button"
            onClick={() => {
              const next = new URLSearchParams(searchParams);
              next.delete('category');
              setSearchParams(next);
            }}
            className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-[#C6A15B] text-[#101827]'
                : 'bg-[#171C29] text-[#F4F0E7]/85 border border-[#806744]/40 hover:border-[#C6A15B]'
            }`}
          >
            Tất cả ({HISTORICAL_LESSONS.length})
          </button>
          {HISTORICAL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                const next = new URLSearchParams(searchParams);
                next.set('category', cat.id);
                setSearchParams(next);
              }}
              className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#C6A15B] text-[#101827]'
                  : 'bg-[#171C29] text-[#F4F0E7]/85 border border-[#806744]/40 hover:border-[#C6A15B]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Lessons Grid */}
        {filteredLessons.length === 0 ? (
          <div className="p-12 rounded-xl border border-[#806744]/35 bg-[#171C29] text-center space-y-3">
            <Landmark className="w-8 h-8 text-[#C6A15B] mx-auto" />
            <p className="font-museum text-xl text-[#FFFFFF]">Không tìm thấy chuyên đề phù hợp</p>
            <p className="text-sm text-[#F4F0E7]/75">Hãy thử xóa từ khóa hoặc chuyển bộ lọc sang "Tất cả".</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredLessons.map((lesson) => {
              const isDone = profile?.completedLessonIds.includes(lesson.id) ?? false;
              const asset = getImageAsset(lesson.heroImageId);
              return (
                <article
                  key={lesson.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleOpenLesson(lesson.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleOpenLesson(lesson.id);
                    }
                  }}
                  className="group cursor-pointer rounded-xl overflow-hidden bg-[#171C29] border border-[#806744]/35 hover:border-[#C6A15B]/75 hover:-translate-y-0.5 transition-all flex flex-col focus:outline-none focus:ring-2 focus:ring-[#C6A15B]"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0e1522]">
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
                        className={`w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300 ${
                          asset.cropBottom ? 'backdrop-crop-taskbar' : ''
                        }`}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101827] via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-[#F0D08A] font-semibold text-crisp-shadow">
                      <span>{lesson.period}</span>
                      {isDone && (
                        <span className="inline-flex items-center gap-1 text-emerald-300">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Đã hoàn thành
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <p className="text-xs text-[#C6A15B] font-medium">
                        {lesson.countryOrRegion} · {lesson.estimatedMinutes} phút · {lesson.sections.length + 1} tư liệu hình
                      </p>
                      <h2 className="font-museum text-xl font-bold text-[#FFFFFF] mt-1.5 group-hover:text-[#F0D08A] transition-colors">
                        {lesson.title}
                      </h2>
                      <p className="text-sm text-[#F4F0E7]/85 mt-2 leading-relaxed">
                        {lesson.introduction}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#806744]/25 flex items-center justify-between">
                      <span className="text-xs text-[#F4F0E7]/65">
                        {lesson.references.length} nguồn sử liệu tham khảo
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenLesson(lesson.id);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] text-xs font-bold cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        Đọc chuyên đề
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
