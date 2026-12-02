import React, { useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Compass, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { HISTORICAL_CATEGORIES, getCategoryById } from '../data/categories';
import { getImageAsset } from '../data/imageRegistry';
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
  const {
    logout,
    syncError,
    activeTopic,
    activeWallpaper,
    setActiveExperience,
  } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const selectedCategory = activeTopic !== 'all' ? getCategoryById(activeTopic) : undefined;
  const ambientBackdrop = selectedCategory
    ? getImageAsset(selectedCategory.backdropImageId)
    : activeWallpaper
      ? getImageAsset(activeWallpaper)
      : null;

  const handleGlobalBack = () => {
    if (location.pathname !== '/') {
      if (window.history.length > 1) {
        navigate(-1);
      } else {
        navigate('/');
      }
      return;
    }
    if (selectedCategory) {
      setActiveExperience('all', null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLogout = async () => {
    await logout();
    window.scrollTo(0, 0);
    navigate('/login', { replace: true });
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#101827] text-[#F4F0E7]">
      {ambientBackdrop?.url && (
        <div className="fixed inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
          <img
            src={ambientBackdrop.url}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-[0.07]"
          />
        </div>
      )}

      {/* Top Bar Contract: Brand | Nav Links | Primary Action (single sticky row <= 64px) */}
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

      {/* Always-present Sub-Header Bar: Universal Back + Topic Switcher Dropdown + Page Quick Switch */}
      <div className="relative z-20 border-b border-[#806744]/25 bg-[#0e1523]/95 px-4 sm:px-6 lg:px-8 py-2">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            {location.pathname !== '/' && (
              <button
                type="button"
                onClick={handleGlobalBack}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#171C29] hover:bg-[#1e2638] border border-[#C6A15B]/45 hover:border-[#C6A15B] font-semibold text-[#F0D08A] hover:text-[#FFFFFF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Quay lại
              </button>
            )}

            <div className="hidden sm:flex items-center gap-1.5 min-w-0">
              <Compass className="w-3.5 h-3.5 text-[#C6A15B] shrink-0" />
              <span className="text-[#F4F0E7]/75 truncate">
                {selectedCategory ? (
                  <>
                    Mục đang học: <strong className="text-[#F0D08A]">{selectedCategory.name}</strong>
                  </>
                ) : (
                  'Đang xem: Tất cả chủ đề lịch sử'
                )}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Chọn nhanh mục khám phá"
              value={activeTopic}
              onChange={(e) => {
                const nextId = e.target.value;
                const cat = nextId !== 'all' ? getCategoryById(nextId) : undefined;
                setActiveExperience(nextId, cat ? cat.coverImageId : null);
              }}
              className="px-2.5 py-1.5 rounded-lg bg-[#171C29] border border-[#806744]/50 text-xs text-[#FFFFFF] focus:outline-none focus:border-[#C6A15B] cursor-pointer"
            >
              <option value="all">Chủ đề: Tất cả (Tổng hợp)</option>
              {HISTORICAL_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  Chủ đề: {c.name}
                </option>
              ))}
            </select>

            <select
              aria-label="Chuyển nhanh khu vực"
              value={location.pathname}
              onChange={(e) => navigate(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg bg-[#171C29] border border-[#806744]/50 text-xs text-[#F0D08A] focus:outline-none focus:border-[#C6A15B] cursor-pointer"
            >
              {NAV_ITEMS.map((item) => (
                <option key={item.to} value={item.to}>
                  Đi tới: {item.label}
                </option>
              ))}
            </select>

            {selectedCategory && (
              <button
                type="button"
                onClick={() => setActiveExperience('all', null)}
                className="px-2.5 py-1.5 rounded-lg bg-[#171C29] hover:bg-[#1e2638] border border-[#806744]/45 text-xs font-semibold text-[#F4F0E7]/85 hover:text-[#FFFFFF] cursor-pointer whitespace-nowrap"
              >
                Xem tất cả
              </button>
            )}
          </div>
        </div>
      </div>

      {syncError && (
        <div className="relative z-10 bg-amber-950/60 border-b border-amber-500/40 px-4 py-2.5 text-center text-xs text-amber-100">
          Lưu ý đồng bộ dữ liệu: {syncError}
        </div>
      )}

      <main className="relative z-10 flex-1">
        <Outlet />
      </main>

      <footer className="relative z-10 border-t border-[#806744]/30 bg-[#0b111d] py-8 px-4 sm:px-6 lg:px-8 mt-16">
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
