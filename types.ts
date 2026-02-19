export interface User {
  id: string;
  name: string;
  avatar: string;
  status: 'Available' | 'In Meeting' | 'AI-Auto';
}

export interface AINode {
  id: string;
  name: string;
  icon: 'robot' | 'sparkles' | 'search' | 'zap';
  status: 'Idle' | 'Running' | 'Paused' | 'Completed';
  tasksCompleted: number;
}

export interface TimelineEvent {
  id: string;
  type: 'email' | 'call' | 'note' | 'meeting';
  content: string;
  timestamp: string;
  sentiment: 'positive' | 'neutral' | 'urgent';
  author: string;
}

export interface Deal {
  id: string;
  contactName: string;
  company: string;
  value: number;
  stage: 'lead' | 'contacted' | 'proposal' | 'negotiation';
  leadScore: number;
  nextBestAction: string;
}

export interface Message {
  id: string;
  sender: string;
  content: string;
  source: 'whatsapp' | 'linkedin' | 'email';
  timestamp: string;
  isMe: boolean;
}

export interface Conversation {
  id: string;
  contactName: string;
  lastMessage: string;
  source: 'whatsapp' | 'linkedin' | 'email';
  avatar: string;
  unread: number;
}

export type Theme = 'light' | 'dark';

export type ViewState = 'dashboard' | 'pipeline' | 'inbox' | 'timeline';