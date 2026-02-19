import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Kanban, 
  Inbox, 
  BarChart2, 
  Settings, 
  HelpCircle, 
  ChevronLeft,
  Bot,
  Sparkles,
  Zap,
  Search
} from 'lucide-react';
import { AINode, ViewState } from '../../types';

interface SidebarProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  aiNodes: AINode[];
}

const NodeItem: React.FC<{ node: AINode }> = ({ node }) => {
  const Icon = node.icon === 'robot' ? Bot : node.icon === 'sparkles' ? Sparkles : node.icon === 'zap' ? Zap : Search;
  const isRunning = node.status === 'Running';

  return (
    <div className="flex items-center gap-3 px-3 py-3 rounded-lg border border-slate-200/50 dark:border-slate-700/50 bg-white/40 dark:bg-slate-800/40 mb-2 hover:border-indigo-300 dark:hover:border-indigo-700/50 transition-colors">
      <div className={`p-1.5 rounded-md ${isRunning ? 'bg-indigo-100 dark:bg-indigo-900/30' : 'bg-slate-100 dark:bg-slate-800'}`}>
        <Icon className={`w-4 h-4 ${isRunning ? 'text-indigo-600 dark:text-indigo-400 animate-pulse' : 'text-slate-500'}`} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-200 truncate">{node.name}</span>
          <span className={`w-1.5 h-1.5 rounded-full ${isRunning ? 'bg-green-500 animate-pulse' : 'bg-slate-400'}`} />
        </div>
        <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
          <span className="capitalize">{node.status}</span>
          {isRunning && <span>• {node.tasksCompleted} ops</span>}
        </div>
      </div>
    </div>
  );
};

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate, aiNodes }) => {
  const NavItem = ({ view, icon: Icon, label, badge }: { view: ViewState; icon: any; label: string, badge?: number }) => (
    <button
      onClick={() => onNavigate(view)}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group
        ${currentView === view 
          ? 'bg-indigo-50 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 shadow-sm' 
          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200'
        }`}
    >
      <Icon className={`w-5 h-5 ${currentView === view ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300'}`} />
      <span className="font-medium text-sm">{label}</span>
      {badge && (
        <span className="ml-auto bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 text-xs font-bold px-2 py-0.5 rounded-full">
          {badge}
        </span>
      )}
    </button>
  );

  return (
    <aside className="hidden md:flex flex-col w-64 h-[calc(100vh-4rem)] sticky top-16 border-r border-slate-200/60 dark:border-slate-700/60 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md">
      
      {/* Navigation Links */}
      <div className="p-4 space-y-1">
        <NavItem view="dashboard" icon={LayoutDashboard} label="Dashboard" />
        <NavItem view="timeline" icon={Users} label="360° Timeline" />
        <NavItem view="pipeline" icon={Kanban} label="Pipelines" />
        <NavItem view="inbox" icon={Inbox} label="Inbox" badge={5} />
        <NavItem view="dashboard" icon={BarChart2} label="Analytics" />
      </div>

      {/* AI Nodes Section */}
      <div className="px-4 py-4">
        <div className="mb-3 px-2 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Agents</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 font-medium">
            AI CORE
          </span>
        </div>
        <div className="space-y-1">
          {aiNodes.map(node => (
            <NodeItem key={node.id} node={node} />
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-auto p-4 border-t border-slate-200/60 dark:border-slate-700/60 space-y-1">
        <button className="w-full flex items-center gap-3 px-3 py-2 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
          <Settings className="w-4 h-4" />
          <span className="text-sm">Settings</span>
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
          <HelpCircle className="w-4 h-4" />
          <span className="text-sm">Help & Support</span>
        </button>
        
        <div className="pt-2">
           <button className="w-full flex items-center justify-between px-3 py-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
             <span className="text-xs">Collapse</span>
             <ChevronLeft className="w-4 h-4" />
           </button>
        </div>
      </div>
    </aside>
  );
};