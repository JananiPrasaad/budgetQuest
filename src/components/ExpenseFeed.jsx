import React from 'react';
import { ListChecks, Trash2, Sparkles } from 'lucide-react';

export function ExpenseFeed({ expenses, onDelete }) {
  return (
    <section class="glass-card rounded-2xl p-4 shadow-cyber-card space-y-3">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-1.5">
          <ListChecks class="w-4 h-4 text-cyan-400" />
          <h3 class="font-heading font-bold text-sm text-slate-200">Today's Expense Feed</h3>
        </div>
        <span class="text-[11px] font-semibold text-slate-400">{expenses.length} items</span>
      </div>

      <div class="space-y-2 max-h-56 overflow-y-auto pr-1">
        {expenses.length === 0 ? (
          <div class="text-center py-6 text-slate-500">
            <Sparkles class="w-6 h-6 mx-auto mb-1 opacity-40" />
            <p class="text-xs font-semibold">No expenses logged today.</p>
            <p class="text-[10px]">Tap a category above for instant logging!</p>
          </div>
        ) : (
          expenses.map(item => (
            <div
              key={item.id}
              class="bg-slate-950/70 rounded-xl p-2.5 border border-slate-800 flex items-center justify-between group hover:border-slate-700 transition-colors"
            >
              <div class="flex items-center gap-2.5">
                <span class="text-lg bg-slate-900 w-8 h-8 rounded-lg flex items-center justify-center border border-slate-800">
                  {item.emoji || '🛒'}
                </span>
                <div>
                  <h4 class="text-xs font-bold text-slate-200 line-clamp-1">{item.title}</h4>
                  <span class="text-[10px] text-slate-400 font-medium">{item.timestamp}</span>
                </div>
              </div>
              <div class="flex items-center gap-2">
                <span class="font-heading font-extrabold text-sm text-amber-300">
                  ₹{item.amount.toLocaleString('en-IN')}
                </span>
                <button
                  onClick={() => onDelete(item.id)}
                  class="text-slate-500 hover:text-rose-400 p-1 active:scale-95 transition-transform"
                  title="Delete"
                >
                  <Trash2 class="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
