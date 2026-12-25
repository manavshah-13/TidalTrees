import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { LogOut, Menu, X, Plus, TreePine } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { BioButton } from '../ui/BioButton';

interface NavbarProps {
  onOpenReportModal: () => void;
  onOpenAuthModal: () => void;
}

const NAV_ITEMS = [
  { to: '/', label: 'Overview' },
  { to: '/map', label: 'Map' },
  { to: '/ai-validation', label: 'AI Analysis' },
  { to: '/community', label: 'Community' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onOpenReportModal,
  onOpenAuthModal,
}) => {
  const { user, isAuthenticated, logout } = useAuthStore();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e2e5e3] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <NavLink
            to="/"
            className="flex items-center gap-2 text-[#0f1419] no-underline"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#0d6e4f] text-white">
              <TreePine className="h-4 w-4" />
            </span>
            <span className="text-[15px] font-semibold tracking-tight">TidalTrees</span>
          </NavLink>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
            {NAV_ITEMS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `rounded-md px-3 py-1.5 text-[13px] font-medium no-underline transition-colors ${
                    isActive
                      ? 'bg-[#f1f3f2] text-[#0f1419]'
                      : 'text-[#4a5552] hover:bg-[#f5f6f5] hover:text-[#0f1419]'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          {isAuthenticated && user ? (
            <div className="hidden sm:flex items-center gap-2 rounded-md border border-[#e2e5e3] bg-[#f5f6f5] pl-2.5 pr-1 py-1 text-xs">
              <span className="font-medium text-[#0f1419] max-w-[120px] truncate">
                {user.username}
              </span>
              <span className="font-mono-data text-[#0d6e4f]">{user.points} pts</span>
              <button
                type="button"
                onClick={logout}
                title="Sign out"
                aria-label="Sign out"
                className="flex h-6 w-6 items-center justify-center rounded text-[#4a5552] hover:bg-white hover:text-[#0f1419] cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuthModal}
              className="hidden sm:inline rounded-md px-3 py-1.5 text-[13px] font-medium text-[#4a5552] hover:bg-[#f5f6f5] hover:text-[#0f1419] cursor-pointer"
            >
              Sign in
            </button>
          )}

          <BioButton
            size="sm"
            onClick={onOpenReportModal}
            leftIcon={<Plus className="h-3.5 w-3.5" />}
            className="hidden sm:inline-flex"
          >
            Report incident
          </BioButton>

          <button
            type="button"
            onClick={() => setDrawerOpen((v) => !v)}
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-md border border-[#e2e5e3] text-[#0f1419] cursor-pointer"
          >
            {drawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {drawerOpen && (
        <div className="lg:hidden border-t border-[#e2e5e3] bg-white px-4 pb-4 pt-2">
          <div className="flex flex-col">
            {NAV_ITEMS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={() => setDrawerOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2.5 text-sm font-medium no-underline ${
                    isActive ? 'bg-[#f1f3f2] text-[#0f1419]' : 'text-[#4a5552]'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>
          <div className="mt-3 flex flex-col gap-2">
            <BioButton
              onClick={() => {
                setDrawerOpen(false);
                onOpenReportModal();
              }}
              className="w-full"
            >
              Report incident
            </BioButton>
            {!isAuthenticated && (
              <BioButton
                variant="secondary"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenAuthModal();
                }}
                className="w-full"
              >
                Sign in
              </BioButton>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
