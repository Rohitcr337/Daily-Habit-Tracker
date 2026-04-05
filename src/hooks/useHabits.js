import { useState, useCallback, useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { getDateKey } from '../utils/dateHelpers';
import { calculateStreak, getConsistencyScore } from '../utils/streakCalculator';
import { INITIAL_STATE } from '../data/seedData';

const AUTOMATION_TICK_MS = 60 * 1000;

const shiftDateByDays = (date, days) => {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
};

const getMissingCompletionFill = (habitIds, dayCompletions = {}) => {
  let changed = false;
  const filled = { ...dayCompletions };

  habitIds.forEach((habitId) => {
    if (filled[habitId] === undefined) {
      filled[habitId] = false;
      changed = true;
    }
  });

  return { changed, filled };
};

export const useHabits = () => {
  const { data, saveData, resetData, exportData } = useLocalStorage();
  const [habits, setHabits] = useState(data.habits);
  const [completions, setCompletions] = useState(data.completions);
  const [settings, setSettings] = useState(data.settings);

  const addHabit = useCallback((habit) => {
    const newHabit = {
      ...habit,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    const updatedHabits = [...habits, newHabit];
    setHabits(updatedHabits);
    saveData({ habits: updatedHabits, completions, settings });
    return newHabit;
  }, [habits, completions, settings, saveData]);

  const updateHabit = useCallback((habitId, updates) => {
    const updatedHabits = habits.map(h => h.id === habitId ? { ...h, ...updates } : h);
    setHabits(updatedHabits);
    saveData({ habits: updatedHabits, completions, settings });
  }, [habits, completions, settings, saveData]);

  const deleteHabit = useCallback((habitId) => {
    const updatedHabits = habits.filter(h => h.id !== habitId);
    const updatedCompletions = { ...completions };
    
    Object.keys(updatedCompletions).forEach(dateKey => {
      delete updatedCompletions[dateKey][habitId];
    });
    
    setHabits(updatedHabits);
    setCompletions(updatedCompletions);
    saveData({ habits: updatedHabits, completions: updatedCompletions, settings });
  }, [habits, completions, settings, saveData]);

  const toggleHabitCompletion = useCallback((habitId, date) => {
    const dateKey = getDateKey(date);
    const updatedCompletions = { ...completions };
    
    if (!updatedCompletions[dateKey]) {
      updatedCompletions[dateKey] = {};
    }
    
    updatedCompletions[dateKey][habitId] = !updatedCompletions[dateKey][habitId];
    const nextValue = updatedCompletions[dateKey][habitId];
    
    setCompletions(updatedCompletions);
    saveData({ habits, completions: updatedCompletions, settings });
    return { updatedCompletions, nextValue };
  }, [habits, completions, settings, saveData]);

  const isHabitCompletedOnDate = useCallback((habitId, date) => {
    const dateKey = getDateKey(date);
    return completions[dateKey]?.[habitId] || false;
  }, [completions]);

  const getHabitStreak = useCallback((habitId) => {
    return calculateStreak(habitId, completions);
  }, [completions]);

  const getHabitConsistency = useCallback((habitId) => {
    const habit = habits.find(h => h.id === habitId);
    if (!habit) return 0;
    return getConsistencyScore(habitId, habit, completions);
  }, [habits, completions]);

  const updateSettings = useCallback((newSettings) => {
    const updatedSettings = { ...settings, ...newSettings };
    setSettings(updatedSettings);
    saveData({ habits, completions, settings: updatedSettings });
  }, [habits, completions, settings, saveData]);

  const runDailyAutomation = useCallback(() => {
    const now = new Date();
    const todayKey = getDateKey(now);
    const yesterday = shiftDateByDays(now, -1);
    const yesterdayKey = getDateKey(yesterday);

    let nextCompletions = { ...completions };
    let completionsChanged = false;

    if (settings.autoRollover && !nextCompletions[todayKey]) {
      nextCompletions[todayKey] = {};
      completionsChanged = true;
    }

    let nextSettings = settings;
    let settingsChanged = false;

    if (settings.autoMarkMissed && habits.length > 0) {
      const startKey = settings.lastFinalizedDate || yesterdayKey;
      let cursor = new Date(startKey);
      const endDate = yesterday;
      let safety = 0;
      let lastProcessedKey = settings.lastFinalizedDate;

      while (cursor <= endDate && safety < 370) {
        const cursorKey = getDateKey(cursor);
        const dayCompletions = nextCompletions[cursorKey] || {};
        const { changed, filled } = getMissingCompletionFill(
          habits.map((h) => h.id),
          dayCompletions
        );

        if (!nextCompletions[cursorKey]) {
          nextCompletions[cursorKey] = dayCompletions;
          completionsChanged = true;
        }

        if (changed) {
          nextCompletions[cursorKey] = filled;
          completionsChanged = true;
        }

        lastProcessedKey = cursorKey;
        cursor = shiftDateByDays(cursor, 1);
        safety += 1;
      }

      if (lastProcessedKey && lastProcessedKey !== settings.lastFinalizedDate) {
        nextSettings = { ...nextSettings, lastFinalizedDate: lastProcessedKey };
        settingsChanged = true;
      }
    }

    if (
      settings.reminderEnabled &&
      typeof Notification !== 'undefined' &&
      Notification.permission === 'granted'
    ) {
      const shouldSendReminder =
        now.getHours() === Number(settings.reminderHour || 20) &&
        now.getMinutes() < 5 &&
        settings.lastReminderDate !== todayKey;

      if (shouldSendReminder) {
        new Notification('HabitFlow Reminder', {
          body: 'Check in and mark your habits for today.',
          icon: '/favicon.ico'
        });
        nextSettings = { ...nextSettings, lastReminderDate: todayKey };
        settingsChanged = true;
      }
    }

    if (!completionsChanged && !settingsChanged) {
      return;
    }

    setCompletions(nextCompletions);
    if (settingsChanged) {
      setSettings(nextSettings);
    }
    saveData({
      habits,
      completions: nextCompletions,
      settings: settingsChanged ? nextSettings : settings
    });
  }, [habits, completions, settings, saveData]);

  const requestNotificationPermission = useCallback(async () => {
    if (typeof Notification === 'undefined') {
      return { ok: false, message: 'Notifications are not supported in this browser.' };
    }

    if (Notification.permission === 'granted') {
      return { ok: true, permission: 'granted' };
    }

    const permission = await Notification.requestPermission();
    return {
      ok: permission === 'granted',
      permission,
      message: permission === 'granted' ? '' : 'Notification permission was not granted.'
    };
  }, []);

  useEffect(() => {
    runDailyAutomation();
    const timer = window.setInterval(runDailyAutomation, AUTOMATION_TICK_MS);
    return () => window.clearInterval(timer);
  }, [runDailyAutomation]);

  const resetAllData = useCallback(() => {
    resetData();
    setHabits(INITIAL_STATE.habits);
    setCompletions(INITIAL_STATE.completions);
    setSettings(INITIAL_STATE.settings);
  }, [resetData]);

  const exportAllData = useCallback(() => {
    exportData();
  }, [exportData]);

  return {
    habits,
    completions,
    settings,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleHabitCompletion,
    isHabitCompletedOnDate,
    getHabitStreak,
    getHabitConsistency,
    updateSettings,
    requestNotificationPermission,
    resetAllData,
    exportAllData
  };
};
