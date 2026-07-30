import React from 'react';
import { Volume2, VolumeX, ShieldCheck } from 'lucide-react';

export function Header({ currentDay, userLevel, soundEnabled, onToggleSound }) {
  const currentDateStr = new Date().toLocaleDateString([], { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <header class="sticky top-0 z-40 bg-quest-bg/90 backdrop-blur-md border-b border-quest-border/80 px-4 py-3">
      <div class="max-w-md mx-auto flex items-center justify-between">
        {/* App Brand */}
        <div class="flex items-center gap-2.5">
          <div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-yellow-300 p-0.5 shadow-gold-glow flex items-center justify-center">
            <div class="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <span class="text-amber-400 font-heading font-extrabold text-lg">₹</span>
            </div>
          </div>
          <div>
            <div class="flex items-center gap-1.5">
              <h1 class="font-heading font-extrabold text-base tracking-wide bg-gradient-to-r from-amber-300 via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                BudgetQuest
              </h1>
              <span class="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                India
              </span>
            </div>
            <p class="text-[10px] text-slate-400 font-medium">Day {currentDay} • {currentDateStr}</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div class="flex items-center gap-2">
          {/* Sound Toggle */}
          <button
            onClick={onToggleSound}
            class="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 active:scale-95 transition-transform"
            title="Toggle Sound"
          >
            {soundEnabled ? (
              <Volume2 class="w-4 h-4 text-emerald-400" />
            ) : (
              <VolumeX class="w-4 h-4 text-slate-500" />
            )}
          </button>

          {/* Player Level Badge */}
          <div class="px-2.5 py-1 rounded-xl bg-slate-900 border border-amber-500/40 flex items-center gap-1.5 shadow-sm">
            <ShieldCheck class="w-3.5 h-3.5 text-amber-400" />
            <span class="text-xs font-bold text-amber-300 font-heading">Lvl {userLevel}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
