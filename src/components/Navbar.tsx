import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { ScreenId } from '../types/study';

interface NavbarProps {
  screen: ScreenId;
  userName: string;
  onNavigate: (screen: ScreenId) => void;
}

export function Navbar({ screen, userName, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const isAuthScreen = screen === 'welcome' || screen === 'signin';

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    if (menuOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [menuOpen]);

  return (
    <header className="w-full bg-[#FAF9F5] border-b border-[#E6E8E1]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 h-[72px] flex items-center justify-between gap-8">
        {/* Brand Zone */}
        <button
          type="button"
          onClick={() => onNavigate(isAuthScreen ? 'welcome' : 'discover')}
          className="flex items-baseline gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D5639] rounded-md"
        >
          <span className="font-editorial text-[24px] font-semibold text-[#1D5639] leading-none">
            S.
          </span>
          <span className="text-[19px] font-bold tracking-[-0.02em] text-[#1F2922] leading-none">
            studycircle
          </span>
        </button>

        {/* Center Navigation (Authenticated Screens Only) */}
        {!isAuthScreen && (
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-10 h-full"
          >
            <button
              type="button"
              onClick={() => onNavigate('discover')}
              className={`h-full flex items-center text-[14px] whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                screen === 'discover' ||
                screen === 'profile' ||
                screen === 'build-request'
                  ? 'border-[#1D5639] text-[#1D5639] font-semibold'
                  : 'border-transparent text-[#5E6860] hover:text-[#1F2922] font-medium'
              }`}
            >
              Discover
            </button>
            <button
              type="button"
              onClick={() => onNavigate('sessions')}
              className={`h-full flex items-center text-[14px] whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                screen === 'sessions'
                  ? 'border-[#1D5639] text-[#1D5639] font-semibold'
                  : 'border-transparent text-[#5E6860] hover:text-[#1F2922] font-medium'
              }`}
            >
              Sessions
            </button>
            <button
              type="button"
              onClick={() => onNavigate('history')}
              className={`h-full flex items-center text-[14px] whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                screen === 'history'
                  ? 'border-[#1D5639] text-[#1D5639] font-semibold'
                  : 'border-transparent text-[#5E6860] hover:text-[#1F2922] font-medium'
              }`}
            >
              History
            </button>
          </nav>
        )}

        {/* Right Zone */}
        {isAuthScreen ? (
          <span className="text-[13px] font-medium text-[#646E66] whitespace-nowrap shrink-0">
            Northbridge University
          </span>
        ) : (
          <div className="flex items-center gap-6 shrink-0">
            <span className="hidden sm:inline text-[13px] text-[#646E66] whitespace-nowrap">
              Northbridge University
            </span>

            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                className="flex items-center gap-1.5 bg-[#EBF0E6] hover:bg-[#E1E9DA] text-[#1D5639] text-[13px] font-medium px-3.5 py-2 rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                <span>{userName}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-80" />
              </button>

              {menuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-56 bg-white border border-[#E3E5DC] rounded-xl shadow-lg py-1.5 z-50"
                >
                  <div className="px-4 py-2 border-b border-[#ECEEE7]">
                    <p className="text-[12px] font-semibold text-[#1F2922] truncate">
                      {userName}
                    </p>
                    <p className="text-[11px] text-[#646E66] truncate">
                      alex.morgan@northbridge.edu
                    </p>
                  </div>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      onNavigate('discover');
                    }}
                    className="w-full text-left px-4 py-2 text-[13px] text-[#1F2922] hover:bg-[#FAF9F5] transition-colors cursor-pointer"
                  >
                    Discover study partners
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      onNavigate('sessions');
                    }}
                    className="w-full text-left px-4 py-2 text-[13px] text-[#1F2922] hover:bg-[#FAF9F5] transition-colors cursor-pointer"
                  >
                    Sessions &amp; requests
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      onNavigate('history');
                    }}
                    className="w-full text-left px-4 py-2 text-[13px] text-[#1F2922] hover:bg-[#FAF9F5] transition-colors cursor-pointer"
                  >
                    Study history
                  </button>

                  <div className="my-1 border-t border-[#ECEEE7]" />

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      onNavigate('signin');
                    }}
                    className="w-full text-left px-4 py-2 text-[13px] text-[#5E6860] hover:bg-[#FAF9F5] hover:text-[#1F2922] transition-colors cursor-pointer"
                  >
                    Sign In to Study Circle
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      onNavigate('welcome');
                    }}
                    className="w-full text-left px-4 py-2 text-[13px] text-[#5E6860] hover:bg-[#FAF9F5] hover:text-[#1F2922] transition-colors cursor-pointer"
                  >
                    Welcome to Study Circle
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}