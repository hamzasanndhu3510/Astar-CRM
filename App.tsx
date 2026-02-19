import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Header } from './components/Layout/Header';
import { Sidebar } from './components/Layout/Sidebar';
import { BottomNav } from './components/Layout/BottomNav';
import { Timeline } from './components/CRM/Timeline';
import { Pipeline } from './components/CRM/Pipeline';
import { Inbox } from './components/CRM/Inbox';
import { Dashboard } from './components/Dashboard/Dashboard';
import { ViewState } from './types';
import { currentUser, aiNodes, timelineEvents, deals, conversations } from './services/mockData';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard deals={deals} />;
      case 'timeline':
        return <Timeline events={timelineEvents} />;
      case 'pipeline':
        return <Pipeline deals={deals} />;
      case 'inbox':
        return <Inbox conversations={conversations} />;
      default:
        return <Dashboard deals={deals} />;
    }
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col bg-light-bg dark:bg-dark-bg text-slate-900 dark:text-slate-100 font-sans selection:bg-indigo-500/30 transition-colors duration-300">
        
        <Header user={currentUser} />

        <div className="flex flex-1 overflow-hidden relative">
          <Sidebar 
            currentView={currentView} 
            onNavigate={setCurrentView} 
            aiNodes={aiNodes} 
          />

          <main className="flex-1 flex flex-col relative overflow-hidden h-[calc(100vh-4rem)]">
             {/* Background Gradients for Glassmorphism depth */}
             <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[100px] pointer-events-none mix-blend-multiply dark:mix-blend-screen" />
             <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-blue-500/20 rounded-full blur-[80px] pointer-events-none mix-blend-multiply dark:mix-blend-screen" />

            {renderView()}
          </main>
        </div>

        <BottomNav currentView={currentView} onNavigate={setCurrentView} />
      </div>
    </ThemeProvider>
  );
};

export default App;