
import React, { useState } from 'react';
import { performSearch } from '../services/geminiService';
import { SearchResult } from '../types';

const SearchInterface: React.FC = () => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<SearchResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setResult({ query, answer: '', urls: [], loading: true });

    try {
      const { answer, urls } = await performSearch(query);
      setResult({ query, answer, urls, loading: false });
    } catch (error) {
      setResult({ 
        query, 
        answer: 'Erro ao processar sua pesquisa. Verifique sua conexão ou tente novamente.', 
        urls: [], 
        loading: false 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="search" className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Descubra o mundo com <br />
            <span className="text-blue-500">Inteligência Artificial</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto">
            Pesquise qualquer coisa em tempo real usando o poder do Gemini 3 Pro. Obtenha respostas fundamentadas e fontes confiáveis.
          </p>
        </div>

        <form onSubmit={handleSearch} className="relative group mb-16">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="O que você quer descobrir hoje?"
            className="w-full bg-slate-800/50 border border-slate-700 text-white rounded-2xl py-5 px-6 pl-14 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-lg shadow-2xl"
          />
          <i className="fas fa-search absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 transition-colors"></i>
          <button
            disabled={loading}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-xl font-medium transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {loading ? <i className="fas fa-spinner fa-spin"></i> : 'Pesquisar'}
          </button>
        </form>

        {result && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="glass rounded-3xl p-8 shadow-xl">
              <h3 className="text-blue-400 text-sm font-bold uppercase tracking-widest mb-4">Resposta Gerada</h3>
              {result.loading ? (
                <div className="space-y-4">
                  <div className="h-4 bg-slate-700 rounded-full w-full animate-pulse"></div>
                  <div className="h-4 bg-slate-700 rounded-full w-3/4 animate-pulse"></div>
                  <div className="h-4 bg-slate-700 rounded-full w-5/6 animate-pulse"></div>
                </div>
              ) : (
                <p className="text-slate-200 text-lg leading-relaxed whitespace-pre-wrap">
                  {result.answer}
                </p>
              )}
            </div>

            {!result.loading && result.urls.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-slate-400 text-sm font-bold uppercase tracking-widest px-2">Fontes Consultadas</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {result.urls.map((url, idx) => (
                    <a
                      key={idx}
                      href={url.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass p-4 rounded-2xl border border-white/5 hover:border-blue-500/50 transition-all group flex items-start gap-4"
                    >
                      <div className="w-10 h-10 rounded-lg bg-slate-700/50 flex items-center justify-center shrink-0 group-hover:bg-blue-500/20 transition-colors">
                        <i className="fas fa-link text-slate-400 group-hover:text-blue-400"></i>
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-slate-200 font-medium truncate group-hover:text-white">{url.title}</p>
                        <p className="text-slate-500 text-xs truncate">{url.uri}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default SearchInterface;
