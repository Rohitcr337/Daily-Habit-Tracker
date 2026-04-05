import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, LogOut, UserCircle2 } from 'lucide-react';
import { NavBar } from './components/NavBar';
import { Home } from './pages/Home';
import { Weekly } from './pages/Weekly';
import { History } from './pages/History';
import { Analytics } from './pages/Analytics';
import { Settings } from './pages/Settings';
import { Profile } from './pages/Profile';
import { SignIn } from './pages/SignIn';
import { SignUp } from './pages/SignUp';
import { useHabits } from './hooks/useHabits';
import { shouldShowMilestoneAnimation } from './utils/streakCalculator';

const AUTH_USER_KEY = 'habitTrackerAuthUser';
const AUTH_USERS_KEY = 'habitTrackerAuthUsers';

function AppShell({ currentUser, onSignOut }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileMenuRef = useRef(null);

  const {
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
  } = useHabits();

  useEffect(() => {
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.darkMode]);

  useEffect(() => {
    setIsProfileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleHabitWithMilestone = (habitId, date) => {
    const prevStreak = getHabitStreak(habitId).current;
    const result = toggleHabitCompletion(habitId, date);

    if (!result?.updatedCompletions) {
      return;
    }

    if (!result.nextValue) {
      return;
    }

    const nextStreak = (() => {
      const dateKey = new Date(date).toISOString().slice(0, 10);
      const updated = result.updatedCompletions;
      let streak = 0;
      const cursor = new Date(date);
      for (let i = 0; i < 365; i += 1) {
        const key = cursor.toISOString().slice(0, 10);
        if (updated[key]?.[habitId]) {
          streak += 1;
          cursor.setDate(cursor.getDate() - 1);
        } else {
          break;
        }
      }
      return dateKey ? streak : 0;
    })();

    if (shouldShowMilestoneAnimation(prevStreak, nextStreak)) {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.75 },
        zIndex: 1000
      });
    }
  };

  const pageProps = {
    habits,
    completions,
    onToggleHabit: toggleHabitWithMilestone,
    onAddHabit: addHabit,
    onUpdateHabit: updateHabit,
    onDeleteHabit: deleteHabit,
    isHabitCompletedOnDate,
    getHabitStreak,
    getHabitConsistency
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 transition-colors duration-300">
      <div className="flex">
        <NavBar
          darkMode={settings.darkMode}
          onToggleDarkMode={() => updateSettings({ darkMode: !settings.darkMode })}
        />

        <main className="flex-1 min-h-screen p-4 md:p-8 md:ml-0">
          <div className="max-w-6xl mx-auto animate-fade-in">
            <div className="mb-6 flex justify-end">
              <div className="relative" ref={profileMenuRef}>
                <button
                  onClick={() => setIsProfileOpen((prev) => !prev)}
                  className="glass-effect rounded-full px-3 py-2 inline-flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 transition-colors"
                  aria-label="Open profile menu"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-emerald-500 to-violet-600 text-white text-sm font-bold flex items-center justify-center">
                    {(currentUser?.name?.[0] || 'U').toUpperCase()}
                  </div>
                  <ChevronDown size={16} />
                </button>

                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl p-2 z-40 animate-slide-in">
                    <button
                      onClick={() => navigate('/profile')}
                      className="w-full rounded-xl px-3 py-3 text-left hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Username</p>
                      <p className="font-semibold text-slate-900 dark:text-white">{currentUser?.name || 'User'}</p>
                    </button>

                    <div className="px-3 py-2">
                      <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Email</p>
                      <p className="text-sm text-slate-700 dark:text-slate-300 break-all">{currentUser?.email}</p>
                    </div>

                    <button
                      onClick={onSignOut}
                      className="mt-1 w-full rounded-xl px-3 py-3 inline-flex items-center gap-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                    >
                      <LogOut size={16} />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </div>
            <Routes>
              <Route path="/" element={<Navigate to="/home" replace />} />
              <Route path="/home" element={<Home {...pageProps} />} />
              <Route
                path="/weekly"
                element={<Weekly {...pageProps} />}
              />
              <Route
                path="/history"
                element={<History {...pageProps} />}
              />
              <Route
                path="/analytics"
                element={<Analytics {...pageProps} />}
              />
              <Route
                path="/settings"
                element={
                  <Settings
                    settings={settings}
                    onUpdateSettings={updateSettings}
                    onRequestNotificationPermission={requestNotificationPermission}
                    onExportData={exportAllData}
                    onResetData={resetAllData}
                  />
                }
              />
              <Route
                path="/profile"
                element={<Profile currentUser={currentUser} onSignOut={onSignOut} />}
              />
              <Route path="*" element={<Navigate to="/home" replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const raw = localStorage.getItem(AUTH_USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      return null;
    }
  });

  const loadUsers = () => {
    try {
      const raw = localStorage.getItem(AUTH_USERS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (error) {
      return [];
    }
  };

  const saveUsers = (users) => {
    localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
  };

  const handleSignUp = ({ name, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = loadUsers();
    const alreadyExists = users.some((user) => user.email.toLowerCase() === normalizedEmail);

    if (alreadyExists) {
      return { ok: false, message: 'An account with this email already exists.' };
    }

    const nextUser = {
      id: Date.now().toString(),
      name: name.trim(),
      email: normalizedEmail,
      password,
      createdAt: new Date().toISOString()
    };

    const updatedUsers = [...users, nextUser];
    saveUsers(updatedUsers);

    const sessionUser = { id: nextUser.id, name: nextUser.name, email: nextUser.email };
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(sessionUser));
    setCurrentUser(sessionUser);

    return { ok: true };
  };

  const handleSignIn = ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = loadUsers();
    const matched = users.find(
      (user) => user.email.toLowerCase() === normalizedEmail && user.password === password
    );

    if (!matched) {
      return { ok: false, message: 'Invalid email or password.' };
    }

    const sessionUser = { id: matched.id, name: matched.name, email: matched.email };
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(sessionUser));
    setCurrentUser(sessionUser);

    return { ok: true };
  };

  const handleSignOut = () => {
    localStorage.removeItem(AUTH_USER_KEY);
    setCurrentUser(null);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/signin"
          element={
            currentUser ? (
              <Navigate to="/home" replace />
            ) : (
              <SignIn onSubmit={handleSignIn} />
            )
          }
        />
        <Route
          path="/signup"
          element={
            currentUser ? (
              <Navigate to="/home" replace />
            ) : (
              <SignUp onSubmit={handleSignUp} />
            )
          }
        />
        <Route
          path="/*"
          element={
            currentUser ? (
              <AppShell currentUser={currentUser} onSignOut={handleSignOut} />
            ) : (
              <Navigate to="/signin" replace />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
