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
    <div style={{
      backgroundColor: '#FFF9F2',
      minHeight: '100vh',
      padding: '36px 24px 80px',
      color: '#102A43',
      backgroundImage: 'radial-gradient(ellipse at top left, rgba(8, 126, 139, 0.04), transparent 60%), radial-gradient(ellipse at bottom right, rgba(231, 111, 81, 0.05), transparent 60%)'
    }}>
      <div style={{ maxWidth: 1300, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4, flexWrap: 'wrap' }}>
              <span style={{
                backgroundColor: 'rgba(8, 126, 139, 0.1)',
                color: '#087E8B',
                padding: '4px 10px',
                borderRadius: 9999,
                fontSize: 12,
                fontWeight: 700
              }}>
                ✓ Group Collaboration Hub
              </span>
              <span style={{ fontSize: 13, color: '#627D98', fontWeight: 500 }}>
                4 Active Travelers • Trip: Goa Coastal Getaway
              </span>
            </div>
            <h1 style={{
              fontSize: 28,
              fontWeight: 800,
              margin: 0,
              color: '#102A43',
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
            }}>
              Group Hub & Trip Stream
            </h1>
          </div>
          <Button
            variant="primary"
            onClick={() => setShowNewPollModal(true)}
            style={{
              backgroundColor: '#087E8B',
              borderRadius: 12,
              fontWeight: 700,
              boxShadow: '0 4px 14px rgba(8, 126, 139, 0.25)'
            }}
          >
            + Create Group Poll
          </Button>
        </div>

        {/* 2-Column: Polls & Chat */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 28, alignItems: 'start' }}>
          {/* Left: Decision Polls */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <h3 style={{
              fontSize: 18,
              fontWeight: 800,
              margin: 0,
              color: '#102A43',
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
            }}>
              Active Decision Polls
            </h3>

            {polls.map(poll => {
              const totalVotes = poll.options.reduce((sum, o) => sum + o.votes, 0);
              return (
                <div
                  key={poll.id}
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: 20,
                    padding: 24,
                    border: '1px solid rgba(8, 126, 139, 0.12)',
                    boxShadow: '0 4px 16px rgba(11, 57, 84, 0.04)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                    <div>
                      <h4 style={{
                        fontSize: 16,
                        fontWeight: 800,
                        margin: '0 0 4px',
                        color: '#102A43',
                        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
                      }}>
                        {poll.title}
                      </h4>
                      <div style={{ fontSize: 12, color: '#627D98' }}>
                        Created by <strong>{poll.creator}</strong> • {totalVotes} total votes
                      </div>
                    </div>
                    {poll.isClosed ? (
                      <span style={{
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        color: '#059669',
                        padding: '4px 10px',
                        borderRadius: 8,
                        fontSize: 11,
                        fontWeight: 700
                      }}>
                        ✓ Winner Decided
                      </span>
                    ) : (
                      <span style={{
                        backgroundColor: 'rgba(8, 126, 139, 0.1)',
                        color: '#087E8B',
                        padding: '4px 10px',
                        borderRadius: 8,
                        fontSize: 11,
                        fontWeight: 700
                      }}>
                        ● Live Voting
                      </span>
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
                            backgroundColor: '#F8F4EE',
                            borderRadius: 12,
                            padding: '14px 18px',
                            border: `1.5px solid ${isMyVote ? '#087E8B' : '#E2E8F0'}`,
                            cursor: poll.isClosed ? 'default' : 'pointer',
                            overflow: 'hidden',
                            transition: 'all 0.15s ease'
                          }}
                        >
                          {/* Progress Fill */}
                          <div style={{
                            position: 'absolute',
                            left: 0,
                            top: 0,
                            bottom: 0,
                            width: `${pct}%`,
                            backgroundColor: isMyVote ? 'rgba(8, 126, 139, 0.15)' : 'rgba(226, 232, 240, 0.6)',
                            zIndex: 0,
                            transition: 'width 0.4s ease-in-out'
                          }} />

                          <div style={{
                            position: 'relative',
                            zIndex: 1,
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                          }}>
                            <span style={{ fontSize: 14, fontWeight: isMyVote ? 800 : 600, color: '#102A43' }}>
                              {isMyVote ? '✓ ' : ''}{opt.text}
                            </span>
                            <span style={{ fontSize: 13, fontWeight: 800, color: '#087E8B' }}>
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
            backgroundColor: '#FFFFFF',
            borderRadius: 20,
            padding: 22,
            border: '1px solid rgba(8, 126, 139, 0.12)',
            boxShadow: '0 4px 16px rgba(11, 57, 84, 0.04)',
            display: 'flex',
            flexDirection: 'column',
            height: 600
          }}>
            <h3 style={{
              fontSize: 16,
              fontWeight: 800,
              margin: '0 0 14px',
              color: '#102A43',
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
            }}>
              💬 Trip Group Stream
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
                  <div style={{ fontSize: 11, color: '#627D98', marginBottom: 2, textAlign: msg.isMe ? 'right' : 'left', fontWeight: 600 }}>
                    {msg.sender} • {msg.time}
                  </div>
                  <div style={{
                    padding: '10px 14px',
                    borderRadius: 14,
                    backgroundColor: msg.isMe ? '#087E8B' : '#F8F4EE',
                    color: msg.isMe ? '#FFFFFF' : '#102A43',
                    fontSize: 13,
                    lineHeight: 1.5,
                    border: msg.isMe ? 'none' : '1px solid #E2E8F0',
                    boxShadow: msg.isMe ? '0 2px 8px rgba(8, 126, 139, 0.2)' : 'none'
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
                  borderRadius: 10,
                  backgroundColor: '#F8F4EE',
                  color: '#102A43',
                  border: '1px solid #CBD5E1',
                  fontSize: 13,
                  outline: 'none'
                }}
              />
              <Button
                variant="primary"
                size="sm"
                type="submit"
                style={{
                  backgroundColor: '#087E8B',
                  borderRadius: 10,
                  fontWeight: 700,
                  padding: '10px 18px'
                }}
              >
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
            backgroundColor: 'rgba(11, 57, 84, 0.4)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
          }}>
            <div style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 20,
              padding: 32,
              width: '100%',
              maxWidth: 480,
              border: '1px solid rgba(8, 126, 139, 0.12)',
              boxShadow: '0 20px 50px rgba(11, 57, 84, 0.16)'
            }}>
              <h3 style={{
                fontSize: 20,
                fontWeight: 800,
                margin: '0 0 16px',
                color: '#102A43',
                fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
              }}>
                Create Group Decision Poll
              </h3>
              <form onSubmit={handleCreatePoll}>
                <div style={{ marginBottom: 14 }}>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#334E68', marginBottom: 6, textTransform: 'uppercase' }}>
                    POLL QUESTION
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Scuba diving vs Sunset Yacht cruise?"
                    value={newPollQuestion}
                    onChange={e => setNewPollQuestion(e.target.value)}
                    required
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: 8,
                      backgroundColor: '#F8F4EE',
                      color: '#102A43',
                      border: '1px solid #CBD5E1',
                      fontSize: 14,
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div style={{ marginBottom: 14 }}>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#334E68', marginBottom: 6, textTransform: 'uppercase' }}>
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
                      padding: '10px 12px',
                      borderRadius: 8,
                      backgroundColor: '#F8F4EE',
                      color: '#102A43',
                      border: '1px solid #CBD5E1',
                      fontSize: 14,
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div style={{ marginBottom: 22 }}>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#334E68', marginBottom: 6, textTransform: 'uppercase' }}>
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
                      padding: '10px 12px',
                      borderRadius: 8,
                      backgroundColor: '#F8F4EE',
                      color: '#102A43',
                      border: '1px solid #CBD5E1',
                      fontSize: 14,
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                  <Button
                    variant="outline"
                    onClick={() => setShowNewPollModal(false)}
                    style={{
                      borderRadius: 10,
                      borderColor: '#CBD5E1',
                      color: '#334E68',
                      fontWeight: 600
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="primary"
                    type="submit"
                    style={{
                      backgroundColor: '#087E8B',
                      borderRadius: 10,
                      fontWeight: 700,
                      padding: '10px 20px'
                    }}
                  >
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
