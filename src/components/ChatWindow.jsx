import React, { useState, useEffect, useRef } from 'react';
import { Send, MessageSquare, ShieldAlert, Sparkles, BookOpen, GraduationCap } from 'lucide-react';

export default function ChatWindow({ applications, projects, chatMessages, onSendMessage }) {
  // Matches are applications that have been accepted
  const matches = applications.filter(app => app.status === 'accepted');
  
  const [activeMatchId, setActiveMatchId] = useState(matches[0]?.id || null);
  const [inputText, setInputText] = useState('');
  
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom of chats
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, activeMatchId]);

  // Set active match if none selected but matches exist
  useEffect(() => {
    if (!activeMatchId && matches.length > 0) {
      setActiveMatchId(matches[0].id);
    }
  }, [matches, activeMatchId]);

  const activeMatch = matches.find(m => m.id === activeMatchId);
  const currentMessages = activeMatchId ? (chatMessages[activeMatchId] || []) : [];

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim() || !activeMatchId) return;

    onSendMessage(activeMatchId, 'You', inputText.trim());
    setInputText('');
    
    // Simulate auto-response after 1.5 seconds for visual magic!
    const partnerName = activeMatch.applicantProfile.name;
    const triggerAutoResponse = () => {
      const responses = [
        "That sounds like a solid plan! Let's draft a task list.",
        "Awesome! I'll clone the repo and check out the layout.",
        "Totally agree. Should we create a Discord server to share documents?",
        "Sounds great. I am free to hop on a quick call tonight!",
        "Perfect. I'll get started on the basic setup right away."
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      onSendMessage(activeMatchId, partnerName, randomResponse);
    };

    setTimeout(triggerAutoResponse, 1500);
  };

  const getProjectTitle = (projectId) => {
    const project = projects.find(p => p.id === projectId);
    return project ? project.title : 'Project';
  };

  return (
    <div style={{
      maxWidth: '1100px',
      margin: '0 auto',
      padding: '0 16px 40px 16px',
      height: 'calc(100vh - 160px)',
      minHeight: '550px',
      display: 'grid',
      gridTemplateColumns: '320px 1fr',
      gap: '20px',
    }} className="animate-scale-up">

      {/* LEFT: Matches List */}
      <div className="glass-panel" style={{
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        border: '1px solid rgba(255, 255, 255, 0.08)'
      }}>
        <div style={{
          padding: '20px',
          borderBottom: '1px solid var(--border-light)',
          background: 'rgba(0,0,0,0.15)'
        }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: '700', margin: '0', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MessageSquare size={18} style={{ color: 'var(--tinder-pink)' }} />
            Active Chats
          </h3>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            {matches.length} active match{matches.length !== 1 ? 'es' : ''}
          </span>
        </div>

        <div style={{ flexGrow: '1', overflowY: 'auto', padding: '10px' }}>
          {matches.length > 0 ? (
            matches.map(match => {
              const isActive = match.id === activeMatchId;
              const lastMsgArray = chatMessages[match.id] || [];
              const lastMsg = lastMsgArray[lastMsgArray.length - 1];

              return (
                <div
                  key={match.id}
                  onClick={() => setActiveMatchId(match.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    background: isActive ? 'rgba(253, 38, 125, 0.08)' : 'transparent',
                    border: isActive ? '1px solid rgba(253, 38, 125, 0.2)' : '1px solid transparent',
                    transition: 'all 0.2s ease',
                    marginBottom: '6px'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.background = 'transparent';
                  }}
                >
                  {/* Match Avatar */}
                  <div style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '50%',
                    background: 'var(--tinder-gradient)',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: '700',
                    fontSize: '1.1rem',
                    flexShrink: '0'
                  }}>
                    {match.applicantProfile.name.charAt(0).toUpperCase()}
                  </div>

                  {/* Info details */}
                  <div style={{ textAlign: 'left', overflow: 'hidden', flexGrow: '1' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                      <h4 style={{ margin: '0', fontSize: '0.95rem', fontWeight: '600', color: 'white', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {match.applicantProfile.name}
                      </h4>
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--tinder-pink)', display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontWeight: '500' }}>
                      {getProjectTitle(match.projectId)}
                    </span>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '4px 0 0 0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {lastMsg ? lastMsg.text : 'Chat unlocked. Say hello!'}
                    </p>
                  </div>
                </div>
              );
            })
          ) : (
            <div style={{ padding: '40px 20px', textAlign: 'center', color: 'var(--text-muted)' }}>
              <p style={{ fontSize: '0.85rem', fontStyle: 'italic' }}>
                No active chats yet. Accept applicants on your dashboard to unlock chat streams!
              </p>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT: Active Chat pane */}
      <div className="glass-panel" style={{
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        background: 'rgba(12, 14, 23, 0.9)'
      }}>
        {activeMatch ? (
          <>
            {/* Active chat header */}
            <div style={{
              padding: '16px 24px',
              borderBottom: '1px solid var(--border-light)',
              background: 'rgba(0,0,0,0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              textAlign: 'left'
            }}>
              <div>
                <h3 style={{ margin: '0', fontSize: '1.15rem', fontWeight: '700', color: 'white' }}>
                  {activeMatch.applicantProfile.name}
                </h3>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Project: <strong>{getProjectTitle(activeMatch.projectId)}</strong>
                </span>
              </div>

              {/* View brief details */}
              <div style={{
                fontSize: '0.75rem',
                color: 'var(--text-secondary)',
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid var(--border-light)',
                padding: '4px 10px',
                borderRadius: '8px'
              }}>
                {activeMatch.applicantProfile.department} • {activeMatch.applicantProfile.year}
              </div>
            </div>

            {/* Message Stream */}
            <div style={{
              flexGrow: '1',
              overflowY: 'auto',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}>
              {currentMessages.map((msg, idx) => {
                if (msg.sender === 'system') {
                  return (
                    <div key={idx} style={{
                      margin: '12px auto',
                      background: 'rgba(253, 38, 125, 0.06)',
                      border: '1px solid rgba(253, 38, 125, 0.15)',
                      padding: '4px 14px',
                      borderRadius: '20px',
                      fontSize: '0.75rem',
                      color: 'var(--tinder-pink)',
                      fontWeight: '600',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}>
                      <Sparkles size={12} />
                      {msg.text}
                    </div>
                  );
                }

                const isMe = msg.sender === 'You';
                return (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      justifyContent: isMe ? 'flex-end' : 'flex-start',
                      width: '100%',
                    }}
                  >
                    <div style={{
                      maxWidth: '70%',
                      textAlign: 'left'
                    }}>
                      {/* Name of sender (only if not me) */}
                      {!isMe && (
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginLeft: '8px', marginBottom: '2px', display: 'block' }}>
                          {msg.sender}
                        </span>
                      )}

                      {/* Bubble content */}
                      <div style={{
                        background: isMe ? 'var(--tinder-gradient)' : 'rgba(255, 255, 255, 0.07)',
                        color: 'white',
                        padding: '10px 16px',
                        borderRadius: isMe ? '18px 18px 2px 18px' : '18px 18px 18px 2px',
                        fontSize: '0.9rem',
                        lineHeight: '1.45',
                        boxShadow: isMe ? '0 4px 10px rgba(253, 38, 125, 0.15)' : 'none',
                        border: isMe ? 'none' : '1px solid var(--border-light)'
                      }}>
                        {msg.text}
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Input field footer */}
            <form onSubmit={handleSend} style={{
              padding: '16px 24px',
              borderTop: '1px solid var(--border-light)',
              background: 'rgba(0,0,0,0.2)',
              display: 'flex',
              gap: '12px'
            }}>
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={`Send a message to ${activeMatch.applicantProfile.name}...`}
                style={{
                  flexGrow: '1',
                  background: 'rgba(0, 0, 0, 0.3)',
                  border: '1px solid var(--border-light)',
                  borderRadius: '12px',
                  color: 'white',
                  padding: '12px 16px',
                  fontSize: '0.95rem'
                }}
              />
              
              <button
                type="submit"
                className="btn-primary"
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '12px',
                  padding: '0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: '0'
                }}
                disabled={!inputText.trim()}
              >
                <Send size={18} />
              </button>
            </form>
          </>
        ) : (
          /* Empty Chat view */
          <div style={{
            flexGrow: '1',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px',
            color: 'var(--text-muted)'
          }}>
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid var(--border-light)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '16px'
            }}>
              <ShieldAlert size={28} style={{ color: 'var(--text-muted)' }} />
            </div>
            <h4 style={{ color: 'white', fontSize: '1.1rem', fontWeight: '600', marginBottom: '6px' }}>
              No Active Conversation
            </h4>
            <p style={{ fontSize: '0.85rem', maxWidth: '300px', margin: '0 auto', lineHeight: '1.4' }}>
              Select a matched student from the sidebar on the left, or review applicants to form matches.
            </p>
          </div>
        )}
      </div>

    </div>
  );
}
