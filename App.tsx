import React, { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import AgendaAnalyzer from './components/AgendaAnalyzer';
import { Meeting, ViewState, AgendaItem } from './types';

// Demo Data for "Metropolis" - UPCOMING
const DEMO_UPCOMING_ITEMS: AgendaItem[] = [
  {
    id: '1',
    title: 'Downtown Rezoning Initiative (Ord. 24-105)',
    description: 'A proposal to change zoning from Commercial to Mixed-Use High Density for the 500 block of Main St.',
    category: 'Zoning',
    impactLevel: 'High',
    summary: 'This ordinance would allow for the construction of 5-story apartment buildings with retail on the ground floor in the historic downtown district. It aims to increase housing density.',
    pros: ['Increases housing supply in the city center', 'Supports local businesses with more foot traffic', 'Modernizes aging infrastructure'],
    cons: ['Potential increase in traffic congestion', 'Concerns about parking availability', 'Change to the historic character of Main St']
  },
  {
    id: '2',
    title: 'Riverside Park Budget Allocation',
    description: 'Allocation of $2.5M for the renovation of Riverside Park facilities.',
    category: 'Budget',
    impactLevel: 'Medium',
    summary: 'The council will vote on allocating surplus funds to rebuild the playground, add lighting to walking paths, and repair the boat dock at Riverside Park.',
    pros: ['Improves public recreational spaces', 'Enhances safety with new lighting', 'Utilizes surplus funds effectively'],
    cons: ['High cost compared to other urgent needs', 'Construction will close park for 6 months', 'Maintenance costs will increase']
  },
  {
    id: '3',
    title: 'Police Body Camera Renewal Contract',
    description: 'Renewing the service contract for police body cameras and data storage.',
    category: 'Public Safety',
    impactLevel: 'High',
    summary: 'A 5-year, $1.2M contract renewal with Axon Enterprise for body-worn cameras and cloud storage evidence management.',
    pros: ['Ensures transparency in policing', 'Required by state law', 'Includes equipment upgrades'],
    cons: ['Contract cost has increased by 15%', 'Concerns over data privacy policies', 'Long-term vendor lock-in']
  }
];

// Demo Data for "Metropolis" - PAST
const DEMO_PAST_ITEMS: AgendaItem[] = [
  {
    id: 'p1',
    title: 'Affordable Housing Grant Acceptance',
    description: 'Acceptance of a $5M state grant for affordable housing.',
    category: 'Budget',
    impactLevel: 'High',
    summary: 'The council voted to accept a state grant to subsidize the "Vista View" affordable housing project. This requires a 10% city matching fund.',
    pros: ['Provides housing for 50 low-income families', 'Uses state money to leverage city funds', 'Supports economic diversity'],
    cons: ['City match requires $500k from general fund', 'Location is far from public transit', 'Construction noise concerns'],
    outcome: 'Approved'
  },
  {
    id: 'p2',
    title: 'Main St. Weekend Road Closure',
    description: 'Proposal to close Main St to cars every Saturday in summer.',
    category: 'Infrastructure',
    impactLevel: 'Medium',
    summary: 'A pilot program to turn Main St into a pedestrian-only plaza on Saturdays from June to August to encourage dining and walking.',
    pros: ['Boosts restaurant revenue', 'Creates community gathering space', 'Promotes walkability'],
    cons: ['Delivery trucks cannot access businesses', 'Traffic diverted to residential side streets', 'Retailers concerned about lack of parking'],
    outcome: 'Rejected'
  },
  {
    id: 'p3',
    title: 'Library Annex Construction Bid',
    description: 'Awarding construction contract for new library wing.',
    category: 'Infrastructure',
    impactLevel: 'Low',
    summary: 'Awarding the bid to "BuildRight Construction" for $3.1M to build the new children\'s wing at the Central Library.',
    pros: ['Lowest responsible bidder', 'Local contractor', 'Expands educational resources'],
    cons: ['Project is over original budget estimate', 'Construction will reduce parking', 'Timeline is aggressive'],
    outcome: 'Approved'
  }
];

const DEMO_MEETING: Meeting = {
  id: 'm1',
  date: '2023-10-24', // Will be dynamic in component
  time: '6:30 PM',
  location: 'City Hall, Council Chambers',
  type: 'Upcoming',
  agendaItems: DEMO_UPCOMING_ITEMS
};

const DEMO_PAST_MEETING: Meeting = {
  id: 'm0',
  date: '2023-10-10', 
  time: '6:00 PM',
  location: 'City Hall, Council Chambers',
  type: 'Past',
  agendaItems: DEMO_PAST_ITEMS
};

const DEMO_RAW_TEXT = `
CITY OF METROPOLIS - CITY COUNCIL REGULAR SESSION
DATE: October 24, 2023
TIME: 6:30 PM
LOCATION: City Hall

ITEM 1: ROLL CALL
ITEM 2: APPROVAL OF MINUTES
ITEM 3: ORDINANCE 24-105 (Downtown Rezoning). An ordinance amending the zoning map to reclassify the 500 block of Main Street from C-1 (Commercial) to MU-HD (Mixed Use High Density). This change is intended to facilitate the "Downtown 2030" housing plan. Staff recommends approval. 
ITEM 4: RESOLUTION 23-55 (Riverside Park). A resolution authorizing the City Manager to execute a contract for $2,500,000 for the renovation of Riverside Park. Funds are available in the Capital Improvement Fund surplus.
ITEM 5: CONTRACT RENEWAL (Police Body Cams). Approval of a 5-year contract with Axon Enterprise for $1,200,000. Includes hardware refresh and cloud storage.
`;

const DEMO_PAST_RAW_TEXT = `
CITY OF METROPOLIS - MEETING MINUTES
DATE: October 10, 2023

ITEM 1: Grant Acceptance. Motion to accept $5M state grant for Vista View housing. PASSED 7-2.
ITEM 2: Main St Closure. Motion to close Main St on Saturdays. FAILED 3-6 due to concerns about traffic diversion.
ITEM 3: Library Bid. Motion to award contract to BuildRight Construction. PASSED 9-0.
`;

const App: React.FC = () => {
  // Dynamic date for "Next Meeting" to always look relevant
  const nextDate = new Date();
  nextDate.setDate(nextDate.getDate() + 3);
  const dynamicUpcomingMeeting = {
    ...DEMO_MEETING,
    date: nextDate.toISOString().split('T')[0]
  };

  const pastDate = new Date();
  pastDate.setDate(pastDate.getDate() - 14);
  const dynamicPastMeeting = {
    ...DEMO_PAST_MEETING,
    date: pastDate.toISOString().split('T')[0]
  };

  const [view, setView] = useState<ViewState>(ViewState.DASHBOARD);
  const [currentUpcoming, setCurrentUpcoming] = useState<Meeting>(dynamicUpcomingMeeting);
  const [rawTextContext, setRawTextContext] = useState<string>(DEMO_RAW_TEXT);

  const handleAnalysisComplete = (items: AgendaItem[], rawText: string) => {
    setCurrentUpcoming({
      id: 'custom-' + Date.now(),
      date: new Date().toISOString().split('T')[0],
      time: 'TBD',
      location: 'Analyzed Agenda Source',
      type: 'Upcoming',
      agendaItems: items
    });
    setRawTextContext(rawText);
    setView(ViewState.DASHBOARD);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <Header currentView={view} onViewChange={setView} />
      
      <main>
        {view === ViewState.DASHBOARD && (
          <Dashboard 
            upcomingMeeting={currentUpcoming} 
            pastMeeting={dynamicPastMeeting}
            rawAgendaText={rawTextContext} 
            pastRawAgendaText={DEMO_PAST_RAW_TEXT}
          />
        )}
        
        {view === ViewState.ANALYZER && (
          <AgendaAnalyzer 
            onAnalysisComplete={handleAnalysisComplete} 
            onCancel={() => setView(ViewState.DASHBOARD)} 
          />
        )}
      </main>
    </div>
  );
};

export default App;