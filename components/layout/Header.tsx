"use client";

import React from "react";
import Link from "next/link";
import { Zap, Volume2, VolumeX, User, LogOut, Flame, Home, Sparkles, Trophy, Compass } from "lucide-react";
import { useSoundToggle } from "@/hooks/shared/use-sound-toggle";
import { useSession } from "@/hooks/shared/use-session";
import { signOut } from "@/lib/actions/auth";
import { Button } from "@heizdoobert/quickquiz-ui";

interface HeaderProps {
  onOpenProfile?: () => void;
  streak?: number;
}

export default function Header({ onOpenProfile, streak = 0 }: HeaderProps) {
  const { isMuted, handleToggleSound } = useSoundToggle();
  const { account, requireSignIn, clearSession } = useSession();

  const handleSignOut = async () => {
    await signOut();
    clearSession();
  };

  const navItems = [
    { label: "Trang Chủ", href: "/", icon: Home },
    { label: "Chủ Đề", href: "/topics", icon: Sparkles },
    { label: "Xếp Hạng", href: "/#leaderboard", icon: Trophy },
    { label: "RCM", href: "/rcm", icon: Compass },
  ];

  return (
    <header className="glass bg-cyber-violet/85 backdrop-blur-xl border-b border-cyber-border sticky top-0 z-30 shadow-lg px-3 sm:px-6 py-2.5 transition-all">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 sm:gap-4">
        {/* Brand Logo with Vivid Orange Gradient */}
        <Link
          href="/"
          className="flex items-center gap-2.5 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-orange rounded-xl group transition-transform active:scale-95"
          aria-label="Quick Quiz Home"
        >
          <div className="shrink-0 p-1.5 sm:p-2 rounded-xl bg-linear-to-br from-bright-orange/20 via-vivid-orange/15 to-transparent border border-vivid-orange/50 text-bright-orange shadow-[0_0_12px_rgba(255,107,0,0.3)] group-hover:scale-105 transition-transform">
            <Zap className="w-4 h-4 sm:w-5 sm:h-5 fill-bright-orange text-bright-orange animate-pulse" />
          </div>
          <div className="flex flex-col">
            <span className="font-russo font-black tracking-wider text-lg sm:text-2xl bg-linear-to-r from-bright-orange via-vivid-orange to-deep-orange bg-clip-text text-transparent">
              Quick Quiz
            </span>
          </div>
        </Link>

        {/* Navigation Pills (Mobile & Desktop) */}
        <nav
          className="order-3 md:order-2 w-full md:w-auto flex items-center justify-center gap-1 sm:gap-1.5 py-1 px-1.5 rounded-full bg-cyber-violet-light/50 border border-cyber-border/70 overflow-x-auto no-scrollbar shadow-inner"
          aria-label="Chuyển hướng chính"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-heading font-bold text-slate-300 hover:text-white hover:bg-cyber-violet transition-all whitespace-nowrap active:scale-95 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-bright-orange"
              >
                <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-bright-orange shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Section: Streak Indicator & Controls */}
        <div className="order-2 md:order-3 flex shrink-0 items-center gap-2 sm:gap-3">
          {/* Streak Indicator Pill */}
          <div
            className={`flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full border transition-all ${
              streak >= 3
                ? "bg-vivid-orange/15 border-vivid-orange shadow-[0_0_12px_rgba(255,107,0,0.4)]"
                : "bg-cyber-violet-light/60 border-cyber-border text-slate-300 hover:border-vivid-orange/40"
            }`}
            title={`Chuỗi thắng hiện tại: ${streak}`}
            aria-label={`Chuỗi thắng: ${streak}`}
          >
            <Flame
              className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                streak >= 3 ? "text-bright-orange fill-bright-orange animate-bounce" : "text-pop-coral"
              }`}
            />
            <span className="font-heading font-black text-xs sm:text-sm text-crypto-gold">
              {streak}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 hidden sm:inline">
              Streak
            </span>
          </div>

          {/* Sound FX Toggle Button */}
          <button
            type="button"
            onClick={handleToggleSound}
            className={`p-1.5 sm:p-2 rounded-xl border transition-all cursor-pointer active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-orange ${
              isMuted
                ? "bg-cyber-violet-light/50 border-cyber-border text-slate-500 hover:text-slate-300"
                : "bg-cyber-violet-light border-vivid-orange/50 text-bright-orange hover:border-vivid-orange shadow-[0_0_8px_rgba(255,107,0,0.2)]"
            }`}
            title={isMuted ? "Bật âm thanh" : "Tắt âm thanh"}
            aria-label={isMuted ? "Unmute Sound Effects" : "Mute Sound Effects"}
          >
            {isMuted ? (
              <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            )}
          </button>

          {/* Profile Button */}
          {account && onOpenProfile && (
            <button
              type="button"
              onClick={onOpenProfile}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-cyber-violet-light hover:bg-cyber-violet-light active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-orange border border-cyber-border text-slate-200 hover:text-white font-bold font-heading text-xs transition-all shadow-sm hover:scale-105 cursor-pointer"
              aria-label="Player Profile"
            >
              <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-bright-orange" />
              <span className="hidden sm:inline">Profile</span>
            </button>
          )}

          {/* Sign In / Sign Out Button */}
          {account ? (
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-cyber-violet-light hover:bg-cyber-violet-light active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-orange border border-cyber-border text-slate-200 hover:text-white font-bold font-heading text-xs transition-all shadow-sm hover:scale-105 cursor-pointer"
              aria-label="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Đăng Xuất</span>
            </button>
          ) : (
            <Button
              variant="primary"
              size="sm"
              onClick={() => void requireSignIn()}
              className="shadow-md shadow-vivid-orange/30 font-heading font-black text-xs sm:text-sm px-3 sm:px-4 py-1.5"
            >
              Đăng Nhập
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
