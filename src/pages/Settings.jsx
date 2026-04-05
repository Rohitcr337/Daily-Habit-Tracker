import { useState } from 'react';
import { Moon, Sun, Download, Trash2, User, RotateCcw } from 'lucide-react';

export const Settings = ({ settings, onUpdateSettings, onExportData, onResetData, onRequestNotificationPermission }) => {
  const [userName, setUserName] = useState(settings.userName || '');
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');

  const handleSaveName = () => {
    onUpdateSettings({ userName });
  };

  const handleToggleDarkMode = () => {
    onUpdateSettings({ darkMode: !settings.darkMode });
  };

  const handleReset = () => {
    onResetData();
    setShowResetConfirm(false);
  };

  const handleToggleReminders = async () => {
    if (!settings.reminderEnabled) {
      const result = await onRequestNotificationPermission();
      if (!result.ok) {
        setNotificationMessage(result.message || 'Unable to enable reminders.');
        return;
      }
    }

    setNotificationMessage('');
    onUpdateSettings({ reminderEnabled: !settings.reminderEnabled });
  };

  return (
    <div className="pb-28 md:pb-0">
      <div className="space-y-6 md:space-y-8 max-w-2xl">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="font-sora font-bold text-3xl md:text-4xl text-slate-900 dark:text-white">
            Settings
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Customize your habit tracking experience
          </p>
        </div>

        {/* Profile Settings */}
        <div className="glass-effect rounded-xl p-6 space-y-4">
          <h2 className="font-sora font-semibold text-lg text-slate-900 dark:text-white flex items-center gap-2">
            <User size={20} />
            Profile
          </h2>
          
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-slate-900 dark:text-white">
              Display Name
            </label>
            <div className="flex gap-3">
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Enter your name"
                className="flex-1 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button
                onClick={handleSaveName}
                className="px-6 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white transition-colors font-semibold"
              >
                Save
              </button>
            </div>
          </div>
        </div>

        {/* Appearance Settings */}
        <div className="glass-effect rounded-xl p-6 space-y-4">
          <h2 className="font-sora font-semibold text-lg text-slate-900 dark:text-white">
            Appearance
          </h2>
          
          <button
            onClick={handleToggleDarkMode}
            className="w-full p-4 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              {settings.darkMode ? <Moon size={20} /> : <Sun size={20} />}
              <span className="font-semibold text-slate-900 dark:text-white">
                {settings.darkMode ? 'Dark Mode' : 'Light Mode'}
              </span>
            </div>
            <div className={`w-12 h-6 rounded-full transition-colors ${
              settings.darkMode ? 'bg-emerald-500' : 'bg-slate-300'
            }`}>
              <div className={`w-5 h-5 bg-white rounded-full mt-0.5 transition-transform ${
                settings.darkMode ? 'translate-x-6' : 'translate-x-0.5'
              }`} />
            </div>
          </button>
        </div>

        {/* Automation Settings */}
        <div className="glass-effect rounded-xl p-6 space-y-4">
          <h2 className="font-sora font-semibold text-lg text-slate-900 dark:text-white">
            Daily Automation
          </h2>

          <button
            onClick={() => onUpdateSettings({ autoRollover: !settings.autoRollover })}
            className="w-full p-4 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center justify-between"
          >
            <div className="text-left">
              <p className="font-semibold text-slate-900 dark:text-white">Auto-create daily checklist</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">Creates an entry for each new day automatically</p>
            </div>
            <div className={`w-12 h-6 rounded-full transition-colors ${
              settings.autoRollover ? 'bg-emerald-500' : 'bg-slate-300'
            }`}>
              <div className={`w-5 h-5 bg-white rounded-full mt-0.5 transition-transform ${
                settings.autoRollover ? 'translate-x-6' : 'translate-x-0.5'
              }`} />
            </div>
          </button>

          <button
            onClick={() => onUpdateSettings({ autoMarkMissed: !settings.autoMarkMissed })}
            className="w-full p-4 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center justify-between"
          >
            <div className="text-left">
              <p className="font-semibold text-slate-900 dark:text-white">Auto-mark missed at day end</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">Unmarked habits are recorded as missed for previous days</p>
            </div>
            <div className={`w-12 h-6 rounded-full transition-colors ${
              settings.autoMarkMissed ? 'bg-emerald-500' : 'bg-slate-300'
            }`}>
              <div className={`w-5 h-5 bg-white rounded-full mt-0.5 transition-transform ${
                settings.autoMarkMissed ? 'translate-x-6' : 'translate-x-0.5'
              }`} />
            </div>
          </button>

          <button
            onClick={handleToggleReminders}
            className="w-full p-4 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center justify-between"
          >
            <div className="text-left">
              <p className="font-semibold text-slate-900 dark:text-white">Daily reminder notification</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">Send a browser reminder at your selected hour</p>
            </div>
            <div className={`w-12 h-6 rounded-full transition-colors ${
              settings.reminderEnabled ? 'bg-emerald-500' : 'bg-slate-300'
            }`}>
              <div className={`w-5 h-5 bg-white rounded-full mt-0.5 transition-transform ${
                settings.reminderEnabled ? 'translate-x-6' : 'translate-x-0.5'
              }`} />
            </div>
          </button>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-900 dark:text-white">
              Reminder Hour (24h)
            </label>
            <input
              type="number"
              min="0"
              max="23"
              value={settings.reminderHour ?? 20}
              onChange={(e) => {
                const next = Math.max(0, Math.min(23, Number(e.target.value) || 0));
                onUpdateSettings({ reminderHour: next });
              }}
              className="w-full md:w-36 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {notificationMessage && (
            <p className="rounded-lg bg-amber-100 dark:bg-amber-900/30 px-3 py-2 text-sm text-amber-700 dark:text-amber-400">
              {notificationMessage}
            </p>
          )}
        </div>

        {/* Data Management */}
        <div className="glass-effect rounded-xl p-6 space-y-4">
          <h2 className="font-sora font-semibold text-lg text-slate-900 dark:text-white">
            Data Management
          </h2>
          
          <div className="space-y-3">
            <button
              onClick={onExportData}
              className="w-full p-4 rounded-lg bg-blue-100 dark:bg-blue-900/30 hover:bg-blue-200 dark:hover:bg-blue-900/50 text-blue-700 dark:text-blue-400 transition-colors flex items-center gap-3 font-semibold"
            >
              <Download size={20} />
              Export Data as JSON
            </button>

            <button
              onClick={() => setShowResetConfirm(true)}
              className="w-full p-4 rounded-lg bg-red-100 dark:bg-red-900/30 hover:bg-red-200 dark:hover:bg-red-900/50 text-red-700 dark:text-red-400 transition-colors flex items-center gap-3 font-semibold"
            >
              <Trash2 size={20} />
              Reset All Data
            </button>
          </div>
        </div>

        {/* Reset Confirmation Modal */}
        {showResetConfirm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 max-w-sm w-full">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                  <RotateCcw size={20} className="text-red-600 dark:text-red-400" />
                </div>
                <h3 className="font-sora font-bold text-lg text-slate-900 dark:text-white">
                  Reset All Data?
                </h3>
              </div>
              
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                This will permanently delete all your habits, completions, and settings. This action cannot be undone.
              </p>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleReset}
                  className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white transition-colors font-semibold"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
