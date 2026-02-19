import React, { useState } from 'react';
import { Conversation, Message } from '../../types';
import { GlassCard } from '../ui/GlassCard';
import { Send, Linkedin, MessageCircle, Mail, Paperclip, Mic, Wand2 } from 'lucide-react';

interface InboxProps {
  conversations: Conversation[];
}

const initialMessages: Message[] = [
  { id: '1', sender: 'Jane Doe', content: 'Hi there! I was looking at the enterprise plan.', source: 'linkedin', timestamp: '10:30 AM', isMe: false },
  { id: '2', sender: 'Me', content: 'Hello Jane, great choice. What specific features are you interested in?', source: 'linkedin', timestamp: '10:32 AM', isMe: true },
  { id: '3', sender: 'Jane Doe', content: 'Mainly the AI automation nodes. Can they handle custom workflows?', source: 'linkedin', timestamp: '10:35 AM', isMe: false },
];

export const Inbox: React.FC<InboxProps> = ({ conversations }) => {
  const [selectedId, setSelectedId] = useState<string>(conversations[0]?.id || '');
  const [replyText, setReplyText] = useState('');

  const selectedConversation = conversations.find(c => c.id === selectedId);

  const getSourceIcon = (source: string) => {
    switch(source) {
      case 'linkedin': return <Linkedin className="w-4 h-4 text-blue-600" />;
      case 'whatsapp': return <MessageCircle className="w-4 h-4 text-green-500" />;
      case 'email': return <Mail className="w-4 h-4 text-slate-500" />;
      default: return <Mail className="w-4 h-4" />;
    }
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] bg-transparent">
      {/* Left List Pane */}
      <div className="w-full md:w-80 lg:w-96 border-r border-slate-200/60 dark:border-slate-700/60 flex flex-col bg-white/30 dark:bg-slate-900/30 backdrop-blur-sm">
        <div className="p-4 border-b border-slate-200/50 dark:border-slate-700/50">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Inbox</h2>
          <div className="flex gap-2">
             <button className="flex-1 py-1 text-xs font-medium rounded-md bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300">All</button>
             <button className="flex-1 py-1 text-xs font-medium rounded-md text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">Unread</button>
             <button className="flex-1 py-1 text-xs font-medium rounded-md text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">Mentions</button>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {conversations.map(conv => (
            <div 
              key={conv.id}
              onClick={() => setSelectedId(conv.id)}
              className={`p-4 border-b border-slate-100 dark:border-slate-800/50 cursor-pointer transition-colors
                ${selectedId === conv.id ? 'bg-white/60 dark:bg-slate-800/60 border-l-4 border-l-indigo-500' : 'hover:bg-white/40 dark:hover:bg-slate-800/30 border-l-4 border-l-transparent'}
              `}
            >
              <div className="flex justify-between items-start mb-1">
                <div className="flex items-center gap-2">
                   <h4 className={`text-sm font-semibold ${selectedId === conv.id ? 'text-indigo-900 dark:text-indigo-100' : 'text-slate-700 dark:text-slate-200'}`}>
                     {conv.contactName}
                   </h4>
                   {conv.unread > 0 && <span className="w-2 h-2 rounded-full bg-indigo-500" />}
                </div>
                {getSourceIcon(conv.source)}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate pr-4">
                {conv.lastMessage}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Right Chat Pane */}
      <div className={`flex-1 flex flex-col ${selectedId ? 'flex' : 'hidden md:flex'}`}>
        {/* Chat Header */}
        <div className="h-16 px-6 flex items-center justify-between border-b border-slate-200/50 dark:border-slate-700/50 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-bold">
               {selectedConversation?.contactName.charAt(0)}
             </div>
             <div>
               <h3 className="font-bold text-slate-900 dark:text-white">{selectedConversation?.contactName}</h3>
               <span className="text-xs text-green-500 flex items-center gap-1">
                  ● Online
               </span>
             </div>
          </div>
          <div className="flex gap-2">
             <button className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><Mic className="w-4 h-4"/></button>
             <button className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><Paperclip className="w-4 h-4"/></button>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50 dark:bg-slate-900/20">
           {initialMessages.map(msg => (
             <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] rounded-2xl p-4 shadow-sm
                  ${msg.isMe 
                    ? 'bg-indigo-600 text-white rounded-br-none' 
                    : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-bl-none border border-slate-200 dark:border-slate-700'}
                `}>
                  <p className="text-sm">{msg.content}</p>
                  <p className={`text-[10px] mt-1 text-right ${msg.isMe ? 'text-indigo-200' : 'text-slate-400'}`}>
                    {msg.timestamp}
                  </p>
                </div>
             </div>
           ))}
           {/* AI Draft Suggestion */}
           <div className="mx-10 mt-6 p-3 rounded-lg border border-indigo-200 dark:border-indigo-800 bg-indigo-50/50 dark:bg-indigo-900/10">
              <div className="flex items-center gap-2 mb-2 text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-wide">
                 <Wand2 className="w-3 h-3" /> AI Draft Suggestion
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 italic mb-2">
                "Yes, our nodes are fully customizable via a drag-and-drop interface. Would you like a quick demo?"
              </p>
              <div className="flex gap-2">
                 <button className="px-3 py-1 bg-white dark:bg-slate-800 border border-indigo-200 dark:border-indigo-800 rounded text-xs font-medium text-indigo-600 dark:text-indigo-400 shadow-sm hover:shadow">Use Draft</button>
                 <button className="px-3 py-1 text-xs text-slate-500 hover:text-slate-700">Regenerate</button>
              </div>
           </div>
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-t border-slate-200/50 dark:border-slate-700/50">
           <div className="relative">
             <input 
                type="text" 
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Type a message or use /ai for prompts..." 
                className="w-full pl-4 pr-12 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all text-sm text-slate-900 dark:text-white placeholder-slate-400"
             />
             <button className="absolute right-2 top-2 p-1.5 bg-indigo-600 rounded-lg text-white hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-500/30">
                <Send className="w-4 h-4" />
             </button>
           </div>
        </div>
      </div>
    </div>
  );
};