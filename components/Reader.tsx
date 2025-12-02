import React from 'react';
import { Article } from '../types';
import { ArrowLeft, Clock, Save } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface ReaderProps {
  article: Article;
  onBack: () => void;
}

export const Reader: React.FC<ReaderProps> = ({ article, onBack }) => {
  return (
    <div className="animate-fade-in max-w-4xl mx-auto pb-20">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-gray-400 hover:text-cyber-red mb-6 transition-colors font-mono text-sm group"
      >
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        RETURN TO VAULT
      </button>

      <article className="bg-cyber-black md:border border-gray-800 p-0 md:p-10 shadow-2xl">
        <header className="mb-8 border-b border-cyber-red/30 pb-6">
          <div className="flex items-center gap-4 mb-4 text-xs font-mono text-gray-500 uppercase tracking-widest">
            <span className="text-cyber-red flex items-center gap-1">
              <Save size={12} /> SAVED OFFLINE
            </span>
            <span className="flex items-center gap-1">
              <Clock size={12} /> {new Date(article.createdAt).toLocaleDateString()}
            </span>
            <span>{article.category}</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-white mb-4 leading-tight">
            {article.title}
          </h1>
          <p className="text-lg text-gray-400 italic border-l-4 border-cyber-red pl-4">
            {article.summary}
          </p>
        </header>

        <div className="prose prose-invert prose-red max-w-none font-sans">
            {/* 
              In a real app, I'd use a markdown renderer library. 
              Here I'm doing a simple render, but ideally use react-markdown. 
              I will simulate the markdown structure visually since I can't install deps dynamically 
              beyond what is standard, but wait, standard React dev usually includes these.
              Since I can't use `react-markdown` import if not in package.json, 
              I'll render raw text gracefully or simulate it. 
              However, for this demo, I will render the text with whitespace preservation.
            */}
            <div className="whitespace-pre-wrap leading-relaxed text-gray-300">
              {article.content}
            </div>
        </div>
      </article>
      
      <div className="mt-12 flex justify-center">
        <div className="text-xs font-mono text-gray-600">
           /// END OF FILE ///
        </div>
      </div>
    </div>
  );
};
