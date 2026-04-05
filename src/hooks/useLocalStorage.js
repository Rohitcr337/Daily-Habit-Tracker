import { useState, useEffect } from 'react';
import { INITIAL_STATE } from '../data/seedData';

const STORAGE_KEY = 'habitTrackerData';

export const useLocalStorage = () => {
  const [data, setData] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : INITIAL_STATE;
    } catch (error) {
      console.error('Error loading from localStorage:', error);
      return INITIAL_STATE;
    }
  });

  const saveData = (newData) => {
    try {
      setData(newData);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  };

  const resetData = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      setData(INITIAL_STATE);
    } catch (error) {
      console.error('Error resetting localStorage:', error);
    }
  };

  const exportData = () => {
    try {
      const dataStr = JSON.stringify(data, null, 2);
      const element = document.createElement('a');
      element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(dataStr));
      element.setAttribute('download', `habit-tracker-${new Date().toISOString().split('T')[0]}.json`);
      element.style.display = 'none';
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    } catch (error) {
      console.error('Error exporting data:', error);
    }
  };

  return { data, saveData, resetData, exportData };
};
