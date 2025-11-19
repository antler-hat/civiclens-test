export interface AgendaItem {
  id: string;
  title: string;
  description: string;
  category: 'Zoning' | 'Budget' | 'Public Safety' | 'Infrastructure' | 'Other';
  impactLevel: 'High' | 'Medium' | 'Low';
  summary: string; // AI Generated
  pros: string[]; // AI Generated
  cons: string[]; // AI Generated
  outcome?: 'Approved' | 'Rejected' | 'Tabled'; // For past meetings
}

export interface Meeting {
  id: string;
  date: string;
  time: string;
  location: string;
  type: 'Upcoming' | 'Past';
  agendaItems: AgendaItem[];
  summary?: string; // For past meetings
  decisions?: { itemId: string; decision: 'Approved' | 'Rejected' | 'Tabled' }[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  ANALYZER = 'ANALYZER'
}