import React from 'react';
import { TimelineEvent } from '../../types';
import { Mail, Phone, FileText, Calendar, AlertCircle, CheckCircle, MoreHorizontal } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';

interface TimelineProps {
  events: TimelineEvent[];
}

export const Timeline: React.FC<TimelineProps> = ({ events }) => {
  const getIcon = (type: TimelineEvent['type']) => {
    switch (type) {
      case 'email': return <Mail className="w-4 h-4" />;
      case 'call': return <Phone className="w-4 h-4" />;
      case 'note': return <FileText className="w-4 h-4" />;
      case 'meeting': return <Calendar className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getSentimentBadge = (sentiment: TimelineEvent['sentiment']) => {
    switch (sentiment) {
      case 'positive':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
            <CheckCircle className="w-3 h-3" /> Positive
          </span>
        );
      case 'urgent':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400 border border-rose-200 dark:border-rose-800">
            <AlertCircle className="w-3 h-3" /> Urgent
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
             Neutral
          </span>
        );
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      <div className="flex justify-between items-end mb-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Customer 360°</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Real-time interaction feed for Acme Corp.</p>
        </div>
        <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg shadow-lg shadow-indigo-500/20 transition-all">
          New Interaction
        </button>
      </div>

      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-700" />

        <div className="space-y-6">
          {events.map((event) => (
            <div key={event.id} className="relative pl-14">
              {/* Icon Bubble */}
              <div className="absolute left-3 -translate-x-1/2 top-4 w-8 h-8 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center z-10 text-slate-500 dark:text-slate-400 shadow-sm">
                {getIcon(event.type)}
              </div>

              <GlassCard className="p-5 hover:border-indigo-200 dark:hover:border-indigo-800 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 capitalize">
                      {event.type}
                    </span>
                    <span className="text-xs text-slate-400">{event.timestamp}</span>
                    <span className="text-xs text-slate-400">• by {event.author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {getSentimentBadge(event.sentiment)}
                    <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                  {event.content}
                </p>
                {event.type === 'email' && (
                   <div className="mt-3 flex gap-2">
                      <button className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline">Reply</button>
                      <button className="text-xs font-medium text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">View Thread</button>
                   </div>
                )}
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};