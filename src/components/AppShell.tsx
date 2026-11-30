import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LogOut, MailCheck, Menu, RefreshCw, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { QuickAiBar } from './QuickAiBar';

const NAV_ITEMS = [
  { to: '/', label: 'Khám phá', end: true },
  { to: '/library', label: 'Thư viện lịch sử', end: false },
  { to: '/arena', label: 'Đấu trường', end: false },
  { to: '/timeline', label: 'Dòng thời gian', end: false },
  { to: '/achievements', label: 'Thành tích', end: false },
  { to: '/profile', label: 'Hồ sơ', end: false },
];

export function AppShell() {
  const { logout, emailVerified, firebaseUser, resendVerificationEmail, refreshVerificationStatus, syncError } =
    useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [verifyMsg, setVerifyMsg] = useState<string | null>(null);
  const [checkingVerify, setCheckingVerify] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  const handleResend = async () => {
    try {
      await resendVerificationEmail();
      setVerifyMsg('Đã gửi lại email xác minh. Vui lòng kiểm tra hộp thư đến hoặc thư rác.');
    } catch {
      setVerifyMsg('Không thể gửi lại lúc này. Vui lòng thử lại sau ít phút.');
    }
  };

  const handleRefreshVerify = async () => {
    setCheckingVerify(true);
    setVerifyMsg(null);
    try {
      const ok = await refreshVerificationStatus();
      setVerifyMsg(
        ok
          ? 'Email đã được xác minh! Dữ liệu Cloud Firestore đã sẵn sàng đồng bộ.'
          : 'Tài khoản chưa được xác minh. Hãy nhấn vào liên kết trong email trước khi kiểm tra lại.'
      );
    } finally {
      setCheckingVerify(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#101827] text-[#F4F0E7]">
      {/* Top Bar Contract: Brand | Nav Links | Primary Action */}
      <header className="sticky top-0 z-40 border-b border-[#806744]/35 bg-[#101827]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          <NavLink
            to="/"
            className="font-museum text-lg sm:text-xl font-bold tracking-[0.12em] text-[#F4F0E7] hover:text-[#C6A15B] transition-colors whitespace-nowrap shrink-0"
          >
            HISTORY QUEST
          </NavLink>

          <nav className="hidden lg:flex items-center gap-6" aria-label="Điều hướng chính">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `text-sm font-medium whitespace-nowrap shrink-0 pb-1 border-b-2 transition-colors ${
                    isActive
                      ? 'text-[#C6A15B] border-[#C6A15B]'
                      : 'text-[#F4F0E7]/85 border-transparent hover:text-[#F4F0E7] hover:border-[#806744]/60'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleLogout}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-[#F4F0E7] bg-[#171C29] hover:bg-[#1e2436] border border-[#806744]/55 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 text-[#C6A15B]" />
              Đăng xuất
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2 rounded-lg text-[#F4F0E7] hover:bg-[#171C29] border border-[#806744]/40 cursor-pointer"
              aria-label="Mở menu điều hướng"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#806744]/30 bg-[#171C29] px-4 py-4 space-y-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#C6A15B] text-[#101827] font-semibold'
                      : 'text-[#F4F0E7]/90 hover:bg-[#101827]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                void handleLogout();
              }}
              className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg text-sm font-semibold text-[#F4F0E7] bg-[#101827] border border-[#806744]/50 mt-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4 text-[#C6A15B]" />
              Đăng xuất
            </button>
          </div>
        )}
      </header>

      {/* Email Verification Notice (only for unverified email/password accounts) */}
      {firebaseUser && !emailVerified && (
        <div className="bg-[#1e2436] border-b border-[#C6A15B]/45 px-4 py-3">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
            <div className="flex items-start gap-2.5">
              <MailCheck className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#F4F0E7]">
                  Xác minh email ({firebaseUser.email}) để lưu vĩnh viễn điểm số & huy hiệu lên Cloud Firestore
                </p>
                {verifyMsg && <p className="text-[#C6A15B] mt-1">{verifyMsg}</p>}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleResend}
                className="px-3 py-1.5 rounded bg-[#101827] hover:bg-[#171C29] text-[#F4F0E7] border border-[#806744]/50 whitespace-nowrap cursor-pointer"
              >
                Gửi lại email
              </button>
              <button
                type="button"
                disabled={checkingVerify}
                onClick={handleRefreshVerify}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] font-semibold whitespace-nowrap cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${checkingVerify ? 'animate-spin' : ''}`} />
                Tôi đã xác minh
              </button>
            </div>
          </div>
        </div>
      )}

      {syncError && (
        <div className="bg-amber-950/60 border-b border-amber-500/40 px-4 py-2.5 text-center text-xs text-amber-100">
          Lưu ý đồng bộ dữ liệu: {syncError}
        </div>
      )}

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-[#806744]/30 bg-[#0b111d] py-8 px-4 sm:px-6 lg:px-8 mt-16">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F4F0E7]/65">
          <div className="flex items-center gap-3">
            <span className="font-museum text-sm font-semibold tracking-[0.1em] text-[#C6A15B]">
              HISTORY QUEST
            </span>
            <span aria-hidden="true">·</span>
            <span>Nền tảng Khám phá Lịch sử Tương tác & Bảo tàng Kỹ thuật số</span>
          </div>
          <p>Tư liệu biên soạn đối chiếu từ UNESCO, Bảo tàng Lịch sử Quốc gia & học thuật quốc tế</p>
        </div>
      </footer>

      <QuickAiBar />
    </div>
  );
}
