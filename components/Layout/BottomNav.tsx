import React from 'react';
import { LayoutDashboard, Users, Kanban, Inbox } from 'lucide-react';
import { ViewState } from '../../types';

interface BottomNavProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentView, onNavigate }) => {
  const NavItem = ({ view, icon: Icon, label }: { view: ViewState; icon: any; label: string }) => (
    <button
      onClick={() => onNavigate(view)}
      className={`flex flex-col items-center justify-center w-full py-1 transition-colors
        ${currentView === view 
          ? 'text-indigo-600 dark:text-indigo-400' 
          : 'text-slate-500 dark:text-slate-400'}`}
    >
      <Icon className="w-6 h-6 mb-1" />
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 flex items-center justify-around px-2 z-50 safe-area-bottom">
      <NavItem view="dashboard" icon={LayoutDashboard} label="Home" />
      <NavItem view="timeline" icon={Users} label="360°" />
      <NavItem view="pipeline" icon={Kanban} label="Deals" />
      <NavItem view="inbox" icon={Inbox} label="Inbox" />
    </div>
  );
};