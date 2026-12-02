import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, ChevronRight, Loader2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { HISTORICAL_CATEGORIES } from '../data/categories';
import { getImageAsset } from '../data/imageRegistry';
import type { AgeGroup, ChallengeDifficulty, KnowledgeLevel } from '../types/history';

const AGE_OPTIONS: { value: AgeGroup; label: string }[] = [
  { value: 'under-15', label: 'Dưới 15 tuổi (Thiếu niên)' },
  { value: '15-22', label: '15 – 22 tuổi (Học sinh – Sinh viên)' },
  { value: '23-40', label: '23 – 40 tuổi (Người đi làm)' },
  { value: '40+', label: 'Trên 40 tuổi (Yêu lịch sử chuyên sâu)' },
];

const LEVEL_OPTIONS: { value: KnowledgeLevel; label: string; desc: string }[] = [
  { value: 'beginner', label: 'Khởi đầu', desc: 'Yêu thích khám phá qua hình ảnh và câu chuyện dễ hiểu.' },
  { value: 'intermediate', label: 'Nền tảng vững', desc: 'Nắm các mốc chính, muốn hiểu sâu nguyên nhân – hệ quả.' },
  { value: 'advanced', label: 'Chuyên sâu', desc: 'Thích thử thách bản đồ, tư liệu và lịch sử so sánh.' },
  { value: 'scholar', label: 'Nghiên cứu', desc: 'Quan tâm nguồn sơ cấp và các tranh luận sử học.' },
];

const DIFFICULTY_OPTIONS: { value: ChallengeDifficulty; label: string; desc: string }[] = [
  { value: 'adaptive', label: 'Tự động thích ứng (Khuyên dùng)', desc: 'Hệ thống tự điều chỉnh độ khó theo kết quả thực tế.' },
  { value: 'easy', label: 'Khám phá nhẹ nhàng', desc: 'Tập trung nhận diện sự kiện, công trình và hiện vật tiêu biểu.' },
  { value: 'medium', label: 'Thử thách tiêu chuẩn', desc: 'Cân bằng giữa tư liệu, bản đồ và phân tích bối cảnh.' },
  { value: 'hard', label: 'Đấu trường Học giả', desc: 'Câu hỏi chiều sâu về chiến lược, kỹ thuật và đối chiếu lịch sử.' },
];

