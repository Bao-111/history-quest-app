import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, KeyRound, Loader2, Lock, Mail, Sparkles, User as UserIcon } from 'lucide-react';
import { mapFirebaseAuthError, useAuth } from '../contexts/AuthContext';
import { getImageAsset } from '../data/imageRegistry';

interface AuthPageProps {
  initialMode?: 'login' | 'register';
}

export function AuthPage({ initialMode = 'login' }: AuthPageProps) {
  const { loginWithEmail, registerWithEmail, loginWithGoogle, resetPassword } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState<'login' | 'register' | 'reset'>(initialMode);
  const loginBackdropKeys = ['BG-LOGIN-SHIN', 'BG-LOGIN-BEARS'] as const;
  const [bgIndex, setBgIndex] = useState<number>(initialMode === 'register' ? 1 : 0);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setBgIndex((prev) => (prev + 1) % loginBackdropKeys.length);
    }, 6000);
    return () => window.clearInterval(interval);
  }, [loginBackdropKeys.length]);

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
        setSuccessMsg('Đã gửi liên kết đặt lại mật khẩu tới email của bạn. Vui lòng kiểm tra hộp thư.');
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
        setErrorMsg('Vui lòng nhập tên hiển thị của bạn.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg('Mật khẩu xác nhận không khớp.');
        return;
      }
    }

    setSubmitting(true);
    try {
      if (mode === 'login') {
        await loginWithEmail(cleanEmail, password);
        navigate('/', { replace: true });
      } else {
        await registerWithEmail(cleanEmail, password, displayName);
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
    setSubmitting(true);
    try {
      await loginWithGoogle();
      navigate('/', { replace: true });
    } catch (err) {
      setErrorMsg(mapFirebaseAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-[#101827]">
      {/* User's Funny / Chill Login Wallpapers auto-crossfading (Taskbar cleanly cropped) */}
      {loginBackdropKeys.map((key, idx) => {
        const asset = getImageAsset(key);
        if (!asset.url) return null;
        return (
          <img
            key={key}
            src={asset.url}
            alt={asset.alt}
            referrerPolicy="no-referrer"
            className={`absolute inset-0 w-full h-full backdrop-crop-taskbar pointer-events-none select-none transition-opacity duration-1000 ${
              idx === bgIndex ? 'opacity-100' : 'opacity-0'
            }`}
          />
        );
      })}

      {/* High-contrast multi-stop museum scrim ensuring crystal-clear text legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-[#0b111d]/90 via-[#101827]/76 to-[#101827]/88"
        aria-hidden="true"
      />

      {/* Main Split Content */}
      <div className="relative z-10 max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Brand Story — Ultra-prominent crisp typography */}
        <div className="lg:col-span-6 space-y-5 text-[#F4F0E7]">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F0D08A] text-crisp-shadow">
            BẢO TÀNG LỊCH SỬ KỸ THUẬT SỐ TƯƠNG TÁC
          </p>
          <h1 className="font-museum text-4xl sm:text-5xl font-bold tracking-wide text-[#FFFFFF] text-crisp-shadow leading-tight">
            HISTORY QUEST
          </h1>
          <p className="text-base sm:text-lg text-[#F4F0E7] font-medium leading-relaxed text-crisp-shadow max-w-xl">
            Bước qua cánh cổng thời gian để chiêm ngưỡng hiện vật, giải mã bản đồ lịch sử Việt Nam
            &amp; thế giới và chinh phục 5 chế độ thử thách trực quan.
          </p>

          <div className="pt-2 grid grid-cols-3 gap-4 max-w-md border-t border-[#C6A15B]/40">
            <div>
              <p className="font-mono text-2xl font-bold text-[#F0D08A] tabular-nums text-crisp-shadow">
                11
              </p>
              <p className="text-xs font-semibold text-[#FFFFFF] text-crisp-shadow mt-0.5">
                Nền văn minh &amp; Chủ đề
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-[#F0D08A] tabular-nums text-crisp-shadow">
                5
              </p>
              <p className="text-xs font-semibold text-[#FFFFFF] text-crisp-shadow mt-0.5">
                Chế độ Trò chơi
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-[#F0D08A] tabular-nums text-crisp-shadow">
                100%
              </p>
              <p className="text-xs font-semibold text-[#FFFFFF] text-crisp-shadow mt-0.5">
                Câu hỏi có Hình &amp; Bản đồ
              </p>
            </div>
          </div>
        </div>

        {/* Right Authentication Card — High-contrast Museum Panel */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl bg-[#101827]/95 backdrop-blur-xl border border-[#C6A15B]/50 shadow-2xl p-6 sm:p-8">
            {/* Mode Tabs */}
            <div className="flex items-center gap-2 p-1 rounded-lg bg-[#171C29] border border-[#806744]/40 mb-6">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setErrorMsg(null);
                  setSuccessMsg(null);
                }}
                className={`flex-1 py-2.5 text-sm font-bold rounded-md transition-colors cursor-pointer ${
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
                className={`flex-1 py-2.5 text-sm font-bold rounded-md transition-colors cursor-pointer ${
                  mode === 'register'
                    ? 'bg-[#C6A15B] text-[#101827]'
                    : 'text-[#F4F0E7] hover:text-[#C6A15B]'
                }`}
              >
                Đăng ký tài khoản
              </button>
            </div>

            <div className="mb-5">
              <h2 className="font-museum text-2xl font-bold text-[#FFFFFF]">
                {mode === 'login' && 'Chào mừng trở lại Bảo tàng'}
                {mode === 'register' && 'Tạo hộ chiếu Nhà Thám Hiểm'}
                {mode === 'reset' && 'Khôi phục mật khẩu'}
              </h2>
              <p className="text-sm text-[#F4F0E7]/85 mt-1">
                {mode === 'login' && 'Đăng nhập bắt buộc để lưu tiến trình, XP, huy hiệu và sổ tay sử liệu riêng của bạn.'}
                {mode === 'register' && 'Chỉ cần email, mật khẩu và tên hiển thị — không thu thập thông tin cá nhân thừa.'}
                {mode === 'reset' && 'Nhập email đã đăng ký để nhận liên kết đặt lại mật khẩu từ Firebase Authentication.'}
              </p>
            </div>

            {/* Instant Google Sign-In */}
            {mode !== 'reset' && (
              <>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleGoogleSignIn}
                  className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl bg-[#F4F0E7] hover:bg-white text-[#101827] font-bold text-sm transition-colors cursor-pointer disabled:opacity-60"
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

                <div className="my-5 flex items-center gap-3">
                  <div className="flex-1 h-px bg-[#806744]/40" />
                  <span className="text-xs font-medium text-[#F4F0E7]/75">hoặc dùng Email &amp; Mật khẩu</span>
                  <div className="flex-1 h-px bg-[#806744]/40" />
                </div>
              </>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' && (
                <div>
                  <label htmlFor="auth-displayName" className="block text-xs font-bold text-[#F0D08A] mb-1.5">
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
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#171C29] border border-[#806744]/60 text-[#FFFFFF] font-medium text-sm placeholder:text-[#F4F0E7]/45 focus:outline-none focus:border-[#C6A15B]"
                    />
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="auth-email" className="block text-xs font-bold text-[#F0D08A] mb-1.5">
                  Địa chỉ Email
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
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#171C29] border border-[#806744]/60 text-[#FFFFFF] font-medium text-sm placeholder:text-[#F4F0E7]/45 focus:outline-none focus:border-[#C6A15B]"
                  />
                </div>
              </div>

              {mode !== 'reset' && (
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="auth-password" className="block text-xs font-bold text-[#F0D08A]">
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
                      className="w-full pl-10 pr-11 py-2.5 rounded-lg bg-[#171C29] border border-[#806744]/60 text-[#FFFFFF] font-medium text-sm placeholder:text-[#F4F0E7]/45 focus:outline-none focus:border-[#C6A15B]"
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
                  <label htmlFor="auth-confirm" className="block text-xs font-bold text-[#F0D08A] mb-1.5">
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
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#171C29] border border-[#806744]/60 text-[#FFFFFF] font-medium text-sm placeholder:text-[#F4F0E7]/45 focus:outline-none focus:border-[#C6A15B]"
                    />
                  </div>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="p-3.5 rounded-lg bg-red-950/75 border border-red-500/60 text-xs font-medium text-red-100 leading-relaxed"
                >
                  {errorMsg}
                </div>
              )}

              {successMsg && (
                <div
                  role="status"
                  className="p-3.5 rounded-lg bg-emerald-950/75 border border-emerald-500/60 text-xs font-medium text-emerald-100 leading-relaxed"
                >
                  {successMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 px-4 rounded-xl bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                {mode === 'login' && 'Đăng nhập vào Bảo tàng'}
                {mode === 'register' && 'Tạo tài khoản & Thiết lập Hồ sơ'}
                {mode === 'reset' && 'Gửi email đặt lại mật khẩu'}
              </button>

              {mode === 'reset' && (
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setErrorMsg(null);
                    setSuccessMsg(null);
                  }}
                  className="w-full py-2 text-xs font-semibold text-[#C6A15B] hover:text-[#F4F0E7] cursor-pointer"
                >
                  Quay lại trang Đăng nhập
                </button>
              )}
            </form>

            <div className="mt-5 pt-4 border-t border-[#806744]/30 flex items-center justify-between text-[11px] text-[#F4F0E7]/70">
              <span>Bảo vệ bởi Firebase Authentication &amp; Firestore Rules</span>
              <Sparkles className="w-3.5 h-3.5 text-[#C6A15B]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
