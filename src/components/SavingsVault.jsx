import React from 'react';
import { Vault, History, Plus, RotateCcw } from 'lucide-react';

export function SavingsVault({ savingsVault, history, streak, points, shieldsUsedTotal, onAddDemoPoints, onResetAll }) {
  const bestStreak = history.reduce((max, d) => Math.max(max, d.dayNumber), streak);
  const totalPtsEarned = history.reduce((sum, d) => sum + (d.pointsEarned || 0), points);

  return (
    <div class="space-y-4">
      {/* Vault Hero Card */}
      <section class="glass-card rounded-2xl p-5 shadow-cyber-card border-emerald-500/40 relative overflow-hidden space-y-3">
        <div class="absolute -top-12 -right-12 w-40 h-40 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none"></div>

        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <Vault class="w-5 h-5 text-emerald-400" />
            <h2 class="font-heading font-extrabold text-base text-slate-100">Savings Vault</h2>
          </div>
          <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            Banked Balance
          </span>
        </div>

        <div class="text-center py-3 bg-slate-950/80 rounded-xl border border-slate-800 shadow-inner">
          <span class="text-xs uppercase font-bold tracking-widest text-slate-400 block mb-1">Total Unspent Rupees Saved</span>
          <div class="font-heading font-extrabold text-3xl text-emerald-400 shadow-emerald-glow tracking-tight">
            ₹{savingsVault.toLocaleString('en-IN')}
          </div>
          <p class="text-[11px] text-slate-400 mt-1">Accumulated from successful daily quests</p>
        </div>
      </section>

      {/* Quest Performance Metrics */}
      <section class="glass-card rounded-2xl p-4 shadow-cyber-card space-y-3">
        <h3 class="font-heading font-bold text-xs uppercase tracking-wider text-slate-400">Lifetime Accomplishments</h3>

        <div class="grid grid-cols-2 gap-2 text-center">
          <div class="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
            <span class="text-[10px] uppercase text-slate-400 font-semibold">Total Days Tracked</span>
            <div class="font-heading font-extrabold text-base text-slate-200">{history.length}</div>
          </div>
          <div class="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
            <span class="text-[10px] uppercase text-slate-400 font-semibold">Highest Streak</span>
            <div class="font-heading font-extrabold text-base text-amber-300">{Math.max(bestStreak, streak)} Days</div>
          </div>
          <div class="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
            <span class="text-[10px] uppercase text-slate-400 font-semibold">Total Points Earned</span>
            <div class="font-heading font-extrabold text-base text-yellow-400">{totalPtsEarned.toLocaleString('en-IN')}</div>
          </div>
          <div class="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
            <span class="text-[10px] uppercase text-slate-400 font-semibold">Shields Used</span>
            <div class="font-heading font-extrabold text-base text-cyan-400">{shieldsUsedTotal}</div>
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section class="glass-card rounded-2xl p-4 shadow-cyber-card space-y-3">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-1.5">
            <History class="w-4 h-4 text-slate-400" />
            <h3 class="font-heading font-bold text-sm text-slate-200">Quest History Log</h3>
          </div>
        </div>

        <div class="space-y-2 max-h-64 overflow-y-auto pr-1">
          {history.length === 0 ? (
            <div class="text-center py-6 text-slate-500">
              <History class="w-6 h-6 mx-auto mb-1 opacity-40" />
              <p class="text-xs font-semibold">No quest history yet.</p>
              <p class="text-[10px]">Complete your first day to record history!</p>
            </div>
          ) : (
            history.map((h, idx) => (
              <div key={idx} class="bg-slate-950/70 rounded-xl p-3 border border-slate-800 space-y-1.5">
                <div class="flex items-center justify-between">
                  <span class="font-heading font-extrabold text-xs text-slate-200">Day {h.dayNumber} • {h.date}</span>
                  {h.status === 'success' ? (
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      🟢 Victory (+₹{h.saved.toLocaleString('en-IN')})
                    </span>
                  ) : h.status === 'shielded' ? (
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                      🛡️ Shield Saved
                    </span>
                  ) : (
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                      🔴 Overbudget
                    </span>
                  )}
                </div>
                <div class="flex justify-between text-[11px] text-slate-400">
                  <span>Target: ₹{h.target} | Spent: <strong class={h.spent > h.target ? 'text-rose-400' : 'text-slate-200'}>₹{h.spent}</strong></span>
                  <span class="text-amber-400 font-bold">+{h.pointsEarned || 0} PTS</span>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Dev / Test Controls */}
      <section class="glass-card rounded-2xl p-4 shadow-cyber-card space-y-3">
        <h4 class="font-heading font-bold text-xs uppercase tracking-wider text-slate-400">Developer / Testing Options</h4>
        <div class="grid grid-cols-2 gap-2">
          <button
            onClick={onAddDemoPoints}
            class="py-2 px-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-bold flex items-center justify-center gap-1 active:scale-95 transition-transform"
          >
            <Plus class="w-3.5 h-3.5" /> +500 Demo PTS
          </button>
          <button
            onClick={onResetAll}
            class="py-2 px-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-bold flex items-center justify-center gap-1 active:scale-95 transition-transform"
          >
            <RotateCcw class="w-3.5 h-3.5" /> Reset All Data
          </button>
        </div>
      </section>
    </div>
  );
}
