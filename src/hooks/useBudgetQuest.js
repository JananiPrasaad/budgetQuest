import { useState, useEffect, useCallback } from 'react';
import { StorageService, initialGameState } from '../services/storage';
import { SoundFX } from '../services/soundFx';
import confetti from 'canvas-confetti';

export function useBudgetQuest() {
  const [state, setState] = useState(() => StorageService.load());
  const [modalState, setModalState] = useState({
    customExpenseOpen: false,
    editBudgetOpen: false,
    endDayOpen: false,
  });

  // Sync sound setting
  useEffect(() => {
    SoundFX.setEnabled(state.soundEnabled);
  }, [state.soundEnabled]);

  // Save to localStorage on state changes
  useEffect(() => {
    StorageService.save(state);
  }, [state]);

  // Recalculate multiplier & level
  const recalculateMultiplier = useCallback((streak, xp) => {
    const bonusTiers = Math.floor(streak / 3);
    const calcMult = 1.0 + (bonusTiers * 0.5);
    const multiplier = Math.min(2.0, parseFloat(calcMult.toFixed(1)));
    const userLevel = 1 + Math.floor(xp / 300);
    return { multiplier, userLevel };
  }, []);

  const switchTab = useCallback((tabName) => {
    SoundFX.playTap();
    setState(prev => ({ ...prev, activeTab: tabName }));
  }, []);

  const toggleSound = useCallback(() => {
    setState(prev => {
      const nextSound = !prev.soundEnabled;
      SoundFX.setEnabled(nextSound);
      if (nextSound) SoundFX.playTap();
      return { ...prev, soundEnabled: nextSound };
    });
  }, []);

  const quickLog = useCallback((title, amount, emoji = '🛒') => {
    SoundFX.playCoin();
    const newExpense = {
      id: Date.now().toString(),
      title,
      amount: Number(amount),
      emoji,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setState(prev => ({
      ...prev,
      todayExpenses: [newExpense, ...prev.todayExpenses],
    }));
  }, []);

  const deleteExpense = useCallback((id) => {
    SoundFX.playTap();
    setState(prev => ({
      ...prev,
      todayExpenses: prev.todayExpenses.filter(item => item.id !== id),
    }));
  }, []);

  const updateDailyBudget = useCallback((newBudget) => {
    SoundFX.playTap();
    setState(prev => ({ ...prev, dailyBudget: Number(newBudget) }));
  }, []);

  const buyFreezeShield = useCallback(() => {
    setState(prev => {
      if (prev.points < 500) {
        alert("Insufficient Gold Points! You need 500 PTS to purchase a Freeze Shield.");
        return prev;
      }
      if (prev.shields >= 2) {
        alert("Freeze Shield Inventory Full! Maximum 2 shields allowed.");
        return prev;
      }

      SoundFX.playShield();
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#06b6d4', '#38bdf8', '#ffffff']
      });

      return {
        ...prev,
        points: prev.points - 500,
        shields: prev.shields + 1,
      };
    });
  }, []);

  const buyXpElixir = useCallback(() => {
    setState(prev => {
      if (prev.points < 150) {
        alert("You need 150 Gold Points to buy the Elixir of XP.");
        return prev;
      }
      SoundFX.playVictory();
      confetti({
        particleCount: 40,
        spread: 50,
        colors: ['#a855f7', '#c084fc']
      });

      const newXp = prev.xp + 50;
      const { multiplier, userLevel } = recalculateMultiplier(prev.streak, newXp);

      return {
        ...prev,
        points: prev.points - 150,
        xp: newXp,
        userLevel,
        multiplier,
      };
    });
  }, [recalculateMultiplier]);

  const confirmEndDay = useCallback(() => {
    SoundFX.playTap();

    setState(prev => {
      const totalSpent = prev.todayExpenses.reduce((sum, item) => sum + item.amount, 0);
      const target = prev.dailyBudget;
      const isSuccess = totalSpent <= target;

      let statusTag = 'success';
      let ptsEarned = 0;
      let savedAmount = 0;
      let newStreak = prev.streak;
      let newShields = prev.shields;
      let newShieldsUsed = prev.shieldsUsedTotal;
      let newSavings = prev.savingsVault;
      let newPoints = prev.points;
      let newXp = prev.xp;

      if (isSuccess) {
        savedAmount = target - totalSpent;
        ptsEarned = Math.round(100 * prev.multiplier);
        newSavings += savedAmount;
        newPoints += ptsEarned;
        newXp += 30;
        newStreak += 1;
        statusTag = 'success';
      } else {
        if (prev.shields > 0) {
          newShields -= 1;
          newShieldsUsed += 1;
          statusTag = 'shielded';
        } else {
          newStreak = 0;
          statusTag = 'failed';
        }
      }

      const { multiplier, userLevel } = recalculateMultiplier(newStreak, newXp);

      const historyEntry = {
        dayNumber: prev.currentDay,
        target,
        spent: totalSpent,
        saved: savedAmount,
        pointsEarned: ptsEarned,
        status: statusTag,
        date: new Date().toLocaleDateString([], { month: 'short', day: 'numeric' })
      };

      return {
        ...prev,
        currentDay: prev.currentDay + 1,
        todayExpenses: [],
        streak: newStreak,
        multiplier,
        userLevel,
        points: newPoints,
        shields: newShields,
        shieldsUsedTotal: newShieldsUsed,
        savingsVault: newSavings,
        xp: newXp,
        history: [historyEntry, ...prev.history],
      };
    });

    setModalState(m => ({ ...m, endDayOpen: false }));
  }, [recalculateMultiplier]);

  const addDemoPoints = useCallback(() => {
    SoundFX.playCoin();
    setState(prev => ({ ...prev, points: prev.points + 500 }));
  }, []);

  const resetAllData = useCallback(() => {
    if (confirm("Are you sure you want to reset all BudgetQuest data?")) {
      StorageService.reset();
      setState(initialGameState);
    }
  }, []);

  return {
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
  };
}
