import { format, startOfDay, endOfDay, isToday, isBefore, isAfter } from 'date-fns';

export const formatDate = (date, formatStr = 'yyyy-MM-dd') => {
  return format(date, formatStr);
};

export const getDateKey = (date) => {
  return formatDate(date, 'yyyy-MM-dd');
};

export const startOfWeek = (date) => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  return new Date(d.setDate(diff));
};

export const getWeekDays = (weekStart) => {
  const days = [];
  for (let i = 0; i < 7; i++) {
    const date = new Date(weekStart);
    date.setDate(date.getDate() + i);
    days.push(date);
  }
  return days;
};

export const getDaysInMonth = (date) => {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
};

export const getMonthDays = (year, month) => {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDayOfWeek = firstDay.getDay();

  const days = [];
  
  // Add previous month's days to fill the grid
  for (let i = startingDayOfWeek - 1; i >= 0; i--) {
    const date = new Date(firstDay);
    date.setDate(date.getDate() - (i + 1));
    days.push({ date, isCurrentMonth: false });
  }

  // Add current month's days
  for (let i = 1; i <= daysInMonth; i++) {
    days.push({ date: new Date(year, month, i), isCurrentMonth: true });
  }

  // Add next month's days to fill the grid
  const remainingDays = 42 - days.length;
  for (let i = 1; i <= remainingDays; i++) {
    days.push({ date: new Date(year, month + 1, i), isCurrentMonth: false });
  }

  return days;
};

export const isDateInPast = (date) => {
  return isBefore(startOfDay(date), startOfDay(new Date()));
};

export const isDateInFuture = (date) => {
  return isAfter(endOfDay(date), endOfDay(new Date()));
};

export const isDateToday = (date) => {
  return isToday(date);
};

export const getDayName = (date) => {
  return format(date, 'EEE');
};

export const getMonthYear = (date) => {
  return format(date, 'MMMM yyyy');
};

export const getFullDate = (date) => {
  return format(date, 'EEEE, MMMM d, yyyy');
};

export { startOfDay };
