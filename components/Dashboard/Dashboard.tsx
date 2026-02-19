import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { TrendingUp, Users, DollarSign, Activity } from 'lucide-react';
import { Deal } from '../../types';

interface DashboardProps {
  deals: Deal[];
}

export const Dashboard: React.FC<DashboardProps> = ({ deals }) => {
  const stats = [
    { label: 'Total Revenue', value: '$2.4M', change: '+12.5%', icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { label: 'Active Deals', value: '42', change: '+4', icon: TrendingUp, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: 'New Leads', value: '156', change: '+23%', icon: Users, color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
    { label: 'AI Actions', value: '1.2k', change: 'Autopilot', icon: Activity, color: 'text-purple-500', bg: 'bg-purple-500/10' },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
        <p className="text-slate-500 dark:text-slate-400">Welcome back to Astra Command Center.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <GlassCard key={idx} className="p-4">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg ${stat.bg}`}>
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30 px-2 py-0.5 rounded-full">
                  {stat.change}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{stat.value}</h3>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{stat.label}</p>
            </GlassCard>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Deals */}
        <GlassCard className="col-span-1 lg:col-span-2 p-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Priority Deals</h3>
          <div className="space-y-4">
            {deals.slice(0, 3).map(deal => (
              <div key={deal.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-500 font-bold">
                    {deal.company.substring(0, 2)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-slate-100">{deal.company}</h4>
                    <p className="text-xs text-slate-500">{deal.contactName}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900 dark:text-slate-100">${deal.value.toLocaleString()}</p>
                  <p className="text-xs text-indigo-500">{deal.stage}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* AI Suggestions Box */}
        <GlassCard className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 border-indigo-200 dark:border-indigo-800">
           <h3 className="text-lg font-bold text-indigo-900 dark:text-white mb-4 flex items-center gap-2">
             <Activity className="w-5 h-5 text-indigo-500" />
             AI Recommendations
           </h3>
           <ul className="space-y-3">
             <li className="text-sm text-slate-700 dark:text-indigo-100 p-3 bg-white/50 dark:bg-slate-800/50 rounded-lg border border-indigo-100 dark:border-indigo-800/50">
               Follow up with <strong>TechCorp</strong> regarding the new contract. 
               <span className="block text-[10px] text-indigo-500 font-bold mt-1 uppercase">High Priority</span>
             </li>
             <li className="text-sm text-slate-700 dark:text-indigo-100 p-3 bg-white/50 dark:bg-slate-800/50 rounded-lg border border-indigo-100 dark:border-indigo-800/50">
               Send "Thank You" note to <strong>Jane Doe</strong>.
             </li>
           </ul>
        </GlassCard>
      </div>
    </div>
  );
};