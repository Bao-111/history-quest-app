import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowUp, Award, BookOpen, CheckCircle2, Lock, Swords, Trophy } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { BADGE_DEFINITIONS } from '../data/categories';
import { getImageAsset } from '../data/imageRegistry';
import { HISTORICAL_LESSONS } from '../data/lessons';

const MODE_LABELS: Record<string, string> = {
  arena: 'Historical Arena',
  timeline: 'Timeline Challenge',
  detective: 'History Detective',
  blitz60: '60 Seconds Challenge',
  artifact: 'Artifact Mystery',
};

export function AchievementsPage() {
  const navigate = useNavigate();
  const { profile, sessions } = useAuth();
  const hallBg = getImageAsset('BG-DAWN-SKY');
  const [modeFilter, setModeFilter] = useState<string>('all');

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  const filteredSessions = useMemo(
    () => (modeFilter === 'all' ? sessions : sessions.filter((s) => s.mode === modeFilter)),
    [modeFilter, sessions]
  );

  const xp = profile?.xp ?? 0;
  const level = profile?.level ?? 1;
  const xpIntoLevel = xp % 300;
  const xpPercent = Math.min(100, Math.round((xpIntoLevel / 300) * 100));
  const accuracy =
    profile && profile.totalQuestionsAnswered > 0
      ? Math.round((profile.totalCorrectAnswers / profile.totalQuestionsAnswered) * 100)
      : 0;

  return (
    <div className="space-y-12 pb-14">
      {/* Hall of Achievements Hero */}
      <section id="ach-summary" className="relative overflow-hidden border-b border-[#806744]/35">
        {hallBg.url && (
          <img
            src={hallBg.url}
            alt={hallBg.alt}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0b111d]/95 via-[#101827]/85 to-[#101827]/72"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#171C29]/90 border border-[#C6A15B]/45 hover:border-[#C6A15B] text-xs font-semibold text-[#F0D08A] hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Quay lại
            </button>
            <select
              aria-label="Lướt xuống mục thành tích"
              defaultValue=""
              onChange={(e) => {
                const targetId = e.target.value;
                if (!targetId) return;
                document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                e.target.value = '';
              }}
              className="px-3 py-1.5 rounded-lg bg-[#171C29]/95 border border-[#C6A15B]/50 text-xs font-semibold text-[#F0D08A] focus:outline-none focus:border-[#C6A15B] cursor-pointer"
            >
              <option value="">Lướt xuống mục...</option>
              <option value="ach-badges">Bộ sưu tập Huy hiệu ({BADGE_DEFINITIONS.length})</option>
              <option value="ach-history">Lịch sử Phiên thử thách ({sessions.length})</option>
            </select>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#F0D08A] text-crisp-shadow">
                ĐẠI SẢNH VINH DANH &amp; THỐNG KÊ CÁ NHÂN
              </p>
              <h1 className="font-museum text-3xl sm:text-4xl font-bold text-[#FFFFFF] mt-1 text-crisp-shadow">
                Thành tích của {profile?.displayName || 'Nhà Thám Hiểm'}
              </h1>
            </div>
            <div className="text-left md:text-right">
              <p className="font-mono text-sm font-bold text-[#F0D08A] tabular-nums">
                CẤP ĐỘ {level} · {xp} XP
              </p>
              <p className="text-xs text-[#F4F0E7]/80 mt-0.5 tabular-nums">
                Còn {300 - xpIntoLevel} XP để lên Cấp {level + 1}
              </p>
            </div>
          </div>

          <div className="w-full h-2.5 rounded-full bg-[#171C29] border border-[#806744]/40 overflow-hidden">
            <div className="h-full bg-[#C6A15B] transition-all duration-300" style={{ width: `${xpPercent}%` }} />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-[#101827]/90 border border-[#806744]/40">
              <p className="text-xs text-[#C6A15B]">Tổng số phiên chơi</p>
              <p className="font-mono text-2xl font-bold text-[#FFFFFF] tabular-nums mt-1">
                {profile?.totalGamesPlayed ?? 0}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#101827]/90 border border-[#806744]/40">
              <p className="text-xs text-[#C6A15B]">Độ chính xác tích lũy</p>
              <p className="font-mono text-2xl font-bold text-[#FFFFFF] tabular-nums mt-1">{accuracy}%</p>
            </div>
            <div className="p-4 rounded-xl bg-[#101827]/90 border border-[#806744]/40">
              <p className="text-xs text-[#C6A15B]">Chuỗi đúng dài nhất</p>
              <p className="font-mono text-2xl font-bold text-[#FFFFFF] tabular-nums mt-1">
                {profile?.bestStreak ?? 0}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#101827]/90 border border-[#806744]/40">
              <p className="text-xs text-[#C6A15B]">Tiến trình Thư viện</p>
              <p className="font-mono text-2xl font-bold text-[#FFFFFF] tabular-nums mt-1">
                {profile?.completedLessonIds.length ?? 0} / {HISTORICAL_LESSONS.length}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Badges Collection */}
      <section id="ach-badges" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="flex items-center justify-between border-b border-[#806744]/30 pb-4">
          <div>
            <h2 className="font-museum text-2xl font-bold text-[#FFFFFF]">Bộ sưu tập Huy hiệu Bảo tàng</h2>
            <p className="text-xs text-[#F4F0E7]/75 mt-1">
              Đã mở khóa {profile?.unlockedBadges.length ?? 0} / {BADGE_DEFINITIONS.length} huy hiệu
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {BADGE_DEFINITIONS.map((badge) => {
            const unlocked = profile?.unlockedBadges.includes(badge.id) ?? false;
            return (
              <div
                key={badge.id}
                className={`p-5 rounded-xl border transition-all flex items-start gap-4 ${
                  unlocked
                    ? 'bg-[#171C29] border-[#C6A15B]/65'
                    : 'bg-[#171C29]/50 border-[#806744]/25 opacity-75'
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${
                    unlocked
                      ? 'bg-[#C6A15B]/15 border-[#C6A15B] text-[#F0D08A]'
                      : 'bg-[#101827] border-[#806744]/40 text-[#F4F0E7]/40'
                  }`}
                >
                  {unlocked ? <Award className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-museum text-lg font-bold text-[#FFFFFF]">{badge.name}</h3>
                    {unlocked && <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />}
                  </div>
                  <p className="text-xs text-[#F4F0E7]/85 mt-1 leading-relaxed">{badge.description}</p>
                  <p className="text-[11px] font-mono text-[#C6A15B] mt-2">
                    Điều kiện: {badge.requirementText}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Play History Table from Firestore */}
      <section id="ach-history" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#806744]/30 pb-4">
          <h2 className="font-museum text-2xl font-bold text-[#FFFFFF]">Lịch sử Các Phiên Thử Thách</h2>
          <div className="flex flex-wrap items-center gap-2.5">
            <select
              aria-label="Lọc lịch sử theo chế độ chơi"
              value={modeFilter}
              onChange={(e) => setModeFilter(e.target.value)}
              className="px-3 py-1.5 rounded-lg bg-[#171C29] border border-[#C6A15B]/50 text-xs font-semibold text-[#F0D08A] focus:outline-none focus:border-[#C6A15B] cursor-pointer"
            >
              <option value="all">Chế độ: Tất cả ({sessions.length})</option>
              <option value="arena">Historical Arena</option>
              <option value="timeline">Timeline Challenge</option>
              <option value="detective">History Detective</option>
              <option value="blitz60">60 Seconds Challenge</option>
              <option value="artifact">Artifact Mystery</option>
            </select>
            <Link
              to="/library"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C6A15B] hover:text-[#f0d08a]"
            >
              <BookOpen className="w-3.5 h-3.5" /> Đọc thêm bài học
            </Link>
            <Link
              to="/arena"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] text-xs font-bold"
            >
              <Swords className="w-3.5 h-3.5" /> Chơi phiên mới
            </Link>
          </div>
        </div>

        {filteredSessions.length === 0 ? (
          <div className="p-10 rounded-xl border border-[#806744]/35 bg-[#171C29] text-center space-y-3">
            <Trophy className="w-8 h-8 text-[#C6A15B] mx-auto" />
            <p className="font-museum text-xl text-[#FFFFFF]">
              {sessions.length === 0
                ? 'Chưa có lịch sử phiên thử thách nào'
                : 'Không có phiên chơi nào trong chế độ này'}
            </p>
            <p className="text-sm text-[#F4F0E7]/75">
              {sessions.length === 0
                ? 'Hãy tham gia một trong 5 chế độ chơi tại Đấu trường để bắt đầu tích lũy XP và mở khóa huy hiệu.'
                : 'Hãy chọn "Tất cả" trong thanh lọc phía trên hoặc chơi thêm phiên mới.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-[#806744]/35 bg-[#171C29]">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#806744]/35 bg-[#101827] text-xs uppercase tracking-wider text-[#C6A15B]">
                  <th className="py-3.5 px-4">Chế độ</th>
                  <th className="py-3.5 px-4">Độ khó</th>
                  <th className="py-3.5 px-4">Kết quả</th>
                  <th className="py-3.5 px-4">Điểm</th>
                  <th className="py-3.5 px-4">XP nhận</th>
                  <th className="py-3.5 px-4">Thời gian</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#806744]/20">
                {filteredSessions.map((s) => (
                  <tr key={s.id} className="hover:bg-[#1e2436]/50 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-[#FFFFFF]">
                      {MODE_LABELS[s.mode] || s.mode}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#F4F0E7]/85">
                      {s.difficulty === 'hard' ? 'Học giả' : s.difficulty === 'easy' ? 'Khám phá' : 'Tiêu chuẩn'}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs tabular-nums text-[#F4F0E7]">
                      {s.correctCount}/{s.totalQuestions}
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold tabular-nums text-[#F0D08A]">
                      {s.score}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs tabular-nums text-emerald-300">
                      +{s.xpEarned} XP
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs tabular-nums text-[#F4F0E7]/70">
                      {new Date(s.createdAtMs).toLocaleDateString('vi-VN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#806744]/30">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#171C29] border border-[#C6A15B]/45 hover:border-[#C6A15B] text-xs font-semibold text-[#F0D08A] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Quay lại
          </button>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#171C29] border border-[#806744]/45 hover:border-[#C6A15B] text-xs font-semibold text-[#F4F0E7]/85 cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5 text-[#C6A15B]" />
            Lên đầu trang
          </button>
        </div>
      </section>
    </div>
  );
}
