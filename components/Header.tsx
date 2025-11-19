import React from 'react';
import { ViewState } from '../types';

interface HeaderProps {
  onViewChange: (view: ViewState) => void;
  currentView: ViewState;
}

const Header: React.FC<HeaderProps> = ({ onViewChange, currentView }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onViewChange(ViewState.DASHBOARD)}>
          <div className="bg-civic-600 text-white p-1.5 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">Civic<span className="text-civic-600">Lens</span></h1>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => onViewChange(ViewState.ANALYZER)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              currentView === ViewState.ANALYZER 
              ? 'bg-civic-100 text-civic-800' 
              : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Analyze Custom Agenda
          </button>
          <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 text-xs font-bold">
            JD
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;