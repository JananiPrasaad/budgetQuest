import React from 'react';
import { useBudgetQuest } from './hooks/useBudgetQuest';
import { Header } from './components/Header';
import { HeroStats } from './components/HeroStats';
import { BudgetGauge } from './components/BudgetGauge';
import { QuickLogGrid } from './components/QuickLogGrid';
import { ExpenseFeed } from './components/ExpenseFeed';
import { EndDayModal } from './components/EndDayModal';
import { ItemShop } from './components/ItemShop';
import { SavingsVault } from './components/SavingsVault';
import { BottomNav } from './components/BottomNav';
import { Flag } from 'lucide-react';

export default function App() {
  const {
    state,
    modalState,
    setModalState,
    switchTab,
    toggleSound,
    quickLog,
    deleteExpense,
    updateDailyBudget,
    buyFreezeShield,
    buyXpElixir,
    confirmEndDay,
    addDemoPoints,
    resetAllData,
  } = useBudgetQuest();

  const totalSpent = state.todayExpenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div class="min-h-screen pb-24 text-slate-100 flex flex-col justify-between select-none">
      {/* Header */}
      <Header
        currentDay={state.currentDay}
        userLevel={state.userLevel}
        soundEnabled={state.soundEnabled}
        onToggleSound={toggleSound}
      />

      {/* Main Container */}
      <main class="max-w-md mx-auto w-full px-4 pt-3 space-y-4 flex-1">
        {/* Hero Stats Card */}
        <HeroStats
          streak={state.streak}
          multiplier={state.multiplier}
          points={state.points}
          shields={state.shields}
          xp={state.xp}
          onNavigateToShop={() => switchTab('shop')}
        />

        {/* Tab 1: Today's Quest */}
        {state.activeTab === 'quest' && (
          <div class="space-y-4">
            <BudgetGauge
              dailyBudget={state.dailyBudget}
              totalSpent={totalSpent}
              onUpdateTarget={updateDailyBudget}
            />

            <QuickLogGrid onQuickLog={quickLog} />

            <ExpenseFeed
              expenses={state.todayExpenses}
              onDelete={deleteExpense}
            />

            <section class="pt-2">
              <button
                onClick={() => setModalState(m => ({ ...m, endDayOpen: true }))}
                class="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-heading font-extrabold text-base tracking-wide flex items-center justify-center gap-2 shadow-emerald-glow active:scale-95 transition-all"
              >
                <Flag class="w-5 h-5 fill-slate-950" />
                <span>END DAY &amp; BANK SAVINGS</span>
              </button>
            </section>
          </div>
        )}

        {/* Tab 2: Item Shop */}
        {state.activeTab === 'shop' && (
          <ItemShop
            points={state.points}
            shields={state.shields}
            onBuyShield={buyFreezeShield}
            onBuyXpElixir={buyXpElixir}
          />
        )}

        {/* Tab 3: Savings Vault */}
        {state.activeTab === 'vault' && (
          <SavingsVault
            savingsVault={state.savingsVault}
            history={state.history}
            streak={state.streak}
            points={state.points}
            shieldsUsedTotal={state.shieldsUsedTotal}
            onAddDemoPoints={addDemoPoints}
            onResetAll={resetAllData}
          />
        )}
      </main>

      {/* End Day Modal */}
      <EndDayModal
        isOpen={modalState.endDayOpen}
        onClose={() => setModalState(m => ({ ...m, endDayOpen: false }))}
        onConfirm={confirmEndDay}
        dailyBudget={state.dailyBudget}
        expenses={state.todayExpenses}
        streak={state.streak}
        multiplier={state.multiplier}
        shields={state.shields}
      />

      {/* Bottom Nav */}
      <BottomNav
        activeTab={state.activeTab}
        onTabSwitch={switchTab}
      />
    </div>
  );
}
