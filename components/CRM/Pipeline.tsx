import React from 'react';
import { Deal } from '../../types';
import { GlassCard } from '../ui/GlassCard';
import { MoreHorizontal, Plus, Sparkles, TrendingUp } from 'lucide-react';

interface PipelineProps {
  deals: Deal[];
}

export const Pipeline: React.FC<PipelineProps> = ({ deals }) => {
  const columns: { id: string; title: string; color: string }[] = [
    { id: 'lead', title: 'New Leads', color: 'border-blue-400' },
    { id: 'contacted', title: 'Contacted', color: 'border-yellow-400' },
    { id: 'proposal', title: 'Proposal', color: 'border-purple-400' },
    { id: 'negotiation', title: 'Negotiation', color: 'border-emerald-400' },
  ];

  const getDealsByStage = (stage: string) => deals.filter(d => d.stage === stage);

  return (
    <div className="flex-1 h-full overflow-hidden flex flex-col">
      {/* Header */}
      <div className="px-6 py-6 pb-2 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            Agentic Pipeline
            <Sparkles className="w-5 h-5 text-indigo-500" />
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">AI-prioritized deals and suggestions.</p>
        </div>
        <div className="flex gap-3">
             <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-100 dark:border-indigo-800">
                <TrendingUp className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span className="text-sm font-medium text-indigo-700 dark:text-indigo-300">Forecast: $1.2M</span>
             </div>
             <button className="p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow-lg shadow-indigo-500/20">
              <Plus className="w-5 h-5" />
            </button>
        </div>
      </div>

      {/* Board */}
      <div className="flex-1 overflow-x-auto overflow-y-hidden">
        <div className="flex h-full p-6 gap-6 min-w-[1000px]">
          {columns.map(col => (
            <div key={col.id} className="w-80 flex flex-col h-full">
              {/* Column Header */}
              <div className={`flex items-center justify-between mb-4 pb-2 border-b-2 ${col.color}`}>
                <h3 className="font-semibold text-slate-700 dark:text-slate-200">{col.title}</h3>
                <span className="text-xs font-medium text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">
                  {getDealsByStage(col.id).length}
                </span>
              </div>

              {/* Cards Container */}
              <div className="flex-1 overflow-y-auto space-y-3 pb-4">
                {getDealsByStage(col.id).map(deal => (
                  <GlassCard key={deal.id} className="p-4 group cursor-pointer hover:scale-[1.02] active:scale-[0.98]">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{deal.company}</span>
                      <button className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-slate-600">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <h4 className="text-sm font-bold text-slate-800 dark:text-white mb-1">{deal.contactName}</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300 font-medium mb-3">
                      ${deal.value.toLocaleString()}
                    </p>

                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100 dark:border-slate-700/50">
                       {/* Lead Score */}
                       <div className="flex items-center gap-1.5" title="AI Lead Score">
                          <div className={`w-2 h-2 rounded-full ${deal.leadScore > 80 ? 'bg-emerald-500' : deal.leadScore > 50 ? 'bg-yellow-500' : 'bg-red-500'}`} />
                          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{deal.leadScore}</span>
                       </div>

                       {/* AI Suggestion Tooltip Trigger */}
                       <div className="relative group/tooltip">
                          <button className="flex items-center gap-1 text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 px-2 py-1 rounded-md border border-indigo-100 dark:border-indigo-800">
                             <Sparkles className="w-3 h-3" /> AI Insight
                          </button>
                          {/* Tooltip */}
                          <div className="absolute bottom-full right-0 mb-2 w-48 p-2 bg-slate-800 text-white text-xs rounded-lg shadow-xl opacity-0 group-hover/tooltip:opacity-100 transition-opacity pointer-events-none z-50">
                             <p className="font-semibold mb-1 text-indigo-300">Next Best Action:</p>
                             {deal.nextBestAction}
                             <div className="absolute -bottom-1 right-4 w-2 h-2 bg-slate-800 rotate-45"></div>
                          </div>
                       </div>
                    </div>
                  </GlassCard>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};