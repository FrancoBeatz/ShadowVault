import React, { useEffect, useState } from 'react';
import { ViewState, SystemStats } from '../types';
import { getArticles, calculateStorage } from '../services/storageService';
import { Activity, Database, Wifi, Shield, HardDrive } from 'lucide-react';

interface DashboardProps {
  changeView: (view: ViewState) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ changeView }) => {
  const [stats, setStats] = useState<SystemStats>({
    totalDocs: 0,
    usedStorage: '0 B',
    lastSync: 'NEVER',
    connectionStatus: 'ONLINE'
  });

  useEffect(() => {
    const articles = getArticles();
    setStats({
      totalDocs: articles.length,
      usedStorage: calculateStorage(),
      lastSync: new Date().toLocaleTimeString(),
      connectionStatus: navigator.onLine ? 'ONLINE' : 'OFFLINE'
    });

    const handleOnline = () => setStats(s => ({ ...s, connectionStatus: 'ONLINE' }));
    const handleOffline = () => setStats(s => ({ ...s, connectionStatus: 'OFFLINE' }));

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Stat Card 1 */}
        <div className="bg-cyber-gray border border-cyber-dimRed p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-50 transition-opacity">
            <Activity size={48} className="text-cyber-red" />
          </div>
          <h3 className="text-cyber-white/60 font-mono text-sm uppercase mb-2">System Status</h3>
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${stats.connectionStatus === 'ONLINE' ? 'bg-green-500 shadow-[0_0_10px_#0f0]' : 'bg-red-500 shadow-[0_0_10px_#f00]'}`}></div>
            <span className="text-2xl font-display font-bold text-cyber-white">{stats.connectionStatus}</span>
          </div>
        </div>

        {/* Stat Card 2 */}
        <div className="bg-cyber-gray border border-cyber-dimRed p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-50 transition-opacity">
            <Database size={48} className="text-cyber-red" />
          </div>
          <h3 className="text-cyber-white/60 font-mono text-sm uppercase mb-2">Vault Items</h3>
          <span className="text-4xl font-display font-bold text-cyber-red">{stats.totalDocs}</span>
        </div>

         {/* Stat Card 3 */}
         <div className="bg-cyber-gray border border-cyber-dimRed p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-50 transition-opacity">
            <HardDrive size={48} className="text-cyber-red" />
          </div>
          <h3 className="text-cyber-white/60 font-mono text-sm uppercase mb-2">Storage Used</h3>
          <span className="text-2xl font-display font-bold text-cyber-white">{stats.usedStorage}</span>
        </div>

        {/* Stat Card 4 */}
        <div className="bg-cyber-gray border border-cyber-dimRed p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-50 transition-opacity">
            <Shield size={48} className="text-cyber-red" />
          </div>
          <h3 className="text-cyber-white/60 font-mono text-sm uppercase mb-2">Security Level</h3>
          <span className="text-2xl font-display font-bold text-cyber-white">ENCRYPTED</span>
        </div>
      </div>

      {/* Decorative Grid */}
      <div className="relative border border-cyber-dimRed/30 h-64 bg-black/50 p-6 flex flex-col items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,0,60,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,0,60,0.05)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4 neon-text">
            READY TO EXTRACT
          </h2>
          <p className="text-gray-400 font-mono mb-8">
            Connect to any network. Mine the data. Disconnect. <br/>
            Your offline knowledge vault awaits new sectors.
          </p>
          <button 
            onClick={() => changeView(ViewState.MINER)}
            className="group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-md bg-cyber-red px-6 font-medium text-neutral-50 transition-all duration-300 hover:w-56 hover:bg-red-600"
          >
            <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-100%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(100%)]">
              <div className="relative h-full w-8 bg-white/20"></div>
            </div>
            <span className="mr-2">INITIATE EXTRACTION</span>
            <Wifi size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
