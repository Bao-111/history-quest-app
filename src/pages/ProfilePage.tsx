import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowUp, Bookmark, Check, Loader2, Save, Trash2, User as UserIcon } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { AVATAR_PRESETS, HISTORICAL_CATEGORIES } from '../data/categories';
import { getImageAsset } from '../data/imageRegistry';
import type { AgeGroup, ChallengeDifficulty, KnowledgeLevel } from '../types/history';

export function ProfilePage() {
  const navigate = useNavigate();
  const { profile, notes, updatePreferences, deleteStudyNote } = useAuth();
  const [noteFilter, setNoteFilter] = useState<'all' | 'lesson' | 'question' | 'artifact'>('all');

  const filteredNotes = useMemo(
    () => (noteFilter === 'all' ? notes : notes.filter((n) => n.targetType === noteFilter)),
    [noteFilter, notes]
  );

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  const [displayName, setDisplayName] = useState(profile?.displayName ?? '');
  const [avatarPreset, setAvatarPreset] = useState(profile?.avatarPreset ?? 'dongson');
  const [ageGroup, setAgeGroup] = useState<AgeGroup>(profile?.ageGroup ?? '15-22');
  const [knowledgeLevel, setKnowledgeLevel] = useState<KnowledgeLevel>(
    profile?.knowledgeLevel ?? 'intermediate'
  );
  const [challengeDifficulty, setChallengeDifficulty] = useState<ChallengeDifficulty>(
    profile?.challengeDifficulty ?? 'adaptive'
  );
  const [interests, setInterests] = useState<string[]>(profile?.interests ?? ['vietnam']);

  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const selectedAvatar = AVATAR_PRESETS.find((a) => a.id === avatarPreset) ?? AVATAR_PRESETS[0];
  const avatarAsset = getImageAsset(selectedAvatar.imageId);

  const toggleInterest = (id: string) => {
    setInterests((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id].slice(0, 10)
    );
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);
    try {
      await updatePreferences({
        displayName: displayName.trim() || profile?.displayName || 'Nhà Thám Hiểm',
        avatarPreset,
        ageGroup,
        knowledgeLevel,
        challengeDifficulty,
        interests: interests.length ? interests : ['vietnam'],
        onboardingCompleted: true,
      });
      setStatusMsg('Đã lưu cập nhật hồ sơ cá nhân lên Cloud Firestore.');
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'Không thể lưu hồ sơ lúc này.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#171C29] border border-[#C6A15B]/45 hover:border-[#C6A15B] text-xs font-semibold text-[#F0D08A] hover:text-[#FFFFFF] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Quay lại
        </button>
        <select
          aria-label="Lướt xuống mục hồ sơ"
          defaultValue=""
          onChange={(e) => {
            const targetId = e.target.value;
            if (!targetId) return;
            document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            e.target.value = '';
          }}
          className="px-3 py-1.5 rounded-lg bg-[#171C29] border border-[#C6A15B]/50 text-xs font-semibold text-[#F0D08A] focus:outline-none focus:border-[#C6A15B] cursor-pointer"
        >
          <option value="">Lướt xuống mục...</option>
          <option value="prof-form">Thông tin &amp; Avatar</option>
          <option value="prof-interests">Chủ đề lịch sử yêu thích</option>
          <option value="prof-notes">Sổ tay Lịch sử cá nhân ({notes.length})</option>
        </select>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center gap-5 border-b border-[#806744]/35 pb-6">
        <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-[#C6A15B] bg-[#171C29] shrink-0">
          {avatarAsset.url ? (
            <img
              src={avatarAsset.url}
              alt={selectedAvatar.label}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <UserIcon className="w-8 h-8 text-[#C6A15B]" />
            </div>
          )}
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C6A15B]">
            HỘ CHIẾU NHÀ THÁM HIỂM LỊCH SỬ
          </p>
          <h1 className="font-museum text-3xl font-bold text-[#FFFFFF] mt-0.5">
            {profile?.displayName || 'Nhà Thám Hiểm'}
          </h1>
          <p className="text-xs text-[#F4F0E7]/75 mt-1">
            {profile?.email} · Cấp {profile?.level ?? 1} · {profile?.xp ?? 0} XP · Đề xuất độ khó:{' '}
            <span className="text-[#F0D08A] font-semibold">
              {profile?.recommendedDifficulty === 'hard'
                ? 'Học giả'
                : profile?.recommendedDifficulty === 'easy'
                  ? 'Khám phá'
                  : 'Tiêu chuẩn'}
            </span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Profile & Personalization Form */}
        <form
          id="prof-form"
          onSubmit={handleSaveProfile}
          className="lg:col-span-7 rounded-2xl border border-[#806744]/40 bg-[#171C29] p-6 space-y-6"
        >
          <h2 className="font-museum text-xl font-bold text-[#FFFFFF]">
            Cá nhân hóa Hồ sơ &amp; Độ khó
          </h2>

          {/* Avatar Selection */}
          <div>
            <label className="block text-xs font-bold text-[#F0D08A] mb-2.5">
              Biểu tượng ảnh đại diện bảo tàng
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
              {AVATAR_PRESETS.map((preset) => {
                const img = getImageAsset(preset.imageId);
                const active = avatarPreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setAvatarPreset(preset.id)}
                    className={`rounded-xl overflow-hidden border-2 transition-all cursor-pointer text-left ${
                      active ? 'border-[#C6A15B]' : 'border-[#806744]/35 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="aspect-square bg-[#101827]">
                      {img.url && (
                        <img
                          src={img.url}
                          alt={preset.label}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <p className="px-1.5 py-1 text-[10px] font-semibold text-center text-[#F4F0E7] truncate bg-[#101827]">
                      {preset.label}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="prof-name" className="block text-xs font-bold text-[#F0D08A] mb-1.5">
                Tên hiển thị
              </label>
              <input
                id="prof-name"
                type="text"
                maxLength={80}
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#101827] border border-[#806744]/55 text-sm text-[#FFFFFF] focus:outline-none focus:border-[#C6A15B]"
              />
            </div>

            <div>
              <label htmlFor="prof-age" className="block text-xs font-bold text-[#F0D08A] mb-1.5">
                Nhóm tuổi
              </label>
              <select
                id="prof-age"
                value={ageGroup}
                onChange={(e) => setAgeGroup(e.target.value as AgeGroup)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#101827] border border-[#806744]/55 text-sm text-[#FFFFFF] focus:outline-none focus:border-[#C6A15B]"
              >
                <option value="under-15">Dưới 15 tuổi</option>
                <option value="15-22">15 – 22 tuổi</option>
                <option value="23-40">23 – 40 tuổi</option>
                <option value="40+">Trên 40 tuổi</option>
              </select>
            </div>

            <div>
              <label htmlFor="prof-level" className="block text-xs font-bold text-[#F0D08A] mb-1.5">
                Trình độ kiến thức
              </label>
              <select
                id="prof-level"
                value={knowledgeLevel}
                onChange={(e) => setKnowledgeLevel(e.target.value as KnowledgeLevel)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#101827] border border-[#806744]/55 text-sm text-[#FFFFFF] focus:outline-none focus:border-[#C6A15B]"
              >
                <option value="beginner">Khởi đầu</option>
                <option value="intermediate">Nền tảng vững</option>
                <option value="advanced">Chuyên sâu</option>
                <option value="scholar">Nghiên cứu</option>
              </select>
            </div>

            <div>
              <label htmlFor="prof-diff" className="block text-xs font-bold text-[#F0D08A] mb-1.5">
                Chế độ độ khó thử thách
              </label>
              <select
                id="prof-diff"
                value={challengeDifficulty}
                onChange={(e) => setChallengeDifficulty(e.target.value as ChallengeDifficulty)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#101827] border border-[#806744]/55 text-sm text-[#FFFFFF] focus:outline-none focus:border-[#C6A15B]"
              >
                <option value="adaptive">Tự động đề xuất theo kết quả thực tế</option>
                <option value="easy">Khám phá (Dễ)</option>
                <option value="medium">Tiêu chuẩn (Trung bình)</option>
                <option value="hard">Học giả (Khó)</option>
              </select>
            </div>
          </div>

          {/* Interests */}
          <div id="prof-interests">
            <p className="text-xs font-bold text-[#F0D08A] mb-2">Chủ đề lịch sử yêu thích</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {HISTORICAL_CATEGORIES.map((cat) => {
                const selected = interests.includes(cat.id);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => toggleInterest(cat.id)}
                    className={`flex items-center justify-between gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
                      selected
                        ? 'bg-[#C6A15B] text-[#101827] border-[#C6A15B]'
                        : 'bg-[#101827] text-[#F4F0E7] border-[#806744]/40 hover:border-[#C6A15B]'
                    }`}
                  >
                    <span className="truncate">{cat.name}</span>
                    {selected && <Check className="w-3.5 h-3.5 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {statusMsg && <p className="text-xs font-semibold text-[#C6A15B]">{statusMsg}</p>}

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] font-bold text-sm cursor-pointer disabled:opacity-60"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Lưu thay đổi hồ sơ
          </button>
        </form>

        {/* Right: Personal Saved Study Notes from Firestore */}
        <section id="prof-notes" className="lg:col-span-5 rounded-2xl border border-[#806744]/40 bg-[#171C29] p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#806744]/30 pb-3">
            <h2 className="font-museum text-xl font-bold text-[#FFFFFF] flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-[#C6A15B]" />
              Sổ tay cá nhân ({filteredNotes.length})
            </h2>
            <select
              aria-label="Lọc sổ tay theo loại"
              value={noteFilter}
              onChange={(e) =>
                setNoteFilter(e.target.value as 'all' | 'lesson' | 'question' | 'artifact')
              }
              className="px-2.5 py-1.5 rounded-lg bg-[#101827] border border-[#C6A15B]/50 text-xs font-semibold text-[#F0D08A] focus:outline-none focus:border-[#C6A15B] cursor-pointer"
            >
              <option value="all">Loại: Tất cả ({notes.length})</option>
              <option value="lesson">Bài học</option>
              <option value="question">Câu hỏi</option>
              <option value="artifact">Hiện vật</option>
            </select>
          </div>

          {filteredNotes.length === 0 ? (
            <p className="text-sm text-[#F4F0E7]/75 leading-relaxed">
              {notes.length === 0
                ? 'Chưa có ghi chú nào. Trong mỗi bài học hoặc phần Giải mã chuyên sâu sau câu hỏi, bạn có thể nhấn "Lưu vào sổ tay" để ôn lại bất kỳ lúc nào.'
                : 'Không có ghi chú nào thuộc loại bạn vừa chọn.'}
            </p>
          ) : (
            <div className="space-y-3 max-h-[540px] overflow-y-auto pr-1">
              {filteredNotes.map((n) => (
                <div
                  key={n.id}
                  className="p-4 rounded-xl bg-[#101827] border border-[#806744]/35 space-y-2"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-sm font-bold text-[#F0D08A] leading-snug">{n.title}</h3>
                    <button
                      type="button"
                      onClick={() => void deleteStudyNote(n.id)}
                      aria-label="Xóa ghi chú"
                      className="p-1.5 rounded text-[#F4F0E7]/60 hover:text-red-300 hover:bg-red-950/40 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-xs text-[#F4F0E7]/85 leading-relaxed">{n.note}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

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
    </div>
  );
}
