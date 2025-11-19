import React, { useState } from 'react';
import { AgendaItem } from '../types';
import { analyzeAgendaText } from '../services/geminiService';

interface AgendaAnalyzerProps {
  onAnalysisComplete: (items: AgendaItem[], rawText: string) => void;
  onCancel: () => void;
}

const AgendaAnalyzer: React.FC<AgendaAnalyzerProps> = ({ onAnalysisComplete, onCancel }) => {
  const [text, setText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!text.trim()) {
      setError("Please paste some text first.");
      return;
    }
    
    setIsLoading(true);
    setError('');

    try {
      // Artificial delay for UX if text is very short, but Gemini is usually fast
      const items = await analyzeAgendaText(text);
      if (items && items.length > 0) {
        onAnalysisComplete(items, text);
      } else {
        setError("Could not extract valid agenda items. Please try pasting a different text.");
      }
    } catch (e) {
      setError("An error occurred while analyzing the agenda.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 px-4">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-civic-100 rounded-full mb-4 text-civic-600">
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Analyze Your City's Agenda</h2>
          <p className="text-slate-600 mt-2">Paste the text from a PDF or website below. Gemini will extract key items, simplify the language, and tell you why it matters.</p>
        </div>

        <div className="space-y-4">
          <textarea
            className="w-full h-64 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-civic-500 outline-none transition-all text-sm font-mono text-slate-700"
            placeholder="Paste agenda text here... (e.g. 'Item 4.1: Ordinance to rezone 500 Main St...')"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          
          {error && (
            <div className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 mr-2">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          <div className="flex gap-4 pt-2">
            <button 
              onClick={onCancel}
              className="flex-1 px-6 py-3 bg-white border border-slate-200 text-slate-700 font-medium rounded-xl hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={handleAnalyze}
              disabled={isLoading || !text}
              className="flex-1 px-6 py-3 bg-civic-600 text-white font-medium rounded-xl hover:bg-civic-700 transition-all shadow-lg hover:shadow-civic-500/30 disabled:opacity-50 disabled:shadow-none flex items-center justify-center"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Analyzing...
                </>
              ) : (
                'Generate Insights'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgendaAnalyzer;