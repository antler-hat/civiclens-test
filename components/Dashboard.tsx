import React, { useState } from 'react';
import { Meeting } from '../types';
import MeetingCard from './MeetingCard';
import ChatWidget from './ChatWidget';

interface DashboardProps {
  upcomingMeeting: Meeting;
  pastMeeting: Meeting;
  rawAgendaText: string;
  pastRawAgendaText: string;
}

const Dashboard: React.FC<DashboardProps> = ({ upcomingMeeting, pastMeeting, rawAgendaText, pastRawAgendaText }) => {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');
  
  const meeting = activeTab === 'upcoming' ? upcomingMeeting : pastMeeting;
  const textContext = activeTab === 'upcoming' ? rawAgendaText : pastRawAgendaText;
  const daysUntil = Math.ceil((new Date(upcomingMeeting.date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-32">
      
      {/* Tab Navigation */}
      <div className="flex justify-center mb-8">
        <div className="bg-slate-100/80 backdrop-blur p-1 rounded-xl inline-flex items-center">
          <button 
            onClick={() => setActiveTab('upcoming')}
            className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
              activeTab === 'upcoming' 
              ? 'bg-white text-civic-600 shadow-sm' 
              : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Upcoming Meeting
          </button>
          <button 
            onClick={() => setActiveTab('past')}
            className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
              activeTab === 'past' 
              ? 'bg-white text-slate-800 shadow-sm' 
              : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Last Meeting Results
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="grid lg:grid-cols-3 gap-8 mb-12">
        <div className={`lg:col-span-2 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden transition-colors duration-500 ${
          activeTab === 'upcoming' 
            ? 'bg-gradient-to-br from-civic-900 to-civic-800' 
            : 'bg-gradient-to-br from-slate-800 to-slate-700'
        }`}>
          <div className={`absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse ${
            activeTab === 'upcoming' ? 'bg-civic-500' : 'bg-purple-500'
          }`}></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium tracking-wider uppercase">
                {meeting.type === 'Upcoming' ? 'Next Meeting' : 'Meeting Recap'}
              </span>
              <span className="text-white/70 text-sm font-medium">{meeting.type === 'Upcoming' ? 'Regular Session' : 'Minutes Approved'}</span>
            </div>
            
            <h2 className="text-4xl font-bold mb-4 leading-tight">
              {activeTab === 'upcoming' ? 'City Council Regular Session' : 'Decisions & Outcomes'}
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl">
              {activeTab === 'upcoming' 
                ? 'Key discussions include the new downtown zoning ordinance and the 2025 parks renovation budget.' 
                : 'The council voted on 5 items. Major approvals include the affordable housing grant and the new library annex.'
              }
            </p>

            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3 backdrop-blur-sm border border-white/10">
                 <svg className="w-6 h-6 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                 </svg>
                 <div>
                   <p className="text-xs text-white/70 uppercase">Date</p>
                   <p className="font-semibold">{new Date(meeting.date).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</p>
                 </div>
              </div>
              
              <div className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3 backdrop-blur-sm border border-white/10">
                 <svg className="w-6 h-6 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                 </svg>
                 <div>
                   <p className="text-xs text-white/70 uppercase">Time</p>
                   <p className="font-semibold">{meeting.time}</p>
                 </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 flex flex-col justify-between">
           {activeTab === 'upcoming' ? (
             <div>
               <h3 className="text-lg font-bold text-slate-900 mb-1">Get Involved</h3>
               <p className="text-slate-500 text-sm mb-6">You have a right to speak on these items.</p>
               
               <div className="space-y-3">
                 <a href="#" className="block p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors flex items-center group">
                   <div className="bg-white p-2 rounded-lg shadow-sm mr-3 text-civic-600 group-hover:text-civic-700">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                   </div>
                   <span className="text-sm font-medium text-slate-700">Watch Live Stream</span>
                 </a>
                 <a href="#" className="block p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors flex items-center group">
                   <div className="bg-white p-2 rounded-lg shadow-sm mr-3 text-civic-600 group-hover:text-civic-700">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                      </svg>
                   </div>
                   <span className="text-sm font-medium text-slate-700">Register to Speak</span>
                 </a>
               </div>
             </div>
           ) : (
             <div>
               <h3 className="text-lg font-bold text-slate-900 mb-1">Meeting Highlights</h3>
               <p className="text-slate-500 text-sm mb-6">Quick stats from last session.</p>
               
               <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 text-center">
                     <p className="text-3xl font-bold text-emerald-600">4</p>
                     <p className="text-xs font-medium text-emerald-800 uppercase mt-1">Approved</p>
                  </div>
                  <div className="p-4 bg-rose-50 rounded-2xl border border-rose-100 text-center">
                     <p className="text-3xl font-bold text-rose-600">1</p>
                     <p className="text-xs font-medium text-rose-800 uppercase mt-1">Rejected</p>
                  </div>
               </div>
             </div>
           )}
           
           <div className="mt-6 pt-6 border-t border-slate-100">
             <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-600">{activeTab === 'upcoming' ? 'Countdown' : 'Next Session'}</span>
                <span className="text-sm font-bold text-civic-600">{activeTab === 'upcoming' ? `${daysUntil} Days Left` : 'In 14 Days'}</span>
             </div>
             <div className="w-full bg-slate-100 rounded-full h-2">
               <div className={`h-2 rounded-full ${activeTab === 'upcoming' ? 'bg-civic-500 w-3/4' : 'bg-slate-400 w-full opacity-30'}`}></div>
             </div>
           </div>
        </div>
      </div>

      {/* Content Split */}
      <div className="grid lg:grid-cols-4 gap-8">
        {/* Main Agenda */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-slate-900">
              {activeTab === 'upcoming' ? 'High Impact Items' : 'Decisions & Votes'}
            </h3>
            {activeTab === 'upcoming' && (
              <div className="flex gap-2">
                <span className="px-3 py-1 text-xs font-medium bg-white border border-slate-200 rounded-full text-slate-600">Sort by Impact</span>
              </div>
            )}
          </div>

          {meeting.agendaItems.map((item) => (
            <MeetingCard key={item.id} item={item} />
          ))}
        </div>

        {/* Sidebar / Stats */}
        <div className="hidden lg:block space-y-6">
           <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm sticky top-24">
             <h4 className="font-bold text-slate-900 mb-4">Topic Breakdown</h4>
             <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600">Zoning</span>
                    <span className="font-medium text-slate-900">45%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '45%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600">Budget</span>
                    <span className="font-medium text-slate-900">30%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div className="bg-green-500 h-1.5 rounded-full" style={{ width: '30%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600">Public Safety</span>
                    <span className="font-medium text-slate-900">25%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div className="bg-orange-500 h-1.5 rounded-full" style={{ width: '25%' }}></div>
                  </div>
                </div>
             </div>
             
             <div className="mt-6 p-4 bg-slate-50 rounded-lg text-sm text-slate-600">
                <p className="mb-2 font-medium text-slate-900">Did you know?</p>
                <p>{activeTab === 'upcoming' 
                  ? 'Zoning items require a public hearing. Your spoken testimony is recorded in the official minutes.'
                  : 'You can appeal certain council decisions within 10 days of the vote.'
                }</p>
             </div>
           </div>
        </div>
      </div>

      <ChatWidget contextText={textContext} key={activeTab} />
    </div>
  );
};

export default Dashboard;