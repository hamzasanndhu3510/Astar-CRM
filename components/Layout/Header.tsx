import React, { useState } from 'react';
import { Search, Bell, Sun, Moon, ChevronDown, Activity } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { User } from '../../types';

interface HeaderProps {
  user: User;
}

export const Header: React.FC<HeaderProps> = ({ user }) => {
  const { theme, toggleTheme } = useTheme();
  const [workspace, setWorkspace] = useState('Sales Workspace');

  return (
    <header className="sticky top-0 z-50 h-16 px-4 md:px-6 flex items-center justify-between
      bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg
      border-b border-slate-200/50 dark:border-slate-700/50
      transition-colors duration-300">
      
      {/* Left: Branding & Workspace */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 dark:bg-sky-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-500/30">
            A
          </div>
          <span className="font-bold text-lg hidden md:block tracking-tight text-slate-800 dark:text-white">
            Astra<span className="text-indigo-600 dark:text-sky-400">CRM</span>
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer group">
          <span className="text-sm font-medium text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white">
            {workspace}
          </span>
          <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-slate-600" />
        </div>
      </div>

      {/* Center: Command Center */}
      <div className="flex-1 max-w-xl mx-4 hidden md:block">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400 group-hover:text-indigo-500 transition-colors" />
          </div>
          <input
            type="text"
            placeholder="Search leads, deals, or ask AI... (Ctrl+K)"
            className="block w-full pl-10 pr-3 py-2 border-none rounded-lg
              bg-slate-100/50 dark:bg-slate-800/50
              text-slate-900 dark:text-slate-100 placeholder-slate-500
              focus:ring-2 focus:ring-indigo-500/50 focus:bg-white dark:focus:bg-slate-800
              transition-all duration-200 text-sm"
          />
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            <kbd className="hidden lg:inline-block px-2 py-0.5 text-xs font-medium text-slate-400 bg-slate-200 dark:bg-slate-700 rounded-md">
              ⌘K
            </kbd>
          </div>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2 md:gap-4">
        
        {/* Omni-Status */}
        <div className="flex items-center gap-2 px-2 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
          <Activity className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hidden sm:block">
            Systems Nominal
          </span>
        </div>

        {/* Theme Switcher */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
        >
          {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3 pl-2 border-l border-slate-200 dark:border-slate-700">
          <div className="relative">
            <img
              src={user.avatar}
              alt="Profile"
              className="w-9 h-9 rounded-full object-cover ring-2 ring-white dark:ring-slate-800 cursor-pointer"
            />
            <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white dark:border-slate-800 
              ${user.status === 'Available' ? 'bg-green-500' : 
                user.status === 'In Meeting' ? 'bg-red-500' : 'bg-purple-500'}`} 
            />
          </div>
        </div>
      </div>
    </header>
  );
};