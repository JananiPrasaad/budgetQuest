import React, { useState } from 'react';
import { Target, Edit3, X } from 'lucide-react';

export function BudgetGauge({ dailyBudget, totalSpent, onUpdateTarget }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [targetInput, setTargetInput] = useState(dailyBudget);

  const remaining = dailyBudget - totalSpent;
  const pctSpent = Math.min(100, Math.round((totalSpent / dailyBudget) * 100));

  let gaugeColor = "bg-gradient-to-r from-emerald-500 to-emerald-400 shadow-emerald-glow";
  let statusText = "Safe Zone";
  let statusClass = "text-emerald-400 font-bold";

  if (pctSpent >= 75 && pctSpent <= 100) {
    gaugeColor = "bg-gradient-to-r from-amber-500 to-yellow-400 shadow-gold-glow";
    statusText = "Caution";
    statusClass = "text-amber-400 font-bold";
  } else if (pctSpent > 100) {
    gaugeColor = "bg-gradient-to-r from-rose-500 to-red-600 shadow-rose-glow";
    statusText = "OVERBUDGET!";
    statusClass = "text-rose-400 font-bold animate-pulse";
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (targetInput >= 50) {
      onUpdateTarget(targetInput);
      setModalOpen(false);
    }
  };

  return (
    <>
      <section class="glass-card rounded-2xl p-4 shadow-cyber-card space-y-3 relative overflow-hidden">
        <div class="flex items-center justify-between">
          <div>
            <div class="flex items-center gap-1.5">
              <Target class="w-4 h-4 text-emerald-400" />
              <h2 class="font-heading font-bold text-sm tracking-wide text-slate-200">Daily Quest Limit</h2>
            </div>
            <p class="text-[11px] text-slate-400">Log expenses &amp; keep remaining balance &gt; ₹0</p>
          </div>
          <button
            onClick={() => { setTargetInput(dailyBudget); setModalOpen(true); }}
            class="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-xs text-emerald-400 font-semibold flex items-center gap-1 active:scale-95 transition-transform"
          >
            <Edit3 class="w-3 h-3" /> Edit
          </button>
        </div>

        {/* Display Grid */}
        <div class="grid grid-cols-3 gap-2 bg-slate-950/70 rounded-xl p-3 border border-slate-800 text-center">
          <div>
            <span class="text-[10px] uppercase font-bold text-slate-400">Target</span>
            <div class="font-heading font-extrabold text-base text-slate-200">
              ₹{dailyBudget.toLocaleString('en-IN')}
            </div>
          </div>
          <div>
            <span class="text-[10px] uppercase font-bold text-slate-400">Spent</span>
            <div class="font-heading font-extrabold text-base text-rose-400">
              ₹{totalSpent.toLocaleString('en-IN')}
            </div>
          </div>
          <div>
            <span class="text-[10px] uppercase font-bold text-slate-400">Remaining</span>
            <div class={`font-heading font-extrabold text-base ${remaining >= 0 ? 'text-emerald-400' : 'text-rose-400 animate-pulse'}`}>
              {remaining >= 0 ? `₹${remaining.toLocaleString('en-IN')}` : `-₹${Math.abs(remaining).toLocaleString('en-IN')}`}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div class="space-y-1.5">
          <div class="flex justify-between text-[11px] font-semibold">
            <span class="text-slate-400">{pctSpent}% Spent</span>
            <span class={statusClass}>{statusText}</span>
          </div>
          <div class="h-3.5 bg-slate-950 rounded-full p-0.5 border border-slate-800 overflow-hidden relative">
            <div
              class={`h-full rounded-full transition-all duration-300 ${gaugeColor}`}
              style={{ width: `${pctSpent}%` }}
            ></div>
          </div>
        </div>
      </section>

      {/* Edit Target Modal */}
      {modalOpen && (
        <div class="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div class="glass-card w-full max-w-sm rounded-2xl p-5 border-slate-700 shadow-2xl space-y-4">
            <div class="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 class="font-heading font-extrabold text-base text-slate-100 flex items-center gap-2">
                <Target class="w-5 h-5 text-emerald-400" /> Set Daily Quest Target
              </h3>
              <button onClick={() => setModalOpen(false)} class="text-slate-400 hover:text-slate-200">
                <X class="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} class="space-y-3">
              <div>
                <label class="block text-xs font-bold text-slate-300 uppercase mb-1">Daily Limit (Rupees)</label>
                <div class="relative">
                  <span class="absolute left-3 top-2.5 text-slate-400 font-bold">₹</span>
                  <input
                    type="number"
                    required
                    min="50"
                    step="50"
                    value={targetInput}
                    onChange={(e) => setTargetInput(e.target.value)}
                    class="w-full bg-slate-950 border border-slate-800 rounded-xl pl-7 pr-3 py-2.5 text-sm font-bold text-slate-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <p class="text-[10px] text-slate-400 mt-1">Recommended daily target: ₹300 - ₹1,000</p>
              </div>

              <div class="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  class="flex-1 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  class="flex-1 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-heading font-extrabold text-xs tracking-wide shadow-emerald-glow"
                >
                  Save Target
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
