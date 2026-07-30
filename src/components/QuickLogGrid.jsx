import React, { useState } from 'react';
import { Zap, PlusCircle, X } from 'lucide-react';

const PRESET_CATEGORIES = [
  { name: 'Food', amount: 150, emoji: '🍛' },
  { name: 'Chai', amount: 20, emoji: '☕' },
  { name: 'Auto', amount: 80, emoji: '🛺' },
  { name: 'Movies', amount: 250, emoji: '🍿' },
  { name: 'Kirana', amount: 200, emoji: '🛒' },
  { name: 'Snacks', amount: 50, emoji: '🥤' },
  { name: 'Recharge', amount: 199, emoji: '⚡' },
  { name: 'Petrol', amount: 100, emoji: '🛢️' },
];

export function QuickLogGrid({ onQuickLog }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [emoji, setEmoji] = useState('🛒');

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (title.trim() && amount > 0) {
      onQuickLog(`${title.trim()} ${emoji}`, amount, emoji);
      setTitle('');
      setAmount('');
      setEmoji('🛒');
      setModalOpen(false);
    }
  };

  return (
    <>
      <section class="glass-card rounded-2xl p-4 shadow-cyber-card space-y-3">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-1.5">
            <Zap class="w-4 h-4 text-amber-400 fill-amber-400/30" />
            <h3 class="font-heading font-bold text-sm text-slate-200">Single-Tap Quick Log</h3>
          </div>
          <span class="text-[10px] text-amber-400 font-medium">Tap = Instant Log</span>
        </div>

        {/* Preset Buttons Grid */}
        <div class="grid grid-cols-4 gap-2">
          {PRESET_CATEGORIES.map((item, idx) => (
            <button
              key={idx}
              onClick={() => onQuickLog(`${item.name} ${item.emoji}`, item.amount, item.emoji)}
              class="glass-card-interactive rounded-xl p-2.5 flex flex-col items-center justify-center text-center border-slate-800/80 hover:border-amber-500/40 group"
            >
              <span class="text-xl mb-1 transform group-hover:scale-110 transition-transform">
                {item.emoji}
              </span>
              <span class="text-[11px] font-bold text-slate-200 line-clamp-1">{item.name}</span>
              <span class="text-[10px] font-extrabold text-amber-400">₹{item.amount}</span>
            </button>
          ))}
        </div>

        {/* Custom Log Action Button */}
        <button
          onClick={() => setModalOpen(true)}
          class="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800/90 border border-slate-700/80 text-xs font-bold text-slate-200 flex items-center justify-center gap-2 active:scale-95 transition-all shadow-sm"
        >
          <PlusCircle class="w-4 h-4 text-emerald-400" />
          <span>Add Custom Expense</span>
        </button>
      </section>

      {/* Custom Expense Modal */}
      {modalOpen && (
        <div class="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div class="glass-card w-full max-w-sm rounded-2xl p-5 border-slate-700 shadow-2xl space-y-4">
            <div class="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 class="font-heading font-extrabold text-base text-slate-100 flex items-center gap-2">
                <PlusCircle class="w-5 h-5 text-emerald-400" /> Log Custom Expense
              </h3>
              <button onClick={() => setModalOpen(false)} class="text-slate-400 hover:text-slate-200">
                <X class="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCustomSubmit} class="space-y-3">
              <div>
                <label class="block text-xs font-bold text-slate-300 uppercase mb-1">Expense Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Swiggy / Metro / Gym"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  class="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-300 uppercase mb-1">Amount (₹)</label>
                <div class="relative">
                  <span class="absolute left-3 top-2.5 text-slate-400 font-bold">₹</span>
                  <input
                    type="number"
                    required
                    min="1"
                    step="1"
                    placeholder="250"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    class="w-full bg-slate-950 border border-slate-800 rounded-xl pl-7 pr-3 py-2.5 text-sm font-bold text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-300 uppercase mb-1">Category Emoji</label>
                <div class="flex gap-2">
                  {['🛒', '🍛', '🛺', '☕', '🛍️'].map(e => (
                    <button
                      key={e}
                      type="button"
                      onClick={() => setEmoji(e)}
                      class={`p-2 bg-slate-950 border rounded-lg text-lg ${
                        emoji === e ? 'border-emerald-500 bg-emerald-500/20' : 'border-slate-800'
                      }`}
                    >
                      {e}
                    </button>
                  ))}
                </div>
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
                  Log Expense
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
