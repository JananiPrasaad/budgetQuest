import React from 'react';
import { Flame, Coins, Shield } from 'lucide-react';

export function HeroStats({ streak, multiplier, points, shields, xp, onNavigateToShop }) {
  const currentLvlXP = xp % 300;
  const xpPercent = Math.min(100, Math.round((currentLvlXP / 300) * 100));

  return (
    <section class="glass-card rounded-2xl p-3.5 shadow-cyber-card relative overflow-hidden">
      {/* Background Glows */}
      <div class="absolute -top-12 -right-12 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none"></div>
      <div class="absolute -bottom-12 -left-12 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none"></div>

      <div class="grid grid-cols-3 gap-2 text-center">
        {/* Streak Card */}
        <div class="bg-slate-950/60 rounded-xl p-2 border border-slate-800/80 flex flex-col items-center justify-center">
          <div class="flex items-center gap-1 text-amber-400 mb-0.5">
            <Flame class="w-4 h-4 text-amber-500 fill-amber-500 animate-pulse" />
            <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Streak</span>
          </div>
          <div class="flex items-baseline gap-1">
            <span class="font-heading font-extrabold text-lg text-amber-300">{streak}</span>
            <span class="text-[10px] font-semibold text-slate-400">Days</span>
          </div>
          <div class="mt-1 px-1.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-[10px] font-bold text-amber-400">
            {multiplier}x Multi
          </div>
        </div>

        {/* Gold Points Card */}
        <div class="bg-slate-950/60 rounded-xl p-2 border border-slate-800/80 flex flex-col items-center justify-center">
          <div class="flex items-center gap-1 text-yellow-400 mb-0.5">
            <Coins class="w-4 h-4 text-yellow-400" />
            <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Points</span>
          </div>
          <span class="font-heading font-extrabold text-lg text-yellow-300 tracking-tight">
            {points.toLocaleString('en-IN')}
          </span>
          <span class="text-[10px] text-slate-400 font-medium mt-0.5">500 = 🛡️ Shield</span>
        </div>

        {/* Freeze Shield Inventory Card */}
        <div
          onClick={onNavigateToShop}
          class="bg-slate-950/60 rounded-xl p-2 border border-cyan-500/30 flex flex-col items-center justify-center cursor-pointer active:scale-95 transition-transform group"
        >
          <div class="flex items-center gap-1 text-cyan-400 mb-0.5">
            <Shield class="w-4 h-4 text-cyan-400 fill-cyan-500/20 group-hover:scale-110 transition-transform" />
            <span class="text-[10px] font-bold uppercase tracking-wider text-cyan-300">Shields</span>
          </div>
          <div class="flex items-center gap-1 my-0.5">
            {[0, 1].map(index => (
              <Shield
                key={index}
                class={`w-3.5 h-3.5 ${
                  index < shields ? 'text-cyan-400 fill-cyan-400' : 'text-slate-700'
                }`}
              />
            ))}
          </div>
          <span class="text-[10px] font-semibold text-cyan-400 group-hover:underline">Shop &rarr;</span>
        </div>
      </div>

      {/* XP Progress Bar */}
      <div class="mt-3 pt-2.5 border-t border-slate-800/60 flex items-center gap-2">
        <span class="text-[10px] font-bold text-slate-400 uppercase">XP</span>
        <div class="flex-1 h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
          <div
            class="h-full bg-gradient-to-r from-amber-500 via-yellow-400 to-emerald-400 transition-all duration-500"
            style={{ width: `${xpPercent}%` }}
          ></div>
        </div>
        <span class="text-[10px] font-semibold text-slate-300">{currentLvlXP} / 300 XP</span>
      </div>
    </section>
  );
}
