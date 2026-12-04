import React, { useState } from 'react';
import { Button, Badge } from '@travelov/ui';

export interface PollItem {
  id: string;
  title: string;
  creator: string;
  isClosed: boolean;
  options: { id: string; text: string; votes: number }[];
  userVotedOptionId?: string;
}

export interface ChatMsg {
  id: string;
  sender: string;
  text: string;
  time: string;
  isMe: boolean;
}

export const GroupHubPage: React.FC = () => {
  const [polls, setPolls] = useState<PollItem[]>([
    {
      id: 'p1',
      title: 'Which restaurant should we book for Day 2 dinner in North Goa?',
      creator: 'Sneha Rao',
      isClosed: false,
      options: [
        { id: 'o1', text: 'Fisherman’s Wharf (Seafood & Live Music)', votes: 3 },
        { id: 'o2', text: 'Curlies Beach Shack (Anjuna Beach Sunset)', votes: 1 },
        { id: 'o3', text: 'Thalassa (Greek & Sea View)', votes: 0 }
      ],
      userVotedOptionId: 'o1'
    },
    {
      id: 'p2',
      title: 'Water Sports Adventure Selection for Baga Beach',
      creator: 'Arjun Sharma',
      isClosed: true,
      options: [
        { id: 'o2-1', text: '5-in-1 Combo: Parasailing + Jet Ski + Banana + Bumper + Speedboat', votes: 4 },
        { id: 'o2-2', text: 'Scuba Diving at Grande Island Only', votes: 0 }
      ],
      userVotedOptionId: 'o2-1'
    }
  ]);

  const [chatMessages, setChatMessages] = useState<ChatMsg[]>([
    { id: 'c1', sender: 'Arjun Sharma', text: 'Hey team! Flight tickets and Taj Fort Aguada rooms are confirmed! ✈️🏖️', time: '10:14 AM', isMe: true },
    { id: 'c2', sender: 'Sneha Rao', text: 'Awesome! I created a poll for dinner on Day 2. Please vote when free!', time: '10:18 AM', isMe: false },
    { id: 'c3', sender: 'Rahul Verma', text: 'Voted for Fisherman’s Wharf! The butter garlic crab there is world-class 🦀', time: '10:25 AM', isMe: false },
    { id: 'c4', sender: 'Priya Nair', text: 'Can we also schedule the 4x4 Jeep Safari for Dudhsagar Falls on Day 4?', time: '10:32 AM', isMe: false }
  ]);

  const [newChatInput, setNewChatInput] = useState('');
  const [showNewPollModal, setShowNewPollModal] = useState(false);
  const [newPollQuestion, setNewPollQuestion] = useState('');
  const [pollOpt1, setPollOpt1] = useState('');
  const [pollOpt2, setPollOpt2] = useState('');

  const handleVote = (pollId: string, optionId: string) => {
    setPolls(prev =>
      prev.map(p => {
        if (p.id !== pollId || p.isClosed) return p;
        return {
          ...p,
          userVotedOptionId: optionId,
          options: p.options.map(opt =>
            opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt
          )
        };
      })
    );
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChatInput.trim()) return;

    const msg: ChatMsg = {
      id: `c-${Date.now()}`,
      sender: 'Arjun Sharma',
      text: newChatInput.trim(),
      time: 'Just now',
      isMe: true
    };

    setChatMessages(prev => [...prev, msg]);
    setNewChatInput('');
  };

  const handleCreatePoll = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPollQuestion.trim() || !pollOpt1.trim() || !pollOpt2.trim()) return;

    const poll: PollItem = {
      id: `p-${Date.now()}`,
      title: newPollQuestion.trim(),
      creator: 'Arjun Sharma',
      isClosed: false,
      options: [
        { id: `o-1`, text: pollOpt1.trim(), votes: 0 },
        { id: `o-2`, text: pollOpt2.trim(), votes: 0 }
      ]
    };

    setPolls(prev => [poll, ...prev]);
    setShowNewPollModal(false);
    setNewPollQuestion('');
    setPollOpt1('');
    setPollOpt2('');
  };

  return (
    <div style={{ backgroundColor: '#0B1120', minHeight: '100vh', padding: '36px 24px', color: '#F8FAFC' }}>
      <div style={{ maxWidth: 1300, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
              <Badge variant="primary">Group Collaboration</Badge>
              <span style={{ fontSize: 13, color: '#94A3B8' }}>4 Active Travelers • Trip: Goa Getaway</span>
            </div>
            <h1 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: '#FFFFFF' }}>
              Group Hub & Trip Stream
            </h1>
          </div>
          <Button variant="primary" onClick={() => setShowNewPollModal(true)}>
            + Create Group Poll
          </Button>
        </div>

        {/* 2-Column: Polls & Chat */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 28, alignItems: 'start' }}>
          {/* Left: Decision Polls */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <h3 style={{ fontSize: 18, fontWeight: 700, margin: 0, color: '#F1F5F9' }}>
              Active Decision Polls
            </h3>

            {polls.map(poll => {
              const totalVotes = poll.options.reduce((sum, o) => sum + o.votes, 0);
              return (
                <div
                  key={poll.id}
                  style={{
                    backgroundColor: '#1E293B',
                    borderRadius: 14,
                    padding: 24,
                    border: '1px solid #334155'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                    <div>
                      <h4 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 4px', color: '#FFFFFF' }}>
                        {poll.title}
                      </h4>
                      <div style={{ fontSize: 12, color: '#94A3B8' }}>
                        Created by <strong>{poll.creator}</strong> • {totalVotes} total votes
                      </div>
                    </div>
                    {poll.isClosed ? (
                      <Badge variant="success">✓ Closed (Winner Decided)</Badge>
                    ) : (
                      <Badge variant="primary">● Live Voting</Badge>
                    )}
                  </div>

                  {/* Poll Options */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {poll.options.map(opt => {
                      const pct = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
                      const isMyVote = poll.userVotedOptionId === opt.id;
                      return (
                        <div
                          key={opt.id}
                          onClick={() => !poll.isClosed && handleVote(poll.id, opt.id)}
                          style={{
                            position: 'relative',
                            backgroundColor: '#0F172A',
                            borderRadius: 8,
                            padding: '12px 16px',
                            border: `1px solid ${isMyVote ? '#38BDF8' : '#334155'}`,
                            cursor: poll.isClosed ? 'default' : 'pointer',
                            overflow: 'hidden'
                          }}
                        >
                          {/* Progress Fill */}
                          <div style={{
                            position: 'absolute',
                            left: 0,
                            top: 0,
                            bottom: 0,
                            width: `${pct}%`,
                            backgroundColor: isMyVote ? 'rgba(2, 132, 199, 0.25)' : 'rgba(51, 65, 85, 0.25)',
                            zIndex: 0,
                            transition: 'width 0.3s ease-in-out'
                          }} />

                          <div style={{
                            position: 'relative',
                            zIndex: 1,
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                          }}>
                            <span style={{ fontSize: 14, fontWeight: isMyVote ? 700 : 500, color: '#F8FAFC' }}>
                              {isMyVote ? '✓ ' : ''}{opt.text}
                            </span>
                            <span style={{ fontSize: 13, fontWeight: 700, color: '#38BDF8' }}>
                              {opt.votes} ({pct}%)
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Trip Chat Stream */}
          <div style={{
            backgroundColor: '#1E293B',
            borderRadius: 14,
            padding: 20,
            border: '1px solid #334155',
            display: 'flex',
            flexDirection: 'column',
            height: 600
          }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 12px', color: '#F1F5F9' }}>
              💬 Trip Group Chat
            </h3>

            {/* Message History */}
            <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 12, paddingRight: 4 }}>
              {chatMessages.map(msg => (
                <div
                  key={msg.id}
                  style={{
                    alignSelf: msg.isMe ? 'flex-end' : 'flex-start',
                    maxWidth: '85%'
                  }}
                >
                  <div style={{ fontSize: 11, color: '#94A3B8', marginBottom: 2, textAlign: msg.isMe ? 'right' : 'left' }}>
                    {msg.sender} • {msg.time}
                  </div>
                  <div style={{
                    padding: '10px 14px',
                    borderRadius: 12,
                    backgroundColor: msg.isMe ? '#0284C7' : '#0F172A',
                    color: '#FFF',
                    fontSize: 13,
                    lineHeight: 1.5,
                    border: `1px solid ${msg.isMe ? '#0284C7' : '#334155'}`
                  }}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSendChat} style={{ display: 'flex', gap: 8, marginTop: 16 }}>
              <input
                type="text"
                placeholder="Type a message to your trip party..."
                value={newChatInput}
                onChange={e => setNewChatInput(e.target.value)}
                style={{
                  flex: 1,
                  padding: '10px 14px',
                  borderRadius: 8,
                  backgroundColor: '#0F172A',
                  color: '#FFF',
                  border: '1px solid #334155',
                  fontSize: 13
                }}
              />
              <Button variant="primary" size="sm" type="submit">
                Send
              </Button>
            </form>
          </div>
        </div>

        {/* Create Poll Modal */}
        {showNewPollModal && (
          <div style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.7)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
          }}>
            <div style={{
              backgroundColor: '#1E293B',
              borderRadius: 16,
              padding: 28,
              width: '100%',
              maxWidth: 460,
              border: '1px solid #334155'
            }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 16px', color: '#FFF' }}>
                Create Group Decision Poll
              </h3>
              <form onSubmit={handleCreatePoll}>
                <div style={{ marginBottom: 14 }}>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#94A3B8', marginBottom: 6 }}>
                    POLL QUESTION
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Scuba diving vs Sunset Yacht?"
                    value={newPollQuestion}
                    onChange={e => setNewPollQuestion(e.target.value)}
                    required
                    style={{
                      width: '100%',
                      padding: 10,
                      borderRadius: 6,
                      backgroundColor: '#0F172A',
                      color: '#FFF',
                      border: '1px solid #334155',
                      fontSize: 13
                    }}
                  />
                </div>

                <div style={{ marginBottom: 14 }}>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#94A3B8', marginBottom: 6 }}>
                    OPTION 1
                  </label>
                  <input
                    type="text"
                    placeholder="First option"
                    value={pollOpt1}
                    onChange={e => setPollOpt1(e.target.value)}
                    required
                    style={{
                      width: '100%',
                      padding: 10,
                      borderRadius: 6,
                      backgroundColor: '#0F172A',
                      color: '#FFF',
                      border: '1px solid #334155',
                      fontSize: 13
                    }}
                  />
                </div>

                <div style={{ marginBottom: 20 }}>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#94A3B8', marginBottom: 6 }}>
                    OPTION 2
                  </label>
                  <input
                    type="text"
                    placeholder="Second option"
                    value={pollOpt2}
                    onChange={e => setPollOpt2(e.target.value)}
                    required
                    style={{
                      width: '100%',
                      padding: 10,
                      borderRadius: 6,
                      backgroundColor: '#0F172A',
                      color: '#FFF',
                      border: '1px solid #334155',
                      fontSize: 13
                    }}
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                  <Button variant="outline" onClick={() => setShowNewPollModal(false)}>
                    Cancel
                  </Button>
                  <Button variant="primary" type="submit">
                    Publish Poll
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
