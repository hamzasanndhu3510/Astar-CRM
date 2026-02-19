import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`
        bg-white/70 dark:bg-slate-800/60
        backdrop-blur-md
        border border-white/20 dark:border-slate-700/50
        shadow-lg dark:shadow-slate-900/20
        rounded-xl
        transition-all duration-300
        ${className}
      `}
    >
      {children}
    </div>
  );
};