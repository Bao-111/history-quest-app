import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Compass, Eye, EyeOff, KeyRound, Loader2, Lock, Mail, User as UserIcon } from 'lucide-react';
import { mapFirebaseAuthError, useAuth } from '../contexts/AuthContext';
import { HISTORICAL_CATEGORIES, getCategoryById } from '../data/categories';
import { getImageAsset } from '../data/imageRegistry';

interface AuthPageProps {
  initialMode?: 'login' | 'register';
}

const BACKDROP_OPTIONS = [
  { key: 'BG-LOGIN-SHIN', label: 'Shin-chan', cardSide: 'left' as const },
  { key: 'BG-LOGIN-BEARS', label: 'Ba Chú Gấu', cardSide: 'left' as const },
  { key: 'BG-LOGIN-LUFFY', label: 'Hải Trình', cardSide: 'right' as const },
] as const;

const QUICK_TOPICS = [
  { id: 'all', label: 'Tất cả' },
  { id: 'vietnam', label: 'Việt Nam' },
  { id: 'rome', label: 'La Mã' },
  { id: 'egypt', label: 'Ai Cập' },
  { id: 'figures', label: 'Nhân vật' },
];

export function AuthPage({ initialMode = 'login' }: AuthPageProps) {
  const {
    loginWithEmail,
    registerWithEmail,
    loginWithGoogle,
    resetPassword,
    activeTopic,
    setActiveExperience,
  } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState<'login' | 'register' | 'reset'>(initialMode);
  const [selectedTopic, setSelectedTopic] = useState<string>(activeTopic || 'all');
  const [bgIndex, setBgIndex] = useState<number>(initialMode === 'register' ? 1 : 0);
  const [manualBg, setManualBg] = useState(false);
  const [previewTopicBackdrop, setPreviewTopicBackdrop] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    if (manualBg || previewTopicBackdrop) return;
    const interval = window.setInterval(() => {
      setBgIndex((prev) => (prev + 1) % BACKDROP_OPTIONS.length);
    }, 8000);
    return () => window.clearInterval(interval);
  }, [manualBg, previewTopicBackdrop]);

  const activeBg = BACKDROP_OPTIONS[bgIndex];
  const cardOnRight = !previewTopicBackdrop && activeBg.cardSide === 'right';
  const selectedCategory = selectedTopic !== 'all' ? getCategoryById(selectedTopic) : undefined;
  const topicPreviewAsset = selectedCategory ? getImageAsset(selectedCategory.coverImageId) : null;

  const commitExperienceChoice = (topicId: string, useTopicBackdropPreview?: boolean) => {
    setSelectedTopic(topicId);
    const cat = topicId !== 'all' ? getCategoryById(topicId) : undefined;
    if (cat) {
      setActiveExperience(cat.id, cat.coverImageId);
      if (useTopicBackdropPreview) {
        setPreviewTopicBackdrop(true);
      }
    } else {
      setPreviewTopicBackdrop(false);
      setActiveExperience('all', manualBg ? activeBg.key : null);
    }
  };

  const persistBeforeAuth = () => {
    if (selectedCategory) {
      setActiveExperience(selectedCategory.id, selectedCategory.coverImageId);
    } else {
      setActiveExperience('all', manualBg ? activeBg.key : null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setErrorMsg('Vui lòng nhập địa chỉ email hợp lệ.');
      return;
    }

    if (mode === 'reset') {
      setSubmitting(true);
      try {
        await resetPassword(cleanEmail);
        setSuccessMsg('Đã gửi liên kết đặt lại mật khẩu tới email của bạn.');
      } catch (err) {
        setErrorMsg(mapFirebaseAuthError(err));
      } finally {
        setSubmitting(false);
      }
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Mật khẩu phải có ít nhất 6 ký tự.');
      return;
    }

    if (mode === 'register') {
      if (!displayName.trim()) {
        setErrorMsg('Vui lòng nhập tên hiển thị.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg('Mật khẩu xác nhận không khớp.');
        return;
      }
    }

    persistBeforeAuth();
    setSubmitting(true);
    try {
      if (mode === 'login') {
        await loginWithEmail(cleanEmail, password);
        window.scrollTo(0, 0);
        navigate('/', { replace: true });
      } else {
        await registerWithEmail(cleanEmail, password, displayName);
        window.scrollTo(0, 0);
        navigate('/onboarding', { replace: true });
      }
    } catch (err) {
      setErrorMsg(mapFirebaseAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMsg(null);
    setSuccessMsg(null);
    persistBeforeAuth();
    setSubmitting(true);
    try {
      await loginWithGoogle();
      window.scrollTo(0, 0);
      navigate('/', { replace: true });
    } catch (err) {
      setErrorMsg(mapFirebaseAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden flex items-start lg:items-center py-6 sm:py-8 px-4 sm:px-8 lg:px-14 pb-20 bg-[#101827]">
      {/* Animated Wallpaper Layers */}
      {BACKDROP_OPTIONS.map((item, idx) => {
        const asset = getImageAsset(item.key);
        if (!asset.url) return null;
        return (
          <img
            key={item.key}
            src={asset.url}
            alt={asset.alt}
            referrerPolicy="no-referrer"
            className={`absolute inset-0 w-full h-full object-cover pointer-events-none select-none transition-opacity duration-700 ${
              asset.cropBottom ? 'backdrop-crop-taskbar' : 'object-center'
            } ${!previewTopicBackdrop && idx === bgIndex ? 'opacity-100' : 'opacity-0'}`}
          />
        );
      })}

      {/* Optional Fullscreen Preview of Selected Historical Topic Backdrop */}
      {previewTopicBackdrop && topicPreviewAsset?.url && (
        <img
          src={topicPreviewAsset.url}
          alt={topicPreviewAsset.alt}
          referrerPolicy="no-referrer"
          className={`absolute inset-0 w-full h-full object-cover pointer-events-none select-none transition-opacity duration-700 ${
            topicPreviewAsset.cropBottom ? 'backdrop-crop-taskbar' : 'object-center'
          }`}
        />
      )}

      {/* Directional Scrim: protects ONLY the side behind the form so characters (Shin-chan / Bears / Luffy) stay clear */}
      <div
        className={`absolute inset-0 transition-all duration-700 pointer-events-none ${
          cardOnRight
            ? 'bg-gradient-to-l from-[#0b111d]/92 via-[#0b111d]/55 to-transparent'
            : 'bg-gradient-to-r from-[#0b111d]/92 via-[#0b111d]/55 to-transparent'
        }`}
        aria-hidden="true"
      />

      {/* Auth Container positioned away from main character */}
      <div
        className={`relative z-10 w-full max-w-7xl mx-auto flex flex-col justify-center ${
          cardOnRight ? 'lg:items-end' : 'lg:items-start'
        }`}
      >
        <div className="w-full max-w-[440px] rounded-2xl bg-[#101827]/93 backdrop-blur-xl border border-[#C6A15B]/55 shadow-2xl p-5 sm:p-6 space-y-4">
          {/* Compact Brand Title + Back control when not on default login */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <h1 className="font-museum text-2xl sm:text-3xl font-bold tracking-wide text-[#FFFFFF]">
                HISTORY QUEST
              </h1>
              <p className="text-xs text-[#F0D08A] mt-0.5">
                Khám phá Lịch sử qua Hình ảnh &amp; Trò chơi
              </p>
            </div>
            {mode !== 'login' && (
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setErrorMsg(null);
                  setSuccessMsg(null);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#171C29] hover:bg-[#1e2638] border border-[#C6A15B]/45 text-xs font-semibold text-[#F0D08A] cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Quay lại
              </button>
            )}
          </div>

          {/* Mode Tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-lg bg-[#171C29] border border-[#806744]/40">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setErrorMsg(null);
                setSuccessMsg(null);
              }}
              className={`flex-1 py-1.5 text-xs sm:text-sm font-bold rounded-md transition-colors cursor-pointer ${
                mode === 'login'
                  ? 'bg-[#C6A15B] text-[#101827]'
                  : 'text-[#F4F0E7] hover:text-[#C6A15B]'
              }`}
            >
              Đăng nhập
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setErrorMsg(null);
                setSuccessMsg(null);
              }}
              className={`flex-1 py-1.5 text-xs sm:text-sm font-bold rounded-md transition-colors cursor-pointer ${
                mode === 'register'
                  ? 'bg-[#C6A15B] text-[#101827]'
                  : 'text-[#F4F0E7] hover:text-[#C6A15B]'
              }`}
            >
              Đăng ký
            </button>
          </div>

          {mode !== 'reset' && (
            <>
              <button
                type="button"
                disabled={submitting}
                onClick={handleGoogleSignIn}
                className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-xl bg-[#F4F0E7] hover:bg-white text-[#101827] font-bold text-sm transition-colors cursor-pointer disabled:opacity-60"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h6.44a5.51 5.51 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.29v3.1A12 12 0 0 0 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.29A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.29v-3.1H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.39l3.99-3.1Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0 7.31 0 3.25 2.69 1.29 6.61l3.99 3.1C6.23 6.87 8.88 4.76 12 4.76Z"
                  />
                </svg>
                Tiếp tục nhanh bằng Google
              </button>

              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-[#806744]/40" />
                <span className="text-[11px] font-medium text-[#F4F0E7]/65">hoặc Email</span>
                <div className="flex-1 h-px bg-[#806744]/40" />
              </div>
            </>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === 'register' && (
              <div>
                <label htmlFor="auth-displayName" className="block text-xs font-semibold text-[#F0D08A] mb-1">
                  Tên hiển thị
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-[#C6A15B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="auth-displayName"
                    type="text"
                    required
                    maxLength={80}
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Ví dụ: Minh Khôi"
                    className="w-full pl-10 pr-4 py-2 rounded-lg bg-[#171C29] border border-[#806744]/60 text-[#FFFFFF] text-sm placeholder:text-[#F4F0E7]/45 focus:outline-none focus:border-[#C6A15B]"
                  />
                </div>
              </div>
            )}

            <div>
              <label htmlFor="auth-email" className="block text-xs font-semibold text-[#F0D08A] mb-1">
                Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#C6A15B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="auth-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ban@example.com"
                  className="w-full pl-10 pr-4 py-2 rounded-lg bg-[#171C29] border border-[#806744]/60 text-[#FFFFFF] text-sm placeholder:text-[#F4F0E7]/45 focus:outline-none focus:border-[#C6A15B]"
                />
              </div>
            </div>

            {mode !== 'reset' && (
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="auth-password" className="block text-xs font-semibold text-[#F0D08A]">
                    Mật khẩu
                  </label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => {
                        setMode('reset');
                        setErrorMsg(null);
                        setSuccessMsg(null);
                      }}
                      className="text-xs font-semibold text-[#C6A15B] hover:text-[#f0d08a] cursor-pointer"
                    >
                      Quên mật khẩu?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#C6A15B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Tối thiểu 6 ký tự"
                    className="w-full pl-10 pr-11 py-2 rounded-lg bg-[#171C29] border border-[#806744]/60 text-[#FFFFFF] text-sm placeholder:text-[#F4F0E7]/45 focus:outline-none focus:border-[#C6A15B]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiển thị mật khẩu'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#F4F0E7]/75 hover:text-[#C6A15B] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            {mode === 'register' && (
              <div>
                <label htmlFor="auth-confirm" className="block text-xs font-semibold text-[#F0D08A] mb-1">
                  Xác nhận mật khẩu
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-[#C6A15B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="auth-confirm"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Nhập lại mật khẩu"
                    className="w-full pl-10 pr-4 py-2 rounded-lg bg-[#171C29] border border-[#806744]/60 text-[#FFFFFF] text-sm placeholder:text-[#F4F0E7]/45 focus:outline-none focus:border-[#C6A15B]"
                  />
                </div>
              </div>
            )}

            {/* Topic / Context Selector synced directly into logged-in experience */}
            {mode !== 'reset' && (
              <div className="p-2.5 rounded-xl bg-[#171C29]/95 border border-[#C6A15B]/35 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="login-topic-select"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F0D08A]"
                  >
                    <Compass className="w-3.5 h-3.5 text-[#C6A15B]" />
                    Chọn mục &amp; bối cảnh vào học
                  </label>
                  {selectedCategory && (
                    <button
                      type="button"
                      onClick={() => setPreviewTopicBackdrop((v) => !v)}
                      className="text-[11px] font-semibold text-[#C6A15B] hover:text-[#f0d08a] cursor-pointer"
                    >
                      {previewTopicBackdrop ? 'Hiện nền hoạt hình' : 'Xem nền mục này'}
                    </button>
                  )}
                </div>

                <select
                  id="login-topic-select"
                  value={selectedTopic}
                  onChange={(e) => commitExperienceChoice(e.target.value, false)}
                  className="w-full px-3 py-1.5 rounded-lg bg-[#101827] border border-[#806744]/55 text-xs sm:text-sm text-[#FFFFFF] focus:outline-none focus:border-[#C6A15B]"
                >
                  <option value="all">Tất cả chủ đề (Bảo tàng tổng hợp)</option>
                  {HISTORICAL_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name} ({cat.eraRange})
                    </option>
                  ))}
                </select>

                <div className="flex flex-wrap gap-1.5">
                  {QUICK_TOPICS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => commitExperienceChoice(t.id, false)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                        selectedTopic === t.id
                          ? 'bg-[#C6A15B] text-[#101827]'
                          : 'bg-[#101827] text-[#F4F0E7]/85 border border-[#806744]/40 hover:border-[#C6A15B]'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {selectedCategory && topicPreviewAsset?.url && (
                  <div className="flex items-center gap-2.5 pt-1 border-t border-[#806744]/25">
                    <img
                      src={topicPreviewAsset.url}
                      alt={topicPreviewAsset.alt}
                      referrerPolicy="no-referrer"
                      className="w-11 h-7 rounded object-cover border border-[#C6A15B]/45 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-[#FFFFFF] truncate">
                        Bối cảnh &amp; bài: {selectedCategory.name}
                      </p>
                      <p className="text-[10px] text-[#F4F0E7]/70 truncate">
                        {selectedCategory.shortDescription}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="p-3 rounded-lg bg-red-950/75 border border-red-500/60 text-xs font-medium text-red-100"
              >
                {errorMsg}
              </div>
            )}

            {successMsg && (
              <div
                role="status"
                className="p-3 rounded-lg bg-emerald-950/75 border border-emerald-500/60 text-xs font-medium text-emerald-100"
              >
                {successMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 px-4 rounded-xl bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              {mode === 'login' && (selectedCategory ? `Vào mục ${selectedCategory.name}` : 'Vào Khám Phá')}
              {mode === 'register' && 'Tạo Tài Khoản'}
              {mode === 'reset' && 'Gửi Email Khôi Phục'}
            </button>

            {mode === 'reset' && (
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setErrorMsg(null);
                  setSuccessMsg(null);
                }}
                className="w-full py-1.5 text-xs font-semibold text-[#C6A15B] hover:text-[#F4F0E7] cursor-pointer"
              >
                Quay lại Đăng nhập
              </button>
            )}
          </form>
        </div>
      </div>

      {/* Wallpaper Switcher placed on the opposite corner away from character */}
      <div
        className={`fixed bottom-4 z-20 flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#101827]/90 border border-[#C6A15B]/45 backdrop-blur-md ${
          cardOnRight ? 'left-4 sm:left-8' : 'right-4 sm:right-8'
        }`}
      >
        {BACKDROP_OPTIONS.map((item, idx) => (
          <button
            key={item.key}
            type="button"
            onClick={() => {
              setBgIndex(idx);
              setManualBg(true);
              setPreviewTopicBackdrop(false);
              if (selectedTopic === 'all') {
                setActiveExperience('all', item.key);
              }
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              !previewTopicBackdrop && bgIndex === idx
                ? 'bg-[#C6A15B] text-[#101827]'
                : 'text-[#F4F0E7]/85 hover:text-[#FFFFFF]'
            }`}
          >
            {item.label}
          </button>
        ))}
        {selectedCategory && (
          <button
            type="button"
            onClick={() => setPreviewTopicBackdrop(true)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              previewTopicBackdrop
                ? 'bg-[#C6A15B] text-[#101827]'
                : 'text-[#F0D08A] hover:text-[#FFFFFF]'
            }`}
          >
            Nền {selectedCategory.name}
          </button>
        )}
      </div>
    </div>
  );
}
