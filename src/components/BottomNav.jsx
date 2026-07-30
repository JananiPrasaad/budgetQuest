import React from 'react';
import { Sword, Shield, Vault } from 'lucide-react';

export function BottomNav({ activeTab, onTabSwitch }) {
  const tabs = [
    { id: 'quest', label: "Today's Quest", icon: Sword, accent: 'amber' },
    { id: 'shop', label: 'Item Shop', icon: Shield, accent: 'cyan' },
    { id: 'vault', label: 'Savings Vault', icon: Vault, accent: 'emerald' },
  ];

  return (
    <nav class="fixed bottom-0 left-0 right-0 z-40 bg-quest-bg/95 backdrop-blur-lg border-t border-quest-border/90 py-2 px-4">
      <div class="max-w-md mx-auto grid grid-cols-3 gap-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          let btnStyle = "text-slate-400 hover:text-slate-200";
          if (isActive) {
            if (tab.id === 'quest') btnStyle = "text-amber-400 bg-amber-500/10 border border-amber-500/30";
            if (tab.id === 'shop') btnStyle = "text-cyan-400 bg-cyan-500/10 border border-cyan-500/30";
            if (tab.id === 'vault') btnStyle = "text-emerald-400 bg-emerald-500/10 border border-emerald-500/30";
          }

          return (
            <button
              key={tab.id}
              onClick={() => onTabSwitch(tab.id)}
              class={`flex flex-col items-center justify-center py-1.5 rounded-xl transition-all ${btnStyle}`}
            >
              <Icon class="w-5 h-5 mb-0.5" />
              <span class="text-[10px] font-bold tracking-tight">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
