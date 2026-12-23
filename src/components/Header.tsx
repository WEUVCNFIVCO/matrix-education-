import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { ViewId } from '../types';

interface HeaderProps {
  activeView: ViewId;
  onNavigate: (view: ViewId) => void;
  onEnquire: () => void;
}

const NAV_ITEMS: { id: ViewId; label: string }[] = [
  { id: 'meets', label: 'Online Meets' },
  { id: 'programmes', label: 'Programmes' },
  { id: 'reflective', label: 'Reflective Project' },
  { id: 'webinars', label: 'Webinars' },
];

export function Header({ activeView, onNavigate, onEnquire }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNav = (view: ViewId) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#163828] border-b border-[#0F281C]">
      <div className="max-w-[1200px] mx-auto px-6 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleNav('overview')}
          className="font-display text-[27px] font-semibold tracking-[-0.01em] text-[#F7F3EA] hover:text-[#DFD4BC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Matrix Education
        </button>

        {/* Zone 2: Four single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[14px] font-medium text-[#DCE5DE]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  isActive
                    ? 'text-[#F7F3EA]'
                    : 'text-[#C9D6CD] hover:text-[#F7F3EA]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`block h-[1px] bg-[#D7C49E] mt-0.5 transition-transform origin-left duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onEnquire();
            }}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 bg-[#F7F3EA] hover:bg-[#E7E0D0] text-[#163828] text-[13px] font-semibold tracking-[0.02em] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Enquire
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F7F3EA] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="md:hidden border-t border-[#F7F3EA]/15 bg-[#122E21] px-6 py-5 space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`block w-full text-left py-3 text-[15px] border-b border-[#F7F3EA]/15 cursor-pointer ${
                activeView === item.id
                  ? 'text-[#F7F3EA] font-semibold'
                  : 'text-[#C9D6CD]'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNav('desk')}
            className="block w-full text-left py-3 text-[15px] border-b border-[#F7F3EA]/15 text-[#C9D6CD] cursor-pointer"
          >
            My Desk
          </button>
          <div className="pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onEnquire();
              }}
              className="w-full py-3 bg-[#F7F3EA] text-[#163828] text-[14px] font-semibold cursor-pointer"
            >
              Enquire
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
