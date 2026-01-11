
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <i className="fas fa-brain text-white text-xl"></i>
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Gemini Hub
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Início</a>
          <a href="#search" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Pesquisa</a>
          <a href="#" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Sobre</a>
          <button className="px-5 py-2 bg-white text-slate-900 rounded-full text-sm font-semibold hover:bg-slate-200 transition-all active:scale-95">
            Começar
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
