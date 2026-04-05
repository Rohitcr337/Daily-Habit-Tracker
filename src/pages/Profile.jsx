import { LogOut, Mail, UserCircle2 } from 'lucide-react';

export const Profile = ({ currentUser, onSignOut }) => {
  return (
    <div className="pb-28 md:pb-0">
      <div className="space-y-6 md:space-y-8 max-w-2xl">
        <div className="space-y-2">
          <h1 className="font-sora font-bold text-3xl md:text-4xl text-slate-900 dark:text-white">
            Profile
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Manage your account details and session.
          </p>
        </div>

        <div className="glass-effect rounded-2xl p-6 md:p-8 premium-shadow">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-full bg-gradient-to-r from-emerald-500 to-violet-600 text-white text-xl font-bold flex items-center justify-center">
              {(currentUser?.name?.[0] || 'U').toUpperCase()}
            </div>
            <div>
              <h2 className="font-sora font-bold text-xl text-slate-900 dark:text-white">{currentUser?.name || 'User'}</h2>
              <p className="text-slate-600 dark:text-slate-400">Personal account</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-4">
              <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2 inline-flex items-center gap-2">
                <UserCircle2 size={14} />
                Username
              </p>
              <p className="font-semibold text-slate-900 dark:text-white">{currentUser?.name || 'User'}</p>
            </div>

            <div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-4">
              <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2 inline-flex items-center gap-2">
                <Mail size={14} />
                Email
              </p>
              <p className="font-semibold text-slate-900 dark:text-white break-all">{currentUser?.email || 'No email found'}</p>
            </div>

            <button
              onClick={onSignOut}
              className="w-full mt-2 rounded-xl bg-red-100 dark:bg-red-900/30 hover:bg-red-200 dark:hover:bg-red-900/50 text-red-700 dark:text-red-400 px-4 py-3 font-semibold transition-colors inline-flex items-center justify-center gap-2"
            >
              <LogOut size={18} />
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};