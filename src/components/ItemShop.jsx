import React from 'react';
import { Store, Coins, Shield, Sparkles, ShoppingCart, Lock, ShieldOff, FlaskConical, Scroll } from 'lucide-react';

export function ItemShop({ points, shields, onBuyShield, onBuyXpElixir }) {
  const isShieldMax = shields >= 2;
  const isShieldDisabled = isShieldMax || points < 500;

  return (
    <div class="space-y-4">
      {/* Shop Banner */}
      <section class="glass-card rounded-2xl p-4 shadow-cyber-card relative overflow-hidden border-cyan-500/30">
        <div class="absolute -top-10 -right-10 w-36 h-36 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div class="flex items-center justify-between">
          <div>
            <div class="flex items-center gap-2">
              <Store class="w-5 h-5 text-cyan-400" />
              <h2 class="font-heading font-extrabold text-lg text-slate-100">Cyber Armoury</h2>
            </div>
            <p class="text-xs text-slate-400">Spend Gold Points to unlock streak protection &amp; power-ups</p>
          </div>
          <div class="px-3 py-1.5 rounded-xl bg-slate-950 border border-yellow-500/40 flex items-center gap-1.5 shadow-gold-glow">
            <Coins class="w-4 h-4 text-yellow-400" />
            <span class="font-heading font-bold text-sm text-yellow-300">
              {points.toLocaleString('en-IN')} PTS
            </span>
          </div>
        </div>
      </section>

      {/* Featured Item: Freeze Shield */}
      <section class="glass-card rounded-2xl p-5 shadow-cyber-card border-cyan-500/40 space-y-4 relative overflow-hidden shield-cyan-glow">
        <div class="flex flex-col items-center justify-center text-center pt-2">
          <div class="relative w-24 h-24 flex items-center justify-center mb-3">
            <div class="absolute inset-0 rounded-full bg-cyan-500/20 animate-ping opacity-30"></div>
            <div class="w-24 h-24 rounded-2xl bg-slate-950/80 border-2 border-cyan-400/80 shadow-cyan-glow flex items-center justify-center animate-shield-pulse">
              <Shield class="w-12 h-12 text-cyan-400 fill-cyan-400/20" />
            </div>
            <Sparkles class="w-5 h-5 text-cyan-300 absolute -top-1 -right-1 animate-bounce" />
          </div>

          <span class="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-0.5">Epic Defensive Item</span>
          <h3 class="font-heading font-extrabold text-xl text-slate-100">Freeze Shield</h3>
          <p class="text-xs text-slate-300 max-w-xs mt-1 leading-relaxed">
            Auto-activates when you click <strong class="text-emerald-400">"End Day"</strong> overbudget. Saves your active <strong class="text-amber-400">Streak</strong> and <strong class="text-amber-400">Multiplier</strong> from resetting to 0!
          </p>
        </div>

        {/* Inventory Slots */}
        <div class="bg-slate-950/80 rounded-xl p-3 border border-slate-800 space-y-2">
          <div class="flex justify-between text-xs font-bold">
            <span class="text-slate-400">Inventory Storage (Max 2):</span>
            <span class="text-cyan-400">{shields} / 2 Slots Filled</span>
          </div>
          <div class="grid grid-cols-2 gap-3">
            {[0, 1].map((slot) => (
              slot < shields ? (
                <div key={slot} class="bg-slate-900/90 rounded-lg p-2 border border-cyan-400/50 flex items-center gap-2 shadow-cyan-glow">
                  <Shield class="w-5 h-5 text-cyan-400 fill-cyan-400" />
                  <div>
                    <span class="text-[11px] font-bold text-cyan-300 block">Slot {slot + 1}: Active</span>
                    <span class="text-[9px] text-slate-400">Ready to protect</span>
                  </div>
                </div>
              ) : (
                <div key={slot} class="bg-slate-900/40 rounded-lg p-2 border border-slate-800/80 border-dashed flex items-center gap-2">
                  <ShieldOff class="w-5 h-5 text-slate-600" />
                  <div>
                    <span class="text-[11px] font-bold text-slate-500 block">Slot {slot + 1}: Empty</span>
                    <span class="text-[9px] text-slate-600">Buy below (500 PTS)</span>
                  </div>
                </div>
              )
            ))}
          </div>
        </div>

        {/* Buy Shield Button */}
        <button
          onClick={onBuyShield}
          disabled={isShieldDisabled}
          class="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-cyan-400 hover:from-cyan-400 hover:to-sky-300 text-slate-950 font-heading font-extrabold text-sm tracking-wide flex items-center justify-center gap-2 shadow-cyan-glow active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
        >
          {isShieldMax ? (
            <>
              <Lock class="w-4 h-4" />
              <span>INVENTORY STORAGE FULL (2/2)</span>
            </>
          ) : points < 500 ? (
            <>
              <Lock class="w-4 h-4" />
              <span>NEED 500 POINTS ({500 - points} MORE)</span>
            </>
          ) : (
            <>
              <ShoppingCart class="w-4 h-4" />
              <span>PURCHASE FREEZE SHIELD (500 PTS)</span>
            </>
          )}
        </button>
      </section>

      {/* Extra RPG Consumables */}
      <section class="glass-card rounded-2xl p-4 shadow-cyber-card space-y-3">
        <h4 class="font-heading font-bold text-xs uppercase tracking-wider text-slate-400">Extra RPG Consumables</h4>

        <div class="space-y-2">
          {/* XP Elixir */}
          <div class="bg-slate-950/60 rounded-xl p-3 border border-slate-800/80 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
                <FlaskConical class="w-5 h-5" />
              </div>
              <div>
                <h5 class="font-bold text-xs text-slate-200">Elixir of XP</h5>
                <p class="text-[10px] text-slate-400">+50 Bonus XP toward next level</p>
              </div>
            </div>
            <button
              onClick={onBuyXpElixir}
              class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-purple-500/40 text-purple-300 text-xs font-bold flex items-center gap-1 active:scale-95 transition-transform"
            >
              <Coins class="w-3 h-3 text-yellow-400" /> 150 PTS
            </button>
          </div>

          {/* Multiplier Scroll */}
          <div class="bg-slate-950/60 rounded-xl p-3 border border-slate-800/80 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Scroll class="w-5 h-5" />
              </div>
              <div>
                <h5 class="font-bold text-xs text-slate-200">Multiplier Lore</h5>
                <p class="text-[10px] text-slate-400">Every 3 days streak = +0.5x Multi (Max 2.0x)</p>
              </div>
            </div>
            <span class="text-[10px] font-bold px-2 py-1 bg-amber-500/20 text-amber-300 rounded-md border border-amber-500/30">
              Active Passive
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
