import React, { useState } from 'react';
import { generateKnowledgePacket } from '../services/geminiService';
import { saveArticle } from '../services/storageService';
import { Button } from './Button';
import { ViewState } from '../types';
import { Download, Wifi, AlertTriangle, CheckCircle } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid'; // Since we can't install uuid, I'll mock it below or use random string

const generateId = () => Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);

interface MinerProps {
  onComplete: (view: ViewState) => void;
}

export const Miner: React.FC<MinerProps> = ({ onComplete }) => {
  const [topic, setTopic] = useState('');
  const [status, setStatus] = useState<'IDLE' | 'SCANNING' | 'MINING' | 'COMPLETED' | 'ERROR'>('IDLE');
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (msg: string) => setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`].slice(-6));

  const handleMine = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setStatus('SCANNING');
    setLogs([]);
    addLog(`Target acquired: ${topic}`);
    addLog("Initializing Gemini Protocol...");

    try {
      setTimeout(async () => {
        setStatus('MINING');
        addLog("Bypassing firewalls...");
        addLog("Extracting data packets from grid...");

        try {
          const data = await generateKnowledgePacket(topic);
          
          addLog("Compiling raw data...");
          addLog("Optimizing for offline storage...");

          const article = {
            id: generateId(),
            title: data.title,
            summary: data.summary,
            content: data.content,
            category: data.category,
            createdAt: Date.now(),
            size: new Blob([data.content]).size,
            isOffline: true
          };

          saveArticle(article);
          
          setStatus('COMPLETED');
          addLog("Download Complete. Data secured in Vault.");
        } catch (err) {
          setStatus('ERROR');
          addLog("CRITICAL FAILURE: Signal Lost.");
        }
      }, 1500); // Artificial delay for effect
    } catch (err) {
      setStatus('ERROR');
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="border-l-4 border-cyber-red pl-4">
        <h2 className="text-4xl font-display font-bold text-white mb-1">DATA MINER</h2>
        <p className="text-cyber-red font-mono text-sm">SECURE CONNECTION REQUIRED FOR INITIAL DOWNLOAD</p>
      </div>

      <form onSubmit={handleMine} className="space-y-4">
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-cyber-red to-purple-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative bg-black">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="ENTER TARGET KEYWORD (e.g., 'React Hooks', 'Wilderness First Aid')"
              className="w-full bg-cyber-gray/50 border border-cyber-gray text-white px-6 py-4 focus:outline-none focus:border-cyber-red focus:ring-1 focus:ring-cyber-red font-mono text-lg transition-all"
              disabled={status === 'MINING' || status === 'SCANNING'}
            />
          </div>
        </div>

        <div className="flex justify-end">
          <Button 
            type="submit" 
            isLoading={status === 'MINING' || status === 'SCANNING'}
            className="w-full sm:w-auto"
          >
            {status === 'IDLE' || status === 'ERROR' || status === 'COMPLETED' ? 'INITIATE DOWNLOAD' : 'EXTRACTING...'}
          </Button>
        </div>
      </form>

      {/* Terminal Output */}
      <div className="bg-black border border-cyber-dimRed p-4 font-mono text-sm min-h-[200px] rounded relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-cyber-red/20 animate-scan"></div>
        <div className="space-y-2 relative z-10">
          {logs.length === 0 && <span className="text-gray-600 animate-pulse">Waiting for target input...</span>}
          {logs.map((log, idx) => (
            <div key={idx} className="text-green-500 border-l-2 border-green-800 pl-2">
              <span className="text-gray-500 mr-2">{'>'}</span>
              {log}
            </div>
          ))}
          {status === 'MINING' && (
            <div className="text-cyber-red animate-pulse mt-4">
               Downloading packets... [||||||||||     ] 65%
            </div>
          )}
           {status === 'COMPLETED' && (
            <div className="mt-4 flex flex-col gap-4 items-center justify-center p-4 border border-green-500/30 bg-green-500/5">
              <CheckCircle size={40} className="text-green-500" />
              <p className="text-green-400 font-bold">DATA SUCCESSFULLY ARCHIVED</p>
              <Button variant="secondary" onClick={() => onComplete(ViewState.VAULT)}>
                OPEN VAULT
              </Button>
            </div>
          )}
           {status === 'ERROR' && (
            <div className="mt-4 flex items-center gap-2 text-red-500 font-bold">
              <AlertTriangle />
              <span>EXTRACTION FAILED. CHECK NETWORK UPLINK.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
