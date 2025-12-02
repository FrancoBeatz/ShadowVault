import React, { useState, useEffect } from 'react';
import { Article, ViewState } from '../types';
import { getArticles, deleteArticle } from '../services/storageService';
import { FileText, Trash2, Search, Zap } from 'lucide-react';

interface VaultProps {
  onSelect: (article: Article) => void;
}

export const Vault: React.FC<VaultProps> = ({ onSelect }) => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    setArticles(getArticles());
  }, []);

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    deleteArticle(id);
    setArticles(getArticles());
  };

  const filtered = articles.filter(a => 
    a.title.toLowerCase().includes(filter.toLowerCase()) || 
    a.category.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4 border-b border-cyber-gray pb-4">
        <div>
           <h2 className="text-3xl font-display font-bold text-white flex items-center gap-3">
            <Zap className="text-yellow-500" />
            LOCAL VAULT
           </h2>
           <p className="text-gray-400 font-mono text-xs mt-1">
             OFFLINE STORAGE • {articles.length} FILES SECURED
           </p>
        </div>
        
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={16} />
          <input 
            type="text" 
            placeholder="Search database..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full bg-cyber-dark border border-cyber-gray rounded pl-10 pr-4 py-2 text-sm text-white focus:border-cyber-red focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-gray-800 rounded">
          <p className="text-gray-600 font-mono">NO DATA FRAGMENTS FOUND</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filtered.map(article => (
            <div 
              key={article.id}
              onClick={() => onSelect(article)}
              className="bg-cyber-gray/30 border-l-2 border-transparent hover:border-cyber-red p-4 cursor-pointer transition-all hover:bg-cyber-gray group relative"
            >
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold bg-cyber-dimRed text-red-200 px-2 py-0.5 rounded uppercase tracking-wider">
                      {article.category}
                    </span>
                    <span className="text-xs text-gray-500 font-mono">
                      {(article.size / 1024).toFixed(2)} KB
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-100 group-hover:text-cyber-red transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-sm text-gray-400 line-clamp-2 max-w-2xl">
                    {article.summary}
                  </p>
                </div>
                
                <button 
                  onClick={(e) => handleDelete(e, article.id)}
                  className="p-2 text-gray-600 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                  title="Delete Data"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
