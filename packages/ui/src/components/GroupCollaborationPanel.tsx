import React, { useState } from 'react';
import { GroupPoll, ChatMessage, TripMember } from '@travelov/types';
import { Button } from './Button';
import { Badge } from './Badge';

export interface GroupCollaborationPanelProps {
  members: TripMember[];
  polls: GroupPoll[];
  messages: ChatMessage[];
  currentUserId: string;
  onVote?: (pollId: string, optionId: string) => void;
  onSendMessage?: (content: string) => void;
}

export const GroupCollaborationPanel: React.FC<GroupCollaborationPanelProps> = ({
  members,
  polls,
  messages,
  currentUserId,
  onVote,
  onSendMessage
}) => {
  const [activeTab, setActiveTab] = useState<'chat' | 'polls' | 'members'>('chat');
  const [messageInput, setMessageInput] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (messageInput.trim()) {
      onSendMessage?.(messageInput.trim());
      setMessageInput('');
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col h-[520px]">
      {/* Tab Navigation */}
      <div className="flex border-b border-slate-200 bg-slate-50">
        <button
          onClick={() => setActiveTab('chat')}
          className={`flex-1 py-3 text-xs font-bold border-b-2 transition-colors ${
            activeTab === 'chat' ? 'border-indigo-600 text-indigo-600 bg-white' : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          💬 Group Chat ({messages.length})
        </button>
        <button
          onClick={() => setActiveTab('polls')}
          className={`flex-1 py-3 text-xs font-bold border-b-2 transition-colors ${
            activeTab === 'polls' ? 'border-indigo-600 text-indigo-600 bg-white' : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          📊 Trip Polls ({polls.length})
        </button>
        <button
          onClick={() => setActiveTab('members')}
          className={`flex-1 py-3 text-xs font-bold border-b-2 transition-colors ${
            activeTab === 'members' ? 'border-indigo-600 text-indigo-600 bg-white' : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          👥 Members ({members.length})
        </button>
      </div>

      {/* Chat Tab Body */}
      {activeTab === 'chat' && (
        <div className="flex-1 flex flex-col justify-between overflow-hidden">
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {messages.length === 0 ? (
              <div className="h-full flex items-center justify-center text-xs text-slate-400">
                No chat messages yet. Plan activities together!
              </div>
            ) : (
              messages.map(msg => {
                const isMe = msg.senderUserId === currentUserId;
                return (
                  <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                    <span className="text-[10px] text-slate-400 mb-0.5">{msg.senderDisplayName}</span>
                    <div
                      className={`max-w-[75%] px-3.5 py-2 rounded-2xl text-xs ${
                        isMe ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-slate-100 text-slate-800 rounded-bl-none'
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <form onSubmit={handleSend} className="p-3 bg-slate-50 border-t border-slate-200 flex space-x-2">
            <input
              type="text"
              value={messageInput}
              onChange={e => setMessageInput(e.target.value)}
              placeholder="Suggest a beach, restaurant, or ask a question..."
              className="flex-1 text-xs px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
            <Button size="sm" type="submit">Send</Button>
          </form>
        </div>
      )}

      {/* Polls Tab Body */}
      {activeTab === 'polls' && (
        <div className="flex-1 p-4 overflow-y-auto space-y-4">
          {polls.length === 0 ? (
            <div className="h-full flex items-center justify-center text-xs text-slate-400">
              No active group polls.
            </div>
          ) : (
            polls.map(poll => {
              const totalVotes = poll.options.reduce((sum, o) => sum + o.voteCount, 0) || 1;
              return (
                <div key={poll.id} className="p-4 border border-slate-200 rounded-xl bg-slate-50/50">
                  <h4 className="text-sm font-bold text-slate-900 mb-2">{poll.title}</h4>
                  <div className="space-y-2">
                    {poll.options.map(opt => {
                      const pct = Math.round((opt.voteCount / totalVotes) * 100);
                      return (
                        <button
                          key={opt.id}
                          onClick={() => onVote?.(poll.id, opt.id)}
                          className="w-full text-left p-2 bg-white border border-slate-200 rounded-lg hover:border-indigo-300 transition-colors"
                        >
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="font-semibold text-slate-800">{opt.text}</span>
                            <span className="text-slate-500">{opt.voteCount} votes ({pct}%)</span>
                          </div>
                          <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                            <div className="bg-indigo-600 h-full rounded-full" style={{ width: `${pct}%` }} />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Members Tab Body */}
      {activeTab === 'members' && (
        <div className="flex-1 p-4 overflow-y-auto space-y-2">
          {members.map(m => (
            <div key={m.id} className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 bg-slate-50">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-xs">
                  {m.userId.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">Traveler ({m.userId.slice(0, 6)})</div>
                  <div className="text-[10px] text-slate-400">Joined {new Date(m.joinedAt).toLocaleDateString()}</div>
                </div>
              </div>
              <Badge variant={m.role === 'ORGANIZER' ? 'primary' : 'neutral'} size="sm">
                {m.role}
              </Badge>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
