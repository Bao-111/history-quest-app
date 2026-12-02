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
  Image as ImageIcon,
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

type DetailTab = 'visual' | 'timeline' | 'ai';

export function LibraryPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { profile, completeLesson, saveStudyNote, activeTopic, setActiveExperience } = useAuth();

  const handleBackPage = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  const activeCategory = searchParams.get('category') || activeTopic || 'all';
  const activeLessonId = searchParams.get('lesson') || '';

  const [queryText, setQueryText] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | ConcreteDifficulty>('all');
  const [paperMode, setPaperMode] = useState(false);
  const [detailTab, setDetailTab] = useState<DetailTab>('visual');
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

  const selectedCategoryObj = activeCategory !== 'all' ? getCategoryById(activeCategory) : undefined;
  const seaBackdrop = selectedCategoryObj
    ? getImageAsset(selectedCategoryObj.coverImageId).url
      ? getImageAsset(selectedCategoryObj.coverImageId)
      : getImageAsset(selectedCategoryObj.backdropImageId)
    : getImageAsset('BG-SEA-WAVE');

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
    setDetailTab('visual');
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
        setCompletionToast(`Hoàn thành! Bạn nhận +${res.xpAwarded} XP.`);
      }
    } catch (err) {
      setCompletionToast(err instanceof Error ? err.message : 'Không thể ghi nhận tiến trình lúc này.');
    } finally {
      setCompleting(false);
    }
  };

  // === LESSON DETAIL VIEW (3-Tab Visual Storyboard — Clean, Scannable, Zero Wall of Text) ===
  if (selectedLesson) {
    const isCompleted = profile?.completedLessonIds.includes(selectedLesson.id) ?? false;
    const lessonBg = getImageAsset(selectedLesson.backdropImageId);
    const cat = getCategoryById(selectedLesson.categoryId);

    return (
      <div className="pb-14">
        {/* Compact Hero Header */}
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

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleBackToList}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#171C29]/90 border border-[#C6A15B]/45 hover:border-[#C6A15B] text-xs font-semibold text-[#F0D08A] hover:text-[#FFFFFF] cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Quay lại Thư viện
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="Lướt xuống phần trong bài học"
                  defaultValue=""
                  onChange={(e) => {
                    const val = e.target.value;
                    if (!val) return;
                    if (val === 'tab-timeline') {
                      setDetailTab('timeline');
                      window.setTimeout(() => {
                        document.getElementById('lesson-detail-tabs')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }, 40);
                    } else if (val === 'tab-ai') {
                      setDetailTab('ai');
                      window.setTimeout(() => {
                        document.getElementById('lesson-detail-tabs')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }, 40);
                    } else {
                      setDetailTab('visual');
                      window.setTimeout(() => {
                        document.getElementById(val)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }, 40);
                    }
                    e.target.value = '';
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#171C29]/95 border border-[#C6A15B]/50 text-xs font-semibold text-[#F0D08A] focus:outline-none focus:border-[#C6A15B] cursor-pointer"
                >
                  <option value="">Lướt xuống phần bài...</option>
                  <option value="lesson-overview">Toàn cảnh nhanh</option>
                  {selectedLesson.sections.map((sec, i) => (
                    <option key={sec.heading} value={`lesson-sec-${i}`}>
                      Phần 0{i + 1}: {sec.heading}
                    </option>
                  ))}
                  <option value="lesson-outcomes">Kết quả &amp; Ý nghĩa</option>
                  <option value="tab-timeline">Mốc thời gian &amp; Nhân vật</option>
                  <option value="tab-ai">Tóm tắt AI &amp; Đào sâu</option>
                </select>

                <select
                  aria-label="Đổi nhanh bài học khác"
                  value={selectedLesson.id}
                  onChange={(e) => handleOpenLesson(e.target.value)}
                  className="px-3 py-1.5 rounded-lg bg-[#171C29]/95 border border-[#806744]/55 text-xs text-[#FFFFFF] max-w-[210px] focus:outline-none focus:border-[#C6A15B] cursor-pointer"
                >
                  {HISTORICAL_LESSONS.map((l) => (
                    <option key={l.id} value={l.id}>
                      Bài: {l.title}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => setPaperMode((v) => !v)}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#171C29]/90 border border-[#C6A15B]/45 text-[#F4F0E7] hover:border-[#C6A15B] cursor-pointer"
                >
                  {paperMode ? <Moon className="w-3.5 h-3.5 text-[#C6A15B]" /> : <Sun className="w-3.5 h-3.5 text-[#C6A15B]" />}
                  {paperMode ? 'Nền tối Bảo tàng' : 'Nền giấy sáng'}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#F0D08A] text-crisp-shadow">
                {cat?.name || selectedLesson.civilization} · {selectedLesson.countryOrRegion} · {selectedLesson.period}
              </p>
              <h1 className="font-museum text-2xl sm:text-4xl font-bold text-[#FFFFFF] leading-tight text-crisp-shadow">
                {selectedLesson.title}
              </h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#F4F0E7]/80">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#C6A15B]" />
                  {selectedLesson.estimatedMinutes} phút
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedLesson.sections.length + 1} hình tư liệu</span>
                <span aria-hidden="true">·</span>
                <span>{selectedLesson.milestones.length} mốc niên biểu</span>
              </div>
            </div>
          </div>
        </section>

        {/* Visual Storyboard Surface */}
        <article
          className={`max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 rounded-2xl border transition-colors ${
            paperMode
              ? 'bg-[#F4F0E7] text-[#171C29] border-[#806744]/40 p-5 sm:p-8'
              : 'bg-[#171C29] text-[#F4F0E7] border-[#806744]/35 p-5 sm:p-8'
          }`}
        >
          <div className="space-y-7">
            {/* Interactive Segmented Tab Bar */}
            <div id="lesson-detail-tabs" className="flex flex-wrap items-center gap-2 border-b border-[#806744]/30 pb-4">
              {(
                [
                  { id: 'visual', label: 'Hình ảnh & Cốt lõi', icon: ImageIcon },
                  { id: 'timeline', label: 'Mốc & Nhân vật', icon: Users },
                  { id: 'ai', label: 'Tóm tắt AI & Đào sâu', icon: Sparkles },
                ] as const
              ).map((t) => {
                const Icon = t.icon;
                const active = detailTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setDetailTab(t.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#C6A15B] text-[#101827]'
                        : paperMode
                          ? 'bg-[#EBE5D8] text-[#171C29] hover:bg-[#e1d9c6]'
                          : 'bg-[#101827] text-[#F4F0E7]/85 border border-[#806744]/35 hover:border-[#C6A15B]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {t.label}
                  </button>
                );
              })}
            </div>

            {/* TAB 1: VISUAL STORYBOARD */}
            {detailTab === 'visual' && (
              <div className="space-y-8">
                {/* Lead Picture + Short Hook Side-by-Side */}
                <div id="lesson-overview" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-7">
                    <HistoricalMedia imageId={selectedLesson.heroImageId} aspectClass="aspect-[16/10]" priority />
                  </div>
                  <div className="lg:col-span-5 space-y-4">
                    <div
                      className={`p-5 rounded-xl border space-y-3 ${
                        paperMode ? 'bg-[#EBE5D8] border-[#806744]/35' : 'bg-[#101827] border-[#806744]/35'
                      }`}
                    >
                      <p className="text-xs font-bold uppercase tracking-wider text-[#C6A15B]">
                        Toàn cảnh nhanh
                      </p>
                      <p className="text-sm sm:text-base leading-relaxed">{selectedLesson.introduction}</p>
                      <p className={`text-xs sm:text-sm leading-relaxed ${paperMode ? 'text-[#2b3140]' : 'text-[#F4F0E7]/80'}`}>
                        {selectedLesson.context}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Alternating Visual Story Cards */}
                <div className="space-y-6 pt-2 border-t border-[#806744]/25">
                  {selectedLesson.sections.map((sec, idx) => (
                    <section
                      id={`lesson-sec-${idx}`}
                      key={sec.heading}
                      className={`p-4 sm:p-5 rounded-2xl border grid grid-cols-1 lg:grid-cols-12 gap-6 items-center ${
                        paperMode ? 'bg-[#EBE5D8]/60 border-[#806744]/30' : 'bg-[#101827]/75 border-[#806744]/30'
                      }`}
                    >
                      <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                        <HistoricalMedia imageId={sec.imageId} aspectClass="aspect-[16/10]" />
                      </div>
                      <div className="lg:col-span-6 space-y-3">
                        <p className="text-xs font-mono font-bold text-[#C6A15B]">PHẦN 0{idx + 1}</p>
                        <h2 className="font-museum text-xl sm:text-2xl font-bold leading-snug">{sec.heading}</h2>
                        <p className={`text-sm leading-relaxed ${paperMode ? 'text-[#171C29]/90' : 'text-[#F4F0E7]/88'}`}>
                          {sec.body}
                        </p>
                        <div
                          className={`p-3.5 rounded-xl border text-xs sm:text-sm leading-relaxed ${
                            paperMode
                              ? 'bg-[#F4F0E7] border-[#806744]/35 text-[#171C29]'
                              : 'bg-[#171C29] border-[#C6A15B]/45 text-[#F4F0E7]'
                          }`}
                        >
                          <span className="font-bold text-[#C6A15B]">Ý chính: </span>
                          {sec.keyTakeaway}
                        </div>
                      </div>
                    </section>
                  ))}
                </div>

                {/* Compact Outcomes & Significance */}
                <div id="lesson-outcomes" className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[#806744]/25">
                  <div
                    className={`p-4 rounded-xl border ${
                      paperMode ? 'bg-[#EBE5D8] border-[#806744]/35' : 'bg-[#101827] border-[#806744]/35'
                    }`}
                  >
                    <h3 className="font-museum text-base font-bold text-[#C6A15B]">Kết quả</h3>
                    <p className="mt-1.5 text-sm leading-relaxed">{selectedLesson.outcomes}</p>
                  </div>
                  <div
                    className={`p-4 rounded-xl border ${
                      paperMode ? 'bg-[#EBE5D8] border-[#806744]/35' : 'bg-[#101827] border-[#806744]/35'
                    }`}
                  >
                    <h3 className="font-museum text-base font-bold text-[#C6A15B]">Ý nghĩa lịch sử</h3>
                    <p className="mt-1.5 text-sm leading-relaxed">{selectedLesson.significance}</p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: TIMELINE MILESTONES, KEY FIGURES & REFERENCES */}
            {detailTab === 'timeline' && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-museum text-xl font-bold mb-3 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-[#C6A15B]" />
                    Các mốc thời gian trọng yếu
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {selectedLesson.milestones.map((m) => (
                      <div
                        key={m.year + m.event}
                        className={`p-4 rounded-xl border ${
                          paperMode ? 'bg-[#EBE5D8] border-[#806744]/35' : 'bg-[#101827] border-[#806744]/35'
                        }`}
                      >
                        <p className="font-mono text-sm font-bold text-[#C6A15B]">{m.year}</p>
                        <p className="text-sm mt-1.5 leading-relaxed">{m.event}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="font-museum text-xl font-bold mb-3 flex items-center gap-2">
                    <Users className="w-5 h-5 text-[#C6A15B]" />
                    Nhân vật tiêu biểu
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {selectedLesson.keyFigures.map((fig) => (
                      <div
                        key={fig.name}
                        className={`p-4 rounded-xl border ${
                          paperMode ? 'bg-[#EBE5D8] border-[#806744]/35' : 'bg-[#101827] border-[#806744]/35'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="font-bold text-base">{fig.name}</h3>
                          <span className="text-xs font-mono text-[#C6A15B]">{fig.years}</span>
                        </div>
                        <p className={`text-sm mt-1.5 leading-relaxed ${paperMode ? 'text-[#2b3140]' : 'text-[#F4F0E7]/85'}`}>
                          {fig.role}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {selectedLesson.historiographicalNote && (
                  <div
                    className={`p-4 rounded-xl border ${
                      paperMode ? 'bg-[#E6DFCE] border-[#806744]/45' : 'bg-[#1e2436] border-[#C6A15B]/40'
                    }`}
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-[#C6A15B]">Ghi chú sử học</p>
                    <p className="mt-1 text-sm leading-relaxed">{selectedLesson.historiographicalNote}</p>
                  </div>
                )}

                <div className="pt-3 border-t border-[#806744]/30">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#C6A15B] flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5" />
                    Nguồn tham khảo
                  </p>
                  <ul className="mt-2 space-y-1 text-xs">
                    {selectedLesson.references.map((ref) => (
                      <li key={ref.title}>
                        <span className="font-semibold">{ref.title}</span> — {ref.authorOrOrg}
                        {ref.year ? ` (${ref.year})` : ''}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* TAB 3: 1-CLICK AI TOOLKIT & DEEP DIVE */}
            {detailTab === 'ai' && (
              <div className="space-y-6">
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
                      Tóm tắt nhanh AI · 1 chạm
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {(
                        [
                          { id: 'tldr', label: 'Tóm tắt 30s' },
                          { id: 'flashcards', label: '3 Thẻ ghi nhớ' },
                          { id: 'exam_tips', label: 'Mẹo tránh nhầm' },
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

                  {toolkitError && <p className="text-xs text-amber-300">{toolkitError}</p>}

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
                      <div className="text-sm leading-relaxed whitespace-pre-line">{toolkitResult.content}</div>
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
                              Đã lưu Sổ tay
                            </>
                          ) : (
                            <>
                              <BookmarkPlus className="w-3.5 h-3.5" />
                              {toolkitSaving ? 'Đang lưu...' : 'Lưu vào Sổ tay'}
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <DeepDivePanel
                  targetType="lesson"
                  targetId={selectedLesson.id}
                  topicTitle={selectedLesson.title}
                  era={selectedLesson.period}
                  questionPrompt={`Phân tích nhanh: ${selectedLesson.title}`}
                  correctAnswer={selectedLesson.significance}
                  defaultOpen
                  deepDive={{
                    whyCorrect: selectedLesson.introduction + ' ' + selectedLesson.outcomes,
                    wrongOptionsContrast:
                      'Đặt sự kiện vào đúng điều kiện địa lý, kinh tế và kỹ thuật của thời đại đó.',
                    causalChain: {
                      cause: selectedLesson.context,
                      decisionOrTurningPoint: selectedLesson.sections[0]?.keyTakeaway || selectedLesson.title,
                      longTermImpact: selectedLesson.significance,
                    },
                    historiographicalDebate: selectedLesson.historiographicalNote,
                    sources: selectedLesson.references.map((r) => `${r.title} (${r.authorOrOrg})`),
                    followUpSuggestions: [
                      `Vì sao ${selectedLesson.title} là bước ngoặt quan trọng?`,
                      `Bài học từ ${selectedLesson.civilization} ngày nay là gì?`,
                    ],
                  }}
                />
              </div>
            )}

            {/* Persistent Completion & Action Bar */}
            <div className="pt-5 border-t border-[#806744]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleBackToList}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#101827] hover:bg-[#1e2638] text-[#F0D08A] border border-[#806744]/55 text-xs sm:text-sm font-semibold cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Quay lại Thư viện
                </button>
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
                  {isCompleted ? 'Đã hoàn thành' : 'Hoàn thành (+120 XP)'}
                </button>
                <Link
                  to={`/arena?mode=arena&topic=${selectedLesson.categoryId}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#101827] hover:bg-[#1e2638] text-[#F4F0E7] border border-[#C6A15B]/55"
                >
                  <Swords className="w-4 h-4 text-[#C6A15B]" />
                  Chơi Quiz chủ đề này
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
    <div className="space-y-8 pb-12">
      {/* Compact Library Banner */}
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

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleBackPage}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#171C29]/90 border border-[#C6A15B]/45 hover:border-[#C6A15B] text-xs font-semibold text-[#F0D08A] hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Quay lại
            </button>

            <a
              href="#library-lessons-grid"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#171C29]/90 border border-[#806744]/55 hover:border-[#C6A15B] text-xs font-semibold text-[#F4F0E7] hover:text-[#F0D08A] transition-colors"
            >
              Lướt xuống bài học ({filteredLessons.length})
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
          <h1 className="font-museum text-2xl sm:text-4xl font-bold text-[#FFFFFF] text-crisp-shadow max-w-3xl">
            {selectedCategoryObj ? selectedCategoryObj.name : 'Thư viện Ảnh & Chuyên đề Lịch sử'}
          </h1>
          <p className="text-sm text-[#F4F0E7]/85 max-w-2xl text-crisp-shadow">
            {selectedCategoryObj
              ? selectedCategoryObj.shortDescription
              : 'Xem tranh tư liệu, ý chính ngắn gọn và mở rộng câu chuyện lịch sử theo từng thẻ.'}
          </p>

          <div className="pt-1 flex flex-col lg:flex-row gap-3 max-w-5xl">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#C6A15B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
                placeholder="Tìm nền văn minh, sự kiện, nhân vật..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#101827]/95 border border-[#C6A15B]/50 text-sm text-[#FFFFFF] placeholder:text-[#F4F0E7]/50 focus:outline-none focus:border-[#C6A15B]"
              />
            </div>

            <select
              aria-label="Chọn mức độ bài học"
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value as 'all' | ConcreteDifficulty)}
              className="px-3.5 py-2.5 rounded-xl bg-[#101827]/95 border border-[#806744]/55 text-xs sm:text-sm font-semibold text-[#FFFFFF] focus:outline-none focus:border-[#C6A15B] cursor-pointer shrink-0"
            >
              <option value="all">Mức độ: Tất cả</option>
              <option value="easy">Mức độ: Cơ bản</option>
              <option value="medium">Mức độ: Tiêu chuẩn</option>
              <option value="hard">Mức độ: Chuyên sâu</option>
            </select>

            {nextUnreadLesson && (
              <button
                type="button"
                onClick={() => handleOpenLesson(nextUnreadLesson.id)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5" />
                Mở bài mới
              </button>
            )}
          </div>
        </div>
      </section>

      <div id="library-lessons-grid" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Clean Dropdown Controls replacing multi-button clutter */}
        <div className="p-4 rounded-xl bg-[#171C29] border border-[#806744]/40 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 flex-1">
            <select
              aria-label="Lọc theo chủ đề lịch sử"
              value={activeCategory}
              onChange={(e) => {
                const val = e.target.value;
                const next = new URLSearchParams(searchParams);
                next.set('category', val);
                setSearchParams(next);
                const cat = val !== 'all' ? getCategoryById(val) : undefined;
                setActiveExperience(val, cat ? cat.coverImageId : null);
              }}
              className="px-3.5 py-2 rounded-lg bg-[#101827] border border-[#806744]/55 text-xs sm:text-sm font-semibold text-[#FFFFFF] focus:outline-none focus:border-[#C6A15B] cursor-pointer"
            >
              <option value="all">Chủ đề: Tất cả ({HISTORICAL_LESSONS.length} bài)</option>
              {HISTORICAL_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name} ({HISTORICAL_LESSONS.filter((l) => l.categoryId === cat.id).length} bài)
                </option>
              ))}
            </select>

            <select
              aria-label="Mở nhanh bài học trong mục này"
              defaultValue=""
              onChange={(e) => {
                const lessonId = e.target.value;
                if (lessonId) {
                  handleOpenLesson(lessonId);
                }
              }}
              className="px-3.5 py-2 rounded-lg bg-[#101827] border border-[#C6A15B]/50 text-xs sm:text-sm font-semibold text-[#F0D08A] focus:outline-none focus:border-[#C6A15B] cursor-pointer max-w-full"
            >
              <option value="">Chọn &amp; mở nhanh bài học ({filteredLessons.length})...</option>
              {filteredLessons.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.title} ({l.period})
                </option>
              ))}
            </select>
          </div>

          {activeCategory !== 'all' && (
            <button
              type="button"
              onClick={() => {
                const next = new URLSearchParams(searchParams);
                next.set('category', 'all');
                setSearchParams(next);
                setActiveExperience('all', null);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#101827] hover:bg-[#1e2638] border border-[#806744]/45 text-xs font-semibold text-[#F0D08A] cursor-pointer self-start md:self-auto"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Quay lại Tất cả chủ đề
            </button>
          )}
        </div>

        {/* Lessons Visual Grid */}
        {filteredLessons.length === 0 ? (
          <div className="p-10 rounded-xl border border-[#806744]/35 bg-[#171C29] text-center space-y-2">
            <Landmark className="w-8 h-8 text-[#C6A15B] mx-auto" />
            <p className="font-museum text-xl text-[#FFFFFF]">Không tìm thấy chuyên đề phù hợp</p>
            <p className="text-sm text-[#F4F0E7]/75">Thử đổi từ khóa hoặc chọn "Tất cả".</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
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
                          Xong
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <p className="text-xs text-[#C6A15B] font-medium">
                        {lesson.countryOrRegion} · {lesson.estimatedMinutes} phút · {lesson.sections.length + 1} ảnh
                      </p>
                      <h2 className="font-museum text-lg font-bold text-[#FFFFFF] mt-1 group-hover:text-[#F0D08A] transition-colors">
                        {lesson.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#F4F0E7]/80 mt-1.5 leading-snug line-clamp-2">
                        {lesson.introduction}
                      </p>
                    </div>

                    <div className="pt-2.5 border-t border-[#806744]/25 flex items-center justify-between">
                      <span className="text-xs text-[#F4F0E7]/60">
                        {lesson.milestones.length} mốc sự kiện
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenLesson(lesson.id);
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] text-xs font-bold cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        Khám phá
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
