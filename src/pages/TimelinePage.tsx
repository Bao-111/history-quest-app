import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, Clock, Play, Sparkles } from 'lucide-react';
import { TIMELINE_EVENTS } from '../data/gameModesData';
import { getImageAsset } from '../data/imageRegistry';
import { HistoricalMedia } from '../components/HistoricalMedia';
import { openQuickAiDrawer } from '../components/QuickAiBar';

type EraFilter = 'all' | 'ancient' | 'medieval' | 'early-modern' | 'modern';

export function TimelinePage() {
  const navigate = useNavigate();
  const [eraFilter, setEraFilter] = useState<EraFilter>('all');
  const [activeId, setActiveId] = useState<string>(TIMELINE_EVENTS[0].id);

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  const seaCaveBg = getImageAsset('BG-SEA-CAVE');

  const filteredEvents = useMemo(() => {
    return TIMELINE_EVENTS.filter((ev) => {
      if (eraFilter === 'all') return true;
      if (eraFilter === 'ancient') return ev.year <= 476;
      if (eraFilter === 'medieval') return ev.year > 476 && ev.year < 1450;
      if (eraFilter === 'early-modern') return ev.year >= 1450 && ev.year < 1800;
      return ev.year >= 1800;
    });
  }, [eraFilter]);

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

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="pb-1">
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#171C29]/90 border border-[#C6A15B]/45 hover:border-[#C6A15B] text-xs font-semibold text-[#F0D08A] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Quay lại
              </button>
            </div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#F0D08A] text-crisp-shadow">
              DÒNG THỜI GIAN TƯƠNG TÁC · TRẦM TÍCH NHÂN LOẠI
            </p>
            <h1 className="font-museum text-3xl sm:text-4xl font-bold text-[#FFFFFF] text-crisp-shadow">
              5.000 Năm Lịch Sử Việt Nam &amp; Thế Giới Qua Hình Ảnh
            </h1>
            <p className="text-sm sm:text-base text-[#F4F0E7]/90 leading-relaxed text-crisp-shadow">
              Lọc theo thời đại, bấm chọn từng mốc niên biểu để chiêm ngưỡng hiện vật, bản đồ và ý
              nghĩa lịch sử của mỗi bước ngoặt.
            </p>
          </div>

          <Link
            to="/arena?mode=timeline"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] font-bold text-sm whitespace-nowrap shrink-0"
          >
            <Play className="w-4 h-4" />
            Thử thách sắp xếp Dòng thời gian
          </Link>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Era Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'all', label: `Toàn bộ (${TIMELINE_EVENTS.length})` },
              { id: 'ancient', label: 'Thời Cổ đại (đến 476 SCN)' },
              { id: 'medieval', label: 'Trung đại (476 – 1450)' },
              { id: 'early-modern', label: 'Phục Hưng – Cận đại (1450 – 1800)' },
              { id: 'modern', label: 'Hiện đại (từ 1800)' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setEraFilter(tab.id)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                eraFilter === tab.id
                  ? 'bg-[#C6A15B] text-[#101827]'
                  : 'bg-[#171C29] text-[#F4F0E7]/85 border border-[#806744]/40 hover:border-[#C6A15B]'
              }`}
            >
              {tab.label}
            </button>
          ))}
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
          <div className="lg:col-span-7 rounded-2xl border border-[#C6A15B]/45 bg-[#171C29] p-6 space-y-5 lg:sticky lg:top-24">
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
