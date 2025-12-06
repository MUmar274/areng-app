import React, { useState, useRef, useEffect } from 'react';
import { geminiService } from './services/geminiService';
import { LoadingState, ParsedResponse } from './types';
import { UI_LABELS } from './constants';
import ResultCard from './components/ResultCard';
import { SearchIcon, SendIcon } from './components/Icons';

function App() {
  const [query, setQuery] = useState('');
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);
  const [result, setResult] = useState<ParsedResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  // Ref to scroll to results
  const resultRef = useRef<HTMLDivElement>(null);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;

    setLoadingState(LoadingState.LOADING);
    setError(null);
    setResult(null);

    try {
      const data = await geminiService.analyzeText(query);
      setResult(data);
      setLoadingState(LoadingState.SUCCESS);
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again. / حدث خطأ ما");
      setLoadingState(LoadingState.ERROR);
    }
  };

  // Scroll to results when loaded
  useEffect(() => {
    if (loadingState === LoadingState.SUCCESS && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [loadingState]);

  return (
    <div className="min-h-screen bg-brand-50 text-slate-900 font-sans selection:bg-brand-200 selection:text-brand-900">
      
      {/* Background decoration */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-lime-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 md:py-12 flex flex-col items-center min-h-screen">
        
        {/* Header */}
        <header className="text-center mb-10 md:mb-16">
          <div className="inline-block p-3 rounded-full bg-white shadow-sm mb-4 border border-brand-100">
            <span className="text-3xl">👩‍🏫</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-display text-slate-800 tracking-tight mb-3">
            Teacher <span className="text-brand-600">Khala</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-lg mx-auto font-medium">
            A gift from Muhammad Umer 🎁
            <br/>
            <span className="text-brand-600 text-sm opacity-90">Learning English is fun with a smile! 🌸</span>
          </p>
        </header>

        {/* Search Input */}
        <div className={`w-full max-w-2xl transition-all duration-500 ease-in-out ${loadingState === LoadingState.IDLE ? 'mb-0' : 'mb-8'}`}>
          <form onSubmit={handleSearch} className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 md:pl-6 flex items-center pointer-events-none">
              <SearchIcon className="h-6 w-6 text-brand-300 group-focus-within:text-brand-500 transition-colors" />
            </div>
            <input
              type="text"
              className="block w-full pl-14 md:pl-16 pr-24 py-5 md:py-6 bg-white border-2 border-brand-100 rounded-2xl shadow-xl shadow-brand-100/50 text-lg md:text-xl placeholder:text-slate-300 focus:outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-200 transition-all font-arabic truncate"
              placeholder={UI_LABELS.inputPlaceholder}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              disabled={loadingState === LoadingState.LOADING}
              dir="auto"
            />
            <button
              type="submit"
              disabled={loadingState === LoadingState.LOADING || !query.trim()}
              className="absolute right-3 top-3 bottom-3 bg-brand-500 hover:bg-brand-600 text-white font-medium rounded-xl px-4 md:px-6 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2 shadow-lg shadow-brand-500/30"
            >
              <span className="hidden md:inline">{UI_LABELS.button}</span>
              <SendIcon className="w-5 h-5" />
            </button>
          </form>
          
          {/* Quick Suggestions (Only show when idle) */}
          {loadingState === LoadingState.IDLE && (
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <span className="text-sm text-brand-400 font-medium mr-1 self-center">Try asking:</span>
              {['Piece of cake', 'Hang in there', 'Break a leg', 'Serendipity'].map((s) => (
                <button 
                  key={s}
                  onClick={() => { setQuery(s); }}
                  className="px-4 py-1.5 text-sm bg-white border border-brand-100 rounded-full text-slate-600 hover:border-brand-300 hover:text-brand-600 hover:bg-brand-50 transition-colors shadow-sm"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Loading State */}
        {loadingState === LoadingState.LOADING && (
          <div className="flex flex-col items-center justify-center py-20 space-y-4 animate-fade-in">
            <div className="w-16 h-16 border-4 border-brand-200 border-t-brand-500 rounded-full animate-spin"></div>
            <p className="text-brand-600 font-medium animate-pulse">Teacher Khala is thinking... 🤔</p>
          </div>
        )}

        {/* Error State */}
        {loadingState === LoadingState.ERROR && (
          <div className="w-full max-w-2xl bg-red-50 border border-red-200 rounded-xl p-6 text-center text-red-600 animate-fade-in shadow-sm">
            <p className="font-semibold">{error}</p>
          </div>
        )}

        {/* Success Result */}
        {loadingState === LoadingState.SUCCESS && result && (
          <div ref={resultRef} className="w-full">
            <ResultCard data={result} />
          </div>
        )}

        {/* Footer */}
        <footer className="mt-auto py-8 text-center text-slate-400 text-sm">
          <p>© {new Date().getFullYear()} Teacher Khala. Gift From Muhammad Umer 🎁</p>
        </footer>

      </div>
    </div>
  );
}

export default App;