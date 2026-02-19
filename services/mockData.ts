import { User, AINode, TimelineEvent, Deal, Conversation } from '../types';

export const currentUser: User = {
  id: 'u1',
  name: 'Alex Chen',
  avatar: 'https://picsum.photos/200',
  status: 'Available'
};

export const aiNodes: AINode[] = [
  { id: 'n1', name: 'Lead Hunter', icon: 'search', status: 'Running', tasksCompleted: 42 },
  { id: 'n2', name: 'Sentiment Analysis', icon: 'sparkles', status: 'Running', tasksCompleted: 156 },
  { id: 'n3', name: 'Auto-Responder', icon: 'robot', status: 'Idle', tasksCompleted: 12 },
  { id: 'n4', name: 'Deal Scorer', icon: 'zap', status: 'Paused', tasksCompleted: 89 },
];

export const timelineEvents: TimelineEvent[] = [
  { id: 'e1', type: 'email', content: 'Sent proposal for Q4 enterprise license.', timestamp: '2h ago', sentiment: 'neutral', author: 'Alex Chen' },
  { id: 'e2', type: 'call', content: 'Client expressed interest in AI features but concerned about privacy.', timestamp: '5h ago', sentiment: 'urgent', author: 'Sarah Jones' },
  { id: 'e3', type: 'meeting', content: 'Scheduled demo for next Tuesday.', timestamp: '1d ago', sentiment: 'positive', author: 'AI Scheduler' },
  { id: 'e4', type: 'note', content: 'Budget approval pending from CFO.', timestamp: '2d ago', sentiment: 'neutral', author: 'Alex Chen' },
];

export const deals: Deal[] = [
  { id: 'd1', contactName: 'John Smith', company: 'TechCorp', value: 45000, stage: 'negotiation', leadScore: 92, nextBestAction: 'Offer 5% discount for 2-year commitment.' },
  { id: 'd2', contactName: 'Sarah Connor', company: 'SkyNet Systems', value: 120000, stage: 'proposal', leadScore: 75, nextBestAction: 'Send security compliance whitepaper.' },
  { id: 'd3', contactName: 'Bruce Wayne', company: 'Wayne Ent', value: 85000, stage: 'contacted', leadScore: 60, nextBestAction: 'Schedule technical deep-dive.' },
  { id: 'd4', contactName: 'Clark Kent', company: 'Daily Planet', value: 15000, stage: 'lead', leadScore: 40, nextBestAction: 'Nurture campaign: send case studies.' },
];

export const conversations: Conversation[] = [
  { id: 'c1', contactName: 'Jane Doe', lastMessage: 'Can they handle custom workflows?', source: 'linkedin', avatar: 'https://picsum.photos/201', unread: 1 },
  { id: 'c2', contactName: 'Mike Ross', lastMessage: 'Thanks for the update.', source: 'email', avatar: 'https://picsum.photos/202', unread: 0 },
  { id: 'c3', contactName: 'Harvey Specter', lastMessage: 'Lets close this by Friday.', source: 'whatsapp', avatar: 'https://picsum.photos/203', unread: 2 },
];