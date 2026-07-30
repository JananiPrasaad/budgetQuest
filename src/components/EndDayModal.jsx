import React from 'react';
import { Trophy, Shield, ShieldCheck, Skull, AlertTriangle, Coins } from 'lucide-react';
import { SoundFX } from '../services/soundFx';
import confetti from 'canvas-confetti';

export function EndDayModal({ isOpen, onClose, onConfirm, dailyBudget, expenses, streak, multiplier, shields }) {
  if (!isOpen) return null;

  const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);
  const isSuccess = totalSpent <= dailyBudget;

  if (isSuccess) {
    SoundFX.playVictory();
    confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
  } else if (shields > 0) {
    SoundFX.playShield();
  } else {
    SoundFX.playDefeat();
  }

  const unspent = dailyBudget - totalSpent;
  const ptsEarned = Math.round(100 * multiplier);
  const overAmount = totalSpent - dailyBudget;

  return (
    <div class="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
      <div class="glass-card w-full max-w-sm rounded-2xl p-5 border-slate-700 shadow-2xl space-y-4 text-center">
        
        {/* Header Icon */}
        <div class={`w-16 h-16 rounded-full mx-auto flex items-center justify-center shadow-lg ${
          isSuccess
            ? 'shadow-emerald-glow bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
            : shields > 0
            ? 'shadow-cyan-glow bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 animate-shield-pulse'
            : 'shadow-rose-glow bg-rose-500/20 text-rose-400 border border-rose-500/40'
        }`}>
          {isSuccess ? (
            <Trophy class="w-8 h-8" />
          ) : shields > 0 ? (
            <Shield class="w-8 h-8 fill-cyan-400/30" />
          ) : (
            <Skull class="w-8 h-8" />
          )}
        </div>

        <div>
          <h3 class={`font-heading font-extrabold text-xl ${
            isSuccess ? 'text-emerald-400' : shields > 0 ? 'text-cyan-400' : 'text-rose-400'
          }`}>
            {isSuccess ? 'VICTORY! Quest Accomplished' : shields > 0 ? 'SHIELD ACTIVE! STREAK SAVED' : 'Overbudget! Quest Failed'}
          </h3>
          <p class="text-xs text-slate-300 mt-1">
            {isSuccess
              ? `You stayed within your ₹${dailyBudget} limit!`
              : shields > 0
              ? 'Auto-consumed 1 Freeze Shield to protect your streak!'
              : `You spent ₹${overAmount} over your daily target limit.`}
          </p>
        </div>

        {/* Financial Breakdown */}
        <div class="bg-slate-950/80 rounded-xl p-3 border border-slate-800 space-y-2 text-xs">
          <div class="flex justify-between border-b border-slate-800 pb-1.5">
            <span class="text-slate-400">Target Budget:</span>
            <span class="font-bold text-slate-200">₹{dailyBudget.toLocaleString('en-IN')}</span>
          </div>
          <div class="flex justify-between border-b border-slate-800 pb-1.5">
            <span class="text-slate-400">Total Spent Today:</span>
            <span class="font-bold text-rose-400">₹{totalSpent.toLocaleString('en-IN')}</span>
          </div>
          <div class="flex justify-between pt-0.5">
            <span class="text-slate-400">Banked to Vault:</span>
            <span class={`font-extrabold ${isSuccess ? 'text-emerald-400' : 'text-rose-400'}`}>
              {isSuccess ? `+₹${unspent.toLocaleString('en-IN')}` : `₹0 (Overby ₹${overAmount})`}
            </span>
          </div>
        </div>

        {/* Rewards Banner */}
        <div class={`rounded-xl p-3 border text-center space-y-1 ${
          isSuccess
            ? 'bg-gradient-to-r from-amber-500/20 via-yellow-500/10 to-amber-500/20 border-amber-500/40'
            : shields > 0
            ? 'bg-gradient-to-r from-cyan-500/20 via-sky-500/10 to-cyan-500/20 border-cyan-500/40'
            : 'bg-gradient-to-r from-rose-500/20 via-red-500/10 to-rose-500/20 border-rose-500/40'
        }`}>
          {isSuccess ? (
            <>
              <div class="flex items-center justify-center gap-1.5 text-xs font-bold text-amber-300">
                <Coins class="w-4 h-4 text-yellow-400" />
                <span>+{ptsEarned} Gold Points Earned!</span>
              </div>
              <p class="text-[10px] text-slate-300">Base 100 PTS × {multiplier}x Multiplier</p>
              <div class="text-[10px] font-semibold text-emerald-300 mt-1">🔥 Streak Extended to {streak + 1} Days!</div>
            </>
          ) : shields > 0 ? (
            <>
              <div class="flex items-center justify-center gap-1 text-xs font-bold text-cyan-300">
                <ShieldCheck class="w-4 h-4 text-cyan-400" />
                <span>Freeze Shield Consumed (1 Left)</span>
              </div>
              <p class="text-[10px] text-slate-300">Active Streak ({streak} Days) &amp; {multiplier}x Multiplier Preserved!</p>
            </>
          ) : (
            <>
              <div class="flex items-center justify-center gap-1 text-xs font-bold text-rose-300">
                <AlertTriangle class="w-4 h-4 text-rose-400" />
                <span>Streak &amp; Multiplier Reset</span>
              </div>
              <p class="text-[10px] text-slate-300">Streak dropped to 0 Days • Multiplier reset to 1.0x</p>
            </>
          )}
        </div>

        <button
          onClick={onConfirm}
          class="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-heading font-extrabold text-sm tracking-wide shadow-emerald-glow active:scale-95 transition-all"
        >
          START NEXT DAY &rarr;
        </button>
      </div>
    </div>
  );
}
