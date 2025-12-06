import React from 'react';
import { ParsedResponse } from '../types';
import { UI_LABELS } from '../constants';
import { BookIcon, SparklesIcon, InfoIcon } from './Icons';

interface ResultCardProps {
  data: ParsedResponse;
}

const ResultCard: React.FC<ResultCardProps> = ({ data }) => {
  return (
    <div className="w-full max-w-3xl mx-auto space-y-6 pb-20 animate-fade-in-up">
      
      {/* Hero Section: Word, Meaning */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-slate-100">
        <div className="bg-gradient-to-r from-brand-500 to-brand-600 p-6 text-white relative">
          <div className="flex justify-between items-start">
            <div>
              <span className="inline-block px-2 py-1 bg-white/20 rounded-md text-xs font-semibold uppercase tracking-wider mb-2">
                {data.wordType}
              </span>
              <h1 className="text-4xl md:text-5xl font-bold font-display tracking-tight mb-2">
                {data.word}
              </h1>
            </div>
            <div className="text-4xl opacity-20 absolute right-4 top-4">
              🇸🇦
            </div>
          </div>
        </div>
        
        <div className="p-6 md:p-8">
          <div className="mb-6">
            <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-2">
              {UI_LABELS.meaning}
            </h2>
            <p className="text-2xl font-medium text-slate-800 font-arabic" dir="auto">
              {data.arabicMeaning}
            </p>
          </div>

          <div className="bg-brand-50 rounded-xl p-5 border border-brand-100">
             <div className="flex items-start space-x-3">
               <div className="mt-1 text-brand-600 bg-white p-2 rounded-full shadow-sm">
                  <SparklesIcon className="w-5 h-5" />
               </div>
               <div className="w-full">
                  <h3 className="font-bold text-brand-800 mb-1">{UI_LABELS.explanation}</h3>
                  <p className="text-slate-700 leading-relaxed whitespace-pre-wrap font-arabic" dir="auto">
                    {data.explanation}
                  </p>
               </div>
             </div>
          </div>
        </div>
      </div>

      {/* Synonyms */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-100">
         <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-3">
           {UI_LABELS.synonyms}
         </h3>
         <div className="flex flex-wrap gap-2">
           {data.synonyms.map((syn, idx) => (
             <span key={idx} className="bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors cursor-default font-arabic">
               {syn}
             </span>
           ))}
            {data.synonyms.length === 0 && <span className="text-slate-400 italic">No synonyms available</span>}
         </div>
      </div>

      {/* Usage Notes */}
      <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-amber-400">
        <div className="flex items-start space-x-3">
           <InfoIcon className="w-6 h-6 text-amber-500 shrink-0" />
           <div className="w-full">
             <h3 className="font-bold text-slate-800 text-lg mb-2">{UI_LABELS.usageNotes}</h3>
             <p className="text-slate-700 whitespace-pre-line leading-relaxed font-arabic" dir="auto">{data.usageNotes}</p>
           </div>
        </div>
      </div>

      {/* Examples Section */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="bg-slate-50 border-b border-slate-100 p-4 flex items-center space-x-2">
          <BookIcon className="w-5 h-5 text-slate-400" />
          <h3 className="font-semibold text-slate-700">{UI_LABELS.examples}</h3>
        </div>
        <div className="divide-y divide-slate-100">
          {data.examples.map((example, idx) => (
            <div key={idx} className="p-5 hover:bg-slate-50 transition-colors">
              <p className="text-lg text-slate-800 font-medium mb-1 font-display">"{example.english}"</p>
              <p className="text-slate-500 font-arabic text-lg mt-1" dir="rtl">🇸🇦 {example.arabic}</p>
            </div>
          ))}
          {data.examples.length === 0 && <div className="p-5 text-slate-400 italic">No examples available</div>}
        </div>
      </div>

    </div>
  );
};

export default ResultCard;