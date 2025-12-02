import React, { useState } from 'react';
import { ViewState, Article } from './types';
import { Dashboard } from './components/Dashboard';
import { Miner } from './components/Miner';
import { Vault } from './components/Vault';
import { Reader } from './components/Reader';
import { Box, Layers, Shield } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const navigateTo = (view: ViewState) => {
    setCurrentView(view);
    if (view !== ViewState.READER) {
      setSelectedArticle(null);
    }
  };

  const openReader = (article: Article) => {
    setSelectedArticle(article);
    setCurrentView(ViewState.READER);
  };

  return (
    <div className="min-h-screen bg-cyber-black text-gray-200 flex flex-col md:flex-row font-sans selection:bg-cyber-red selection:text-white">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-20 lg:w-64 bg-black border-r border-gray-900 flex flex-col sticky top-0 md:h-screen z-50">
        <div className="p-6 border-b border-gray-900 flex items-center justify-between md:justify-center lg:justify-start">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 bg-cyber-red rotate-45 flex items-center justify-center shadow-[0_0_10px_#ff003c]">
                <Shield size={16} className="text-white -rotate-45" />
             </div>
             <span className="font-display font-bold text-xl tracking-wider md:hidden lg:block">SHADOW<span className="text-cyber-red">VAULT</span></span>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 flex flex-row md:flex-col overflow-x-auto md:overflow-visible">
          <NavButton 
            active={currentView === ViewState.DASHBOARD} 
            onClick={() => navigateTo(ViewState.DASHBOARD)} 
            icon={<Box size={20} />} 
            label="DASHBOARD" 
          />
          <NavButton 
            active={currentView === ViewState.MINER} 
            onClick={() => navigateTo(ViewState.MINER)} 
            icon={<Layers size={20} />} 
            label="DATA MINER" 
          />
          <NavButton 
            active={currentView === ViewState.VAULT || currentView === ViewState.READER} 
            onClick={() => navigateTo(ViewState.VAULT)} 
            icon={<Shield size={20} />} 
            label="VAULT STORAGE" 
          />
        </nav>

        <div className="p-6 text-xs text-gray-700 font-mono hidden md:block border-t border-gray-900">
          <p>VER: 2.5.0-FLASH</p>
          <p>STATUS: UNCONNECTED</p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto h-[calc(100vh-80px)] md:h-screen relative bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gray-900 via-black to-black">
        {/* Header Overlay */}
        <div className="sticky top-0 z-40 bg-black/80 backdrop-blur-md border-b border-gray-800 p-4 flex justify-between items-center md:hidden">
          <span className="font-mono text-xs text-cyber-red">SYSTEM // ONLINE</span>
        </div>

        <div className="p-6 lg:p-12 max-w-7xl mx-auto">
          {currentView === ViewState.DASHBOARD && <Dashboard changeView={navigateTo} />}
          {currentView === ViewState.MINER && <Miner onComplete={navigateTo} />}
          {currentView === ViewState.VAULT && <Vault onSelect={openReader} />}
          {currentView === ViewState.READER && selectedArticle && (
            <Reader article={selectedArticle} onBack={() => navigateTo(ViewState.VAULT)} />
          )}
        </div>
      </main>
    </div>
  );
};

const NavButton = ({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) => (
  <button
    onClick={onClick}
    className={`
      flex items-center gap-3 px-4 py-3 w-full transition-all duration-300 rounded md:rounded-none group whitespace-nowrap
      ${active 
        ? 'bg-cyber-red/10 text-cyber-red border-l-0 md:border-l-2 border-cyber-red' 
        : 'text-gray-500 hover:text-gray-200 hover:bg-white/5'}
    `}
  >
    <span className={`${active ? 'text-cyber-red drop-shadow-[0_0_5px_rgba(255,0,60,0.8)]' : ''}`}>
      {icon}
    </span>
    <span className="font-mono text-sm tracking-wide md:hidden lg:block font-bold">{label}</span>
  </button>
);

export default App;
