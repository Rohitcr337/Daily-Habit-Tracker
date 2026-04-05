import { getQuoteForDay } from '../data/seedData';

export const MotivationalQuote = () => {
  const quote = getQuoteForDay();
  
  return (
    <div className="w-full p-4 md:p-6 rounded-2xl glass-effect border-l-4 border-gradient-to-r from-violet-500 to-purple-600 animate-fade-in">
      <p className="text-sm md:text-base text-slate-700 dark:text-slate-300 italic font-medium">
        "{quote}"
      </p>
    </div>
  );
};