export function OnboardingPage() {
  const { profile, updatePreferences, logout, activeTopic, setActiveExperience } = useAuth();
  const navigate = useNavigate();

  const [ageGroup, setAgeGroup] = useState<AgeGroup>(profile?.ageGroup ?? '15-22');
  const [knowledgeLevel, setKnowledgeLevel] = useState<KnowledgeLevel>(
    profile?.knowledgeLevel ?? 'intermediate'
  );
  const [interests, setInterests] = useState<string[]>(() => {
    const base = profile?.interests?.length ? profile.interests : ['vietnam', 'egypt', 'inventions'];
    if (activeTopic && activeTopic !== 'all') {
      return [activeTopic, ...base.filter((i) => i !== activeTopic)].slice(0, 8);
    }
    return base;
  });
  const [challengeDifficulty, setChallengeDifficulty] = useState<ChallengeDifficulty>(
    profile?.challengeDifficulty ?? 'adaptive'
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const backdrop = getImageAsset('BG-LOGIN-BEARS');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleInterest = (id: string) => {
    setInterests((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id].slice(0, 8)
    );
  };

  const handleFinish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (interests.length === 0) {
      setError('Vui lòng chọn ít nhất 1 chủ đề lịch sử bạn yêu thích.');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await updatePreferences({
        ageGroup,
        knowledgeLevel,
        interests,
        challengeDifficulty,
        onboardingCompleted: true,
      });
      const chosenPrimary =
        activeTopic && activeTopic !== 'all' && interests.includes(activeTopic)
          ? activeTopic
          : interests[0] || 'all';
      setActiveExperience(chosenPrimary);
      window.scrollTo(0, 0);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể lưu thiết lập hồ sơ.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden flex items-start sm:items-center justify-center py-6 sm:py-10 px-4 sm:px-8 bg-[#101827]">
      {backdrop.url && (
        <img
          src={backdrop.url}
          alt={backdrop.alt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full backdrop-crop-taskbar pointer-events-none select-none"
        />
      )}
      <div className="absolute inset-0 bg-[#101827]/88 backdrop-blur-sm" aria-hidden="true" />

      <form
        onSubmit={handleFinish}
        className="relative z-10 max-w-3xl w-full rounded-2xl bg-[#101827]/95 border border-[#C6A15B]/50 p-6 sm:p-8 shadow-2xl space-y-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#806744]/30">
          <button
            type="button"
            onClick={async () => {
              await logout();
              window.scrollTo(0, 0);
              navigate('/login', { replace: true });
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#171C29] hover:bg-[#1e2638] border border-[#C6A15B]/45 text-xs font-semibold text-[#F0D08A] hover:text-[#FFFFFF] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Quay lại Đăng nhập
          </button>

          <select
            aria-label="Lướt tới mục thiết lập"
            defaultValue=""
            onChange={(e) => {
              const target = e.target.value;
              if (!target) return;
              document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              e.target.value = '';
            }}
            className="px-3 py-1.5 rounded-lg bg-[#171C29] border border-[#806744]/55 text-xs text-[#FFFFFF] focus:outline-none focus:border-[#C6A15B] cursor-pointer"
          >
            <option value="">Lướt xuống mục...</option>
            <option value="onb-age">1. Nhóm tuổi</option>
            <option value="onb-level">2. Trình độ kiến thức</option>
            <option value="onb-interests">3. Sở thích lịch sử</option>
            <option value="onb-difficulty">4. Mức độ thử thách</option>
            <option value="onb-submit">Hoàn tất &amp; Vào bảo tàng</option>
          </select>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C6A15B]">
            CÁ NHÂN HÓA HÀNH TRÌNH KHÁM PHÁ
          </p>
          <h1 className="font-museum text-2xl sm:text-3xl font-bold text-[#FFFFFF] mt-1">
            Xin chào, {profile?.displayName || 'Nhà Thám Hiểm'}
          </h1>
          <p className="text-sm text-[#F4F0E7]/85 mt-1.5">
            Thiết lập nhanh sở thích và trình độ để HISTORY QUEST đề xuất bài học, hiện vật và thử thách phù hợp nhất.
          </p>
        </div>

        {/* 1. Age Group */}
        <fieldset id="onb-age">
          <legend className="text-sm font-bold text-[#F0D08A] mb-3">1. Nhóm tuổi của bạn</legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {AGE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setAgeGroup(opt.value)}
                className={`px-4 py-3 rounded-lg text-left text-sm font-medium border transition-colors cursor-pointer ${
                  ageGroup === opt.value
                    ? 'bg-[#C6A15B] text-[#101827] border-[#C6A15B] font-bold'
                    : 'bg-[#171C29] text-[#F4F0E7] border-[#806744]/45 hover:border-[#C6A15B]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </fieldset>

        {/* 2. Knowledge Level */}
        <fieldset id="onb-level">
          <legend className="text-sm font-bold text-[#F0D08A] mb-3">2. Trình độ kiến thức lịch sử hiện tại</legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {LEVEL_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setKnowledgeLevel(opt.value)}
                className={`p-3.5 rounded-lg text-left border transition-colors cursor-pointer ${
                  knowledgeLevel === opt.value
                    ? 'bg-[#1e2638] border-[#C6A15B] text-[#FFFFFF]'
                    : 'bg-[#171C29] border-[#806744]/40 text-[#F4F0E7]/85 hover:border-[#C6A15B]/70'
                }`}
              >
                <p className="text-sm font-bold text-[#F0D08A]">{opt.label}</p>
                <p className="text-xs text-[#F4F0E7]/80 mt-1">{opt.desc}</p>
              </button>
            ))}
          </div>
        </fieldset>

        {/* 3. Historical Interests */}
        <fieldset id="onb-interests">
          <legend className="text-sm font-bold text-[#F0D08A] mb-2">
            3. Sở thích lịch sử (chọn 1 – 8 chủ đề)
          </legend>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {HISTORICAL_CATEGORIES.map((cat) => {
              const selected = interests.includes(cat.id);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => toggleInterest(cat.id)}
                  className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#C6A15B] text-[#101827] border-[#C6A15B]'
                      : 'bg-[#171C29] text-[#F4F0E7] border-[#806744]/40 hover:border-[#C6A15B]'
                  }`}
                >
                  <span className="truncate">{cat.name}</span>
                  {selected && <Check className="w-3.5 h-3.5 shrink-0" />}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* 4. Challenge Difficulty */}
        <fieldset id="onb-difficulty">
          <legend className="text-sm font-bold text-[#F0D08A] mb-3">4. Mức độ thử thách ưu tiên</legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {DIFFICULTY_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setChallengeDifficulty(opt.value)}
                className={`p-3.5 rounded-lg text-left border transition-colors cursor-pointer ${
                  challengeDifficulty === opt.value
                    ? 'bg-[#1e2638] border-[#C6A15B] text-[#FFFFFF]'
                    : 'bg-[#171C29] border-[#806744]/40 text-[#F4F0E7]/85 hover:border-[#C6A15B]/70'
                }`}
              >
                <p className="text-sm font-bold text-[#F0D08A]">{opt.label}</p>
                <p className="text-xs text-[#F4F0E7]/80 mt-1">{opt.desc}</p>
              </button>
            ))}
          </div>
        </fieldset>

        {error && (
          <div className="p-3 rounded-lg bg-red-950/70 border border-red-500/50 text-xs text-red-100">
            {error}
          </div>
        )}

        <div id="onb-submit" className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#806744]/30">
          <button
            type="button"
            onClick={async () => {
              await logout();
              window.scrollTo(0, 0);
              navigate('/login', { replace: true });
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#171C29] hover:bg-[#1e2638] text-[#F0D08A] border border-[#806744]/50 text-xs sm:text-sm font-semibold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại
          </button>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] font-bold text-sm transition-colors cursor-pointer disabled:opacity-60"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
            Hoàn tất &amp; Bước vào Bảo tàng
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
