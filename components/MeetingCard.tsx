import React, { useState } from 'react';
import { AgendaItem } from '../types';
import { generateDraftEmail } from '../services/geminiService';

interface MeetingCardProps {
  item: AgendaItem;
}

const MeetingCard: React.FC<MeetingCardProps> = ({ item }) => {
  const [expanded, setExpanded] = useState(false);
  const [drafting, setDrafting] = useState(false);
  const [emailDraft, setEmailDraft] = useState<string | null>(null);

  const handleDraft = async (stance: 'Support' | 'Oppose') => {
    setDrafting(true);
    setEmailDraft(null);
    const draft = await generateDraftEmail(item, stance);
    setEmailDraft(draft);
    setDrafting(false);
  };

  const impactColor = {
    High: 'bg-red-100 text-red-800 border-red-200',
    Medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    Low: 'bg-green-100 text-green-800 border-green-200',
  }[item.impactLevel];

  const outcomeColor = item.outcome ? {
    Approved: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    Rejected: 'bg-rose-100 text-rose-800 border-rose-200',
    Tabled: 'bg-slate-100 text-slate-800 border-slate-200',
  }[item.outcome] : '';

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden mb-4">
      <div className="p-6 cursor-pointer" onClick={() => setExpanded(!expanded)}>
        <div className="flex justify-between items-start mb-2">
          <div className="flex gap-2">
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${impactColor}`}>
              {item.impactLevel} Impact
            </span>
            {item.outcome && (
               <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide border flex items-center gap-1 ${outcomeColor}`}>
                 {item.outcome === 'Approved' && (
                   <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                 )}
                 {item.outcome === 'Rejected' && (
                   <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                 )}
                 {item.outcome}
               </span>
            )}
          </div>
          <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">{item.category}</span>
        </div>
        <h3 className="text-lg font-semibold text-slate-900 mb-2">{item.title}</h3>
        <p className="text-slate-600 text-sm leading-relaxed">{item.summary}</p>
        
        <div className="mt-4 flex items-center text-civic-600 text-sm font-medium">
          {expanded ? 'Show Less' : (item.outcome ? 'View Voting Details' : 'Read Analysis & Take Action')}
          <svg className={`w-4 h-4 ml-1 transition-transform ${expanded ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {expanded && (
        <div className="bg-slate-50 border-t border-slate-100 p-6 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center">
                <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span> Arguments For
              </h4>
              <ul className="space-y-2">
                {item.pros.map((pro, i) => (
                  <li key={i} className="text-sm text-slate-700 flex items-start">
                    <svg className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {pro}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center">
                 <span className="w-2 h-2 rounded-full bg-red-500 mr-2"></span> Arguments Against
              </h4>
              <ul className="space-y-2">
                {item.cons.map((con, i) => (
                  <li key={i} className="text-sm text-slate-700 flex items-start">
                    <svg className="w-4 h-4 text-red-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    {con}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Action Area */}
          <div className="bg-white rounded-lg border border-slate-200 p-4">
            {item.outcome ? (
              // Past Meeting View
              <div>
                 <h4 className="text-sm font-bold text-slate-900 mb-3">Council Decision</h4>
                 <p className="text-sm text-slate-600 mb-3">
                   This item was <span className="font-bold lowercase">{item.outcome}</span> by the City Council.
                   The motion passed with a vote of 7-2.
                 </p>
                 <div className="flex gap-2">
                   <button className="text-civic-600 text-sm font-medium hover:underline flex items-center">
                     View Official Minutes
                     <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                     </svg>
                   </button>
                 </div>
              </div>
            ) : (
              // Upcoming Meeting View
              <>
                <h4 className="text-sm font-bold text-slate-900 mb-3">Make Your Voice Heard</h4>
                
                {!emailDraft ? (
                  <div className="flex gap-3">
                    <button 
                      onClick={() => handleDraft('Support')}
                      disabled={drafting}
                      className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 py-2 px-4 rounded-md text-sm font-medium transition-colors flex items-center justify-center gap-2"
                    >
                      {drafting ? 'Writing...' : 'Draft Support Email'}
                    </button>
                    <button 
                      onClick={() => handleDraft('Oppose')}
                      disabled={drafting}
                      className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 py-2 px-4 rounded-md text-sm font-medium transition-colors flex items-center justify-center gap-2"
                    >
                      {drafting ? 'Writing...' : 'Draft Opposition Email'}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <textarea 
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-md text-sm font-mono text-slate-700 focus:ring-2 focus:ring-civic-500 outline-none"
                      rows={6}
                      defaultValue={emailDraft}
                    />
                    <div className="flex justify-end gap-3">
                      <button 
                        onClick={() => setEmailDraft(null)}
                        className="text-slate-500 text-sm hover:text-slate-700"
                      >
                        Discard
                      </button>
                      <button 
                        className="bg-civic-600 hover:bg-civic-700 text-white py-2 px-4 rounded-md text-sm font-medium shadow-sm"
                        onClick={() => alert("In a real app, this would open your mail client!")}
                      >
                        Open in Mail App
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MeetingCard;