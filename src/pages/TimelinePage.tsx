import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, Clock, Play, Sparkles } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { HISTORICAL_CATEGORIES, getCategoryById } from '../data/categories';
import { TIMELINE_EVENTS } from '../data/gameModesData';
import { getImageAsset } from '../data/imageRegistry';
import { HistoricalMedia } from '../components/HistoricalMedia';
import { openQuickAiDrawer } from '../components/QuickAiBar';

type EraFilter = 'all' | 'ancient' | 'medieval' | 'early-modern' | 'modern';

export function TimelinePage() {
  const navigate = useNavigate();
  const { activeTopic, setActiveExperience } = useAuth();
  const [eraFilter, setEraFilter] = useState<EraFilter>('all');
  const [activeId, setActiveId] = useState<string>(() => {
    if (activeTopic && activeTopic !== 'all') {
      return TIMELINE_EVENTS.find((ev) => ev.categoryId === activeTopic)?.id ?? TIMELINE_EVENTS[0].id;
    }
    return TIMELINE_EVENTS[0].id;
  });

  useEffect(() => {
    if (activeTopic && activeTopic !== 'all') {
      const match = TIMELINE_EVENTS.find((ev) => ev.categoryId === activeTopic);
      if (match) setActiveId(match.id);
    }
  }, [activeTopic]);

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  const selectedCat = activeTopic !== 'all' ? getCategoryById(activeTopic) : undefined;
  const seaCaveBg = selectedCat
    ? getImageAsset(selectedCat.coverImageId).url
      ? getImageAsset(selectedCat.coverImageId)
      : getImageAsset(selectedCat.backdropImageId)
    : getImageAsset('BG-SEA-CAVE');

  const filteredEvents = useMemo(() => {
    const base = TIMELINE_EVENTS.filter((ev) => {
      if (eraFilter === 'all') return true;
      if (eraFilter === 'ancient') return ev.year <= 476;
      if (eraFilter === 'medieval') return ev.year > 476 && ev.year < 1450;
      if (eraFilter === 'early-modern') return ev.year >= 1450 && ev.year < 1800;
      return ev.year >= 1800;
    });
    if (!selectedCat) return base;
    return [
      ...base.filter((e) => e.categoryId === selectedCat.id),
      ...base.filter((e) => e.categoryId !== selectedCat.id),
    ];
  }, [eraFilter, selectedCat]);

  const activeEvent =
    filteredEvents.find((e) => e.id === activeId) ?? filteredEvents[0] ?? TIMELINE_EVENTS[0];

  return (
    <div className="space-y-10 pb-14">
      {/* Underwater Sea Cave Backdrop Banner (Sea image used strictly as backdrop) */}
      <section className="relative overflow-hidden border-b border-[#806744]/35">
        {seaCaveBg.url && (
          <img
            src={seaCaveBg.url}
            alt={seaCaveBg.alt}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full backdrop-crop-taskbar pointer-events-none select-none"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0b111d]/95 via-[#101827]/84 to-[#101827]/72"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 pb-1">
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#171C29]/90 border border-[#C6A15B]/45 hover:border-[#C6A15B] text-xs font-semibold text-[#F0D08A] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Quay lại
              </button>
              <a
                href="#timeline-stage"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#171C29]/90 border border-[#806744]/55 hover:border-[#C6A15B] text-xs font-semibold text-[#F4F0E7] hover:text-[#F0D08A] transition-colors"
              >
                Lướt xuống các mốc ({filteredEvents.length})
              </a>
            </div>
            <h1 className="font-museum text-2xl sm:text-4xl font-bold text-[#FFFFFF] text-crisp-shadow">
              Dòng Thời Gian 5.000 Năm Qua Hình Ảnh
            </h1>
            <p className="text-sm text-[#F4F0E7]/85 text-crisp-shadow">
              Chọn mốc thời gian bên dưới để xem tranh tư liệu và ý nghĩa từng bước ngoặt.
            </p>
          </div>

          <Link
            to="/arena?mode=timeline"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] font-bold text-sm whitespace-nowrap shrink-0"
          >
            <Play className="w-4 h-4" />
            Chơi Xếp Dòng Thời Gian
          </Link>
        </div>
      </section>

      <div id="timeline-stage" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Clean Dropdown Controls for Topic, Era, and Direct Milestone Jump */}
        <div className="p-4 rounded-xl bg-[#171C29] border border-[#806744]/40 flex flex-wrap items-center gap-3">
          <select
            aria-label="Chọn chủ đề dòng thời gian"
            value={activeTopic}
            onChange={(e) => {
              const id = e.target.value;
              const cat = id !== 'all' ? getCategoryById(id) : undefined;
              setActiveExperience(id, cat ? cat.coverImageId : null);
            }}
            className="px-3.5 py-2 rounded-lg bg-[#101827] border border-[#806744]/55 text-xs sm:text-sm font-semibold text-[#FFFFFF] focus:outline-none focus:border-[#C6A15B] cursor-pointer"
          >
            <option value="all">Chủ đề: Tất cả ({TIMELINE_EVENTS.length} mốc)</option>
            {HISTORICAL_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                Ưu tiên: {c.name}
              </option>
            ))}
          </select>

          <select
            aria-label="Lọc theo thời kỳ"
            value={eraFilter}
            onChange={(e) => setEraFilter(e.target.value as EraFilter)}
            className="px-3.5 py-2 rounded-lg bg-[#101827] border border-[#806744]/55 text-xs sm:text-sm font-semibold text-[#FFFFFF] focus:outline-none focus:border-[#C6A15B] cursor-pointer"
          >
            <option value="all">Thời kỳ: Toàn bộ ({TIMELINE_EVENTS.length})</option>
            <option value="ancient">Thời Cổ đại (đến 476 SCN)</option>
            <option value="medieval">Trung đại (476 – 1450)</option>
            <option value="early-modern">Phục Hưng – Cận đại (1450 – 1800)</option>
            <option value="modern">Hiện đại (từ 1800)</option>
          </select>

          <select
            aria-label="Đi tới mốc sự kiện"
            value={activeEvent.id}
            onChange={(e) => {
              setActiveId(e.target.value);
              document.getElementById('timeline-spotlight')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="flex-1 min-w-[220px] px-3.5 py-2 rounded-lg bg-[#101827] border border-[#C6A15B]/50 text-xs sm:text-sm font-semibold text-[#F0D08A] focus:outline-none focus:border-[#C6A15B] cursor-pointer"
          >
            {filteredEvents.map((ev) => (
              <option key={ev.id} value={ev.id}>
                {ev.yearDisplay} — {ev.title}
              </option>
            ))}
          </select>
        </div>

        {/* 2-Column Interactive Timeline Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Vertical Chronological Spine */}
          <div className="lg:col-span-5 space-y-2.5 max-h-[680px] overflow-y-auto pr-1">
            {filteredEvents.map((ev) => {
              const isSelected = activeEvent.id === ev.id;
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => setActiveId(ev.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#1e2638] border-[#C6A15B] shadow-lg'
                      : 'bg-[#171C29] border-[#806744]/35 hover:border-[#C6A15B]/65'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-bold text-[#F0D08A] tabular-nums">
                      {ev.yearDisplay}
                    </span>
                    <span className="text-[#F4F0E7]/65 truncate">{ev.region}</span>
                  </div>
                  <p className="font-museum text-base font-bold text-[#FFFFFF] mt-1 leading-snug">
                    {ev.title}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Active Milestone Spotlight */}
          <div id="timeline-spotlight" className="lg:col-span-7 rounded-2xl border border-[#C6A15B]/45 bg-[#171C29] p-6 space-y-5 lg:sticky lg:top-24">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#F0D08A]">
              <span className="inline-flex items-center gap-1.5 font-mono font-bold">
                <Clock className="w-3.5 h-3.5" />
                {activeEvent.yearDisplay} · {activeEvent.era}
              </span>
              <span className="text-[#F4F0E7]/75">{activeEvent.region}</span>
            </div>

            <h2 className="font-museum text-2xl sm:text-3xl font-bold text-[#FFFFFF] leading-snug">
              {activeEvent.title}
            </h2>

            <HistoricalMedia imageId={activeEvent.imageId} aspectClass="aspect-[16/10]" priority showCaption />

            <div className="space-y-3 text-sm text-[#F4F0E7]/90 leading-relaxed">
              <p>{activeEvent.summary}</p>
              <div className="p-4 rounded-xl bg-[#101827] border border-[#806744]/35">
                <p className="text-xs font-bold uppercase tracking-wider text-[#C6A15B]">
                  Ý nghĩa lịch sử
                </p>
                <p className="mt-1 text-sm text-[#F4F0E7]">{activeEvent.significance}</p>
              </div>
              <p className="text-xs text-[#F4F0E7]/65">
                <span className="text-[#C6A15B] font-semibold">Nguồn tham khảo:</span> {activeEvent.source}
              </p>
            </div>

            <div className="pt-3 border-t border-[#806744]/30 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#101827] hover:bg-[#1e2638] border border-[#806744]/50 text-xs font-semibold text-[#F0D08A] cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Quay lại
                </button>
                <Link
                  to={`/library?category=${activeEvent.categoryId}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#C6A15B] hover:text-[#f0d08a]"
                >
                  <BookOpen className="w-4 h-4" />
                  Đọc chuyên đề liên quan
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    openQuickAiDrawer({
                      tab: 'assist',
                      query: `${activeEvent.title} (${activeEvent.yearDisplay})`,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#101827] hover:bg-[#1e2638] border border-[#C6A15B]/45 text-xs font-semibold text-[#F0D08A] cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#C6A15B]" />
                  Hỏi nhanh AI về mốc này
                </button>
              </div>
              <Link
                to={`/arena?mode=arena&topic=${activeEvent.categoryId}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F4F0E7]/85 hover:text-[#FFFFFF]"
              >
                Luyện câu hỏi chủ đề này <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
