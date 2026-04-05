import { getDateKey, startOfDay } from './dateHelpers';

export const calculateStreak = (habitId, completions) => {
  let currentStreak = 0;
  let bestStreak = 0;
  let tempStreak = 0;

  let today = new Date();
  let checkDate = new Date(today);

  // Go back from today to find streaks
  while (true) {
    const dateKey = getDateKey(checkDate);
    const habitCompletion = completions[dateKey]?.[habitId];

    if (habitCompletion) {
      tempStreak++;
      currentStreak = tempStreak;
    } else {
      if (tempStreak > bestStreak) {
        bestStreak = tempStreak;
      }
      tempStreak = 0;
    }

    // Check if this is the first entry date
    checkDate.setDate(checkDate.getDate() - 1);
    
    // Stop after checking 365 days or if we've gone too far back
    if (today.getTime() - checkDate.getTime() > 365 * 24 * 60 * 60 * 1000) {
      break;
    }

    // If no more completions found in last 30 days, stop (optimization)
    if (currentStreak === 0 && tempStreak === 0 && today.getTime() - checkDate.getTime() > 30 * 24 * 60 * 60 * 1000) {
      break;
    }
  }

  // Make sure we capture the best streak even if it's the current one
  if (tempStreak > bestStreak) {
    bestStreak = tempStreak;
  }

  // If today is not completed, reset current streak
  const todayKey = getDateKey(today);
  if (!completions[todayKey]?.[habitId]) {
    // Check if yesterday was completed
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayKey = getDateKey(yesterday);
    
    if (!completions[yesterdayKey]?.[habitId]) {
      currentStreak = 0;
    }
  }

  return {
    current: currentStreak,
    best: bestStreak
  };
};

export const getConsistencyScore = (habitId, habit, completions) => {
  const createdAt = new Date(habit.createdAt);
  const today = new Date();
  
  // Calculate days since created
  const daysSinceCreated = Math.floor((today - createdAt) / (1000 * 60 * 60 * 24)) + 1;
  
  // Count completed days
  let completedDays = 0;
  let checkDate = new Date(createdAt);
  
  while (checkDate <= today) {
    const dateKey = getDateKey(checkDate);
    if (completions[dateKey]?.[habitId]) {
      completedDays++;
    }
    checkDate.setDate(checkDate.getDate() + 1);
  }

  const score = Math.round((completedDays / daysSinceCreated) * 100);
  return Math.max(0, Math.min(100, score));
};

export const getCompletionPercentage = (dates, completions, habitId) => {
  if (!dates || dates.length === 0) return 0;
  
  const completedCount = dates.filter(date => {
    const dateKey = getDateKey(date);
    return completions[dateKey]?.[habitId];
  }).length;

  return Math.round((completedCount / dates.length) * 100);
};

export const getMilestoneMessage = (streak) => {
  if (streak === 0) return null;
  if (streak === 7) return '🔥 Week strong! Keep it going!';
  if (streak === 30) return '🎉 30-day warrior! You\'re unstoppable!';
  if (streak === 100) return '💯 100-day legend! Incredible dedication!';
  if (streak % 10 === 0 && streak > 0) return `🚀 ${streak}-day streak! Amazing!`;
  return null;
};

export const shouldShowMilestoneAnimation = (prevStreak, currentStreak) => {
  return currentStreak > prevStreak && 
    (currentStreak === 7 || currentStreak === 30 || currentStreak === 100 || currentStreak % 10 === 0);
};
