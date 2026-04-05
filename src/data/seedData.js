import { CATEGORIES } from './categories';

const QUOTES = [
  "The secret of getting ahead is getting started. — Mark Twain",
  "Don't watch the clock; do what it does. Keep going. — Sam Levenson",
  "The only way to do great work is to love what you do. — Steve Jobs",
  "Success is not final, failure is not fatal. — Winston Churchill",
  "Believe you can and you're halfway there. — Theodore Roosevelt",
  "It is during our darkest moments that we must focus to see the light. — Aristotle",
  "The best time to plant a tree was 20 years ago. The second best time is now. — Chinese Proverb",
  "Your limitation—it's only your imagination.",
  "Great things never came from comfort zones.",
  "Dream it. Wish it. Do it.",
  "Success doesn't just find you. You have to go out and get it.",
  "The harder you work for something, the greater you'll feel when you achieve it.",
  "Dream bigger. Do bigger.",
  "Don't stop when you're tired. Stop when you're done.",
  "Wake up with determination. Go to bed with satisfaction.",
  "Do something today that your future self will thank you for.",
  "Little things make big days.",
  "It's going to be hard, but hard does not mean impossible.",
  "Don't wait for opportunity. Create it.",
  "Sometimes we're tested not to show our weaknesses, but to discover our strengths."
];

export const getQuoteForDay = () => {
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000);
  return QUOTES[dayOfYear % QUOTES.length];
};

export const SEED_HABITS = [
  {
    id: '1',
    name: 'Morning Meditation',
    category: 'mind',
    color: CATEGORIES.mind.color,
    createdAt: new Date(new Date().setDate(new Date().getDate() - 30)).toISOString(),
    targetDays: 'daily'
  },
  {
    id: '2',
    name: 'Workout',
    category: 'fitness',
    color: CATEGORIES.fitness.color,
    createdAt: new Date(new Date().setDate(new Date().getDate() - 20)).toISOString(),
    targetDays: 'daily'
  },
  {
    id: '3',
    name: 'Read',
    category: 'mind',
    color: CATEGORIES.mind.color,
    createdAt: new Date(new Date().setDate(new Date().getDate() - 15)).toISOString(),
    targetDays: 'daily'
  }
];

export const INITIAL_STATE = {
  habits: SEED_HABITS,
  completions: {},
  settings: {
    darkMode: false,
    userName: 'User',
    autoRollover: true,
    autoMarkMissed: true,
    reminderEnabled: false,
    reminderHour: 20,
    lastFinalizedDate: '',
    lastReminderDate: ''
  }
};
