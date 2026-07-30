/**
 * LocalStorage Service Manager
 */
const STORAGE_KEY = 'budget_quest_india_v1';

export const initialGameState = {
  dailyBudget: 500,
  currentDay: 1,
  todayExpenses: [],
  streak: 0,
  multiplier: 1.0,
  points: 0,
  shields: 0,
  savingsVault: 0,
  xp: 0,
  userLevel: 1,
  shieldsUsedTotal: 0,
  history: [],
  soundEnabled: true,
  activeTab: 'quest',
};

export const StorageService = {
  load() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return { ...initialGameState, ...JSON.parse(stored) };
      }
    } catch (e) {
      console.error("Error reading localStorage:", e);
    }
    return initialGameState;
  },

  save(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error("Error saving to localStorage:", e);
    }
  },

  reset() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.error("Error clearing localStorage:", e);
    }
    return initialGameState;
  }
};
