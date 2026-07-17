import React, { useState } from 'react';
import { X, Heart, Users, Calendar, RefreshCw, Send, CheckCircle, ArrowRight } from 'lucide-react';

export default function StudentSwipe({ projects, swipes, onSwipeLeft, onSwipeRight, onResetSwipes, setActiveTab }) {
  // Filter out projects that have already been swiped
  const unswipedProjects = projects.filter(project => swipes[project.id] === undefined);
  
  const currentProject = unswipedProjects[0];
  
  const [animationClass, setAnimationClass] = useState('');
  const [stamp, setStamp] = useState(null); // 'like' or 'nope'
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [whyJoinMessage, setWhyJoinMessage] = useState('');

  const triggerSwipeLeft = () => {
    if (!currentProject) return;
    setStamp('nope');
    setAnimationClass('animate-swipe-left');
    
    setTimeout(() => {
      onSwipeLeft(currentProject.id);
      resetState();
    }, 400000 / 1000); // 400ms matching animation
  };

  const triggerSwipeRight = () => {
    if (!currentProject) return;
    // Show apply modal first to allow custom message
    setShowApplyModal(true);
  };

  const confirmSwipeRight = () => {
    setShowApplyModal(false);
    setStamp('like');
    setAnimationClass('animate-swipe-right');
    
    setTimeout(() => {
      onSwipeRight(currentProject.id, whyJoinMessage);
      resetState();
    }, 400);
  };

  const resetState = () => {
    setAnimationClass('');
    setStamp(null);
    setWhyJoinMessage('');
  };

  return (
    <div style={{
      maxWidth: '500px',
      margin: '0 auto',
      padding: '20px 16px 60px 16px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      minHeight: '650px',
      position: 'relative'
    }} className="animate-scale-up">

      {/* Optional "Why should I join?" Modal */}
      {showApplyModal && (
        <div style={{
          position: 'fixed',
          top: '0',
          left: '0',
          width: '100%',
          height: '100%',
          background: 'rgba(5, 7, 12, 0.85)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: '999',
          padding: '20px'
        }}>
          <div className="glass-panel" style={{
            width: '100%',
            maxWidth: '440px',
            padding: '28px',
            border: '1px solid rgba(253, 38, 125, 0.3)',
            background: 'var(--bg-surface)',
            boxShadow: 'var(--shadow-premium), var(--shadow-glow)',
            textAlign: 'left'
          }}>
            <h3 style={{ fontSize: '1.4rem', fontWeight: '700', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Send style={{ color: 'var(--tinder-pink)' }} size={20} />
              Apply to {currentProject?.title}
            </h3>
            
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '20px' }}>
              Tell <strong>{currentProject?.leaderName}</strong> why you are interested and what skills you can bring to the team.
            </p>

            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '8px', fontWeight: '600' }}>
              Your Message (Optional)
            </label>
            <textarea
              rows={4}
              value={whyJoinMessage}
              onChange={(e) => setWhyJoinMessage(e.target.value)}
              placeholder="e.g. Hey Sarah, I have built 2 projects using React Native and MongoDB, and would love to help design the dashboard UI!"
              style={{
                background: 'rgba(0,0,0,0.25)',
                border: '1px solid var(--border-light)',
                borderRadius: '10px',
                padding: '12px',
                color: 'var(--text-primary)',
                fontSize: '0.95rem',
                width: '100%',
                resize: 'none',
                marginBottom: '24px'
              }}
            />

            <div style={{ display: 'flex', gap: '12px' }}>
              <button 
                onClick={() => {
                  setShowApplyModal(false);
                  setWhyJoinMessage('');
                }}
                className="btn-secondary" 
                style={{ flex: '1', padding: '12px', borderRadius: '10px' }}
              >
                Cancel
              </button>
              <button 
                onClick={confirmSwipeRight}
                className="btn-primary" 
                style={{ flex: '1.5', padding: '12px', borderRadius: '10px' }}
              >
                Send Application
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Tinder Card Workspace */}
      <div style={{
        position: 'relative',
        width: '100%',
        height: '480px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        perspective: '1000px',
      }}>
        {currentProject ? (
          <div 
            className={`glass-panel ${animationClass}`}
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              borderRadius: '24px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              cursor: 'grab',
              userSelect: 'none',
              transformOrigin: 'bottom center',
              background: 'linear-gradient(180deg, rgba(28, 35, 54, 0.95) 0%, rgba(13, 17, 26, 0.98) 100%)',
              boxShadow: 'var(--shadow-premium)'
            }}
          >
            {/* Stamp Overlays */}
            {stamp === 'like' && (
              <div style={{
                position: 'absolute',
                top: '40px',
                left: '40px',
                border: '4px solid var(--success)',
                color: 'var(--success)',
                fontSize: '2.5rem',
                fontWeight: '800',
                padding: '6px 18px',
                borderRadius: '8px',
                transform: 'rotate(-15deg)',
                zIndex: '10',
                textTransform: 'uppercase',
                letterSpacing: '3px',
                background: 'rgba(16, 185, 129, 0.15)',
                boxShadow: '0 0 15px rgba(16, 185, 129, 0.2)'
              }}>
                LIKE
              </div>
            )}
            {stamp === 'nope' && (
              <div style={{
                position: 'absolute',
                top: '40px',
                right: '40px',
                border: '4px solid var(--danger)',
                color: 'var(--danger)',
                fontSize: '2.5rem',
                fontWeight: '800',
                padding: '6px 18px',
                borderRadius: '8px',
                transform: 'rotate(15deg)',
                zIndex: '10',
                textTransform: 'uppercase',
                letterSpacing: '3px',
                background: 'rgba(239, 68, 68, 0.15)',
                boxShadow: '0 0 15px rgba(239, 68, 68, 0.2)'
              }}>
                NOPE
              </div>
            )}

            {/* Top header area */}
            <div style={{
              background: 'var(--tinder-gradient)',
              padding: '18px 24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
              <span style={{
                fontSize: '0.75rem',
                fontWeight: '800',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                background: 'rgba(255, 255, 255, 0.25)',
                color: 'white',
                padding: '3px 10px',
                borderRadius: '20px',
              }}>
                {currentProject.type}
              </span>
              <span style={{
                fontSize: '0.8rem',
                fontWeight: '600',
                color: 'white',
                opacity: '0.9',
              }}>
                Lead: {currentProject.leaderName}
              </span>
            </div>

            {/* Card Body */}
            <div style={{
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              textAlign: 'left',
              flexGrow: '1',
              overflowY: 'auto'
            }}>
              <div>
                <h2 style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: 'white',
                  lineHeight: '1.2',
                }}>
                  {currentProject.title}
                </h2>
              </div>

              <p style={{
                fontSize: '0.9rem',
                color: 'var(--text-secondary)',
                lineHeight: '1.5',
                margin: '0',
                flexGrow: '1'
              }}>
                {currentProject.description}
              </p>

              {/* Required Skills */}
              <div>
                <h4 style={{
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  color: 'var(--text-muted)',
                  marginBottom: '8px'
                }}>
                  Required Skills
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {currentProject.skills.map((skill, idx) => (
                    <span key={idx} className="skill-badge-accent">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Card Footer Details */}
            <div style={{
              padding: '16px 24px',
              borderTop: '1px solid var(--border-light)',
              background: 'rgba(0, 0, 0, 0.2)',
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Users size={16} style={{ color: 'var(--tinder-pink)' }} />
                <span>Team Size: <strong>{currentProject.teamSize}</strong></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Calendar size={16} style={{ color: 'var(--tinder-orange)' }} />
                <span>Deadline: <strong>{currentProject.deadline}</strong></span>
              </div>
            </div>

          </div>
        ) : (
          /* Empty Card State */
          <div className="glass-panel" style={{
            width: '100%',
            height: '100%',
            borderRadius: '24px',
            border: '1px dashed rgba(253, 38, 125, 0.3)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px',
            textAlign: 'center',
            background: 'rgba(18, 22, 34, 0.4)',
            boxShadow: 'var(--shadow-premium)'
          }}>
            <div style={{
              width: '70px',
              height: '70px',
              borderRadius: '50%',
              background: 'rgba(253, 38, 125, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '20px',
              border: '2px solid rgba(253, 38, 125, 0.3)',
            }}>
              <CheckCircle size={36} style={{ color: 'var(--tinder-pink)' }} />
            </div>

            <h3 style={{ fontSize: '1.4rem', fontWeight: '700', marginBottom: '10px' }}>
              You've Swiped 'Em All!
            </h3>
            
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '32px', lineHeight: '1.5' }}>
              There are no more active projects matching your query. Check back later, or create a project of your own to find teammates!
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
              <button 
                onClick={onResetSwipes} 
                className="btn-primary" 
                style={{ width: '100%', padding: '12px', borderRadius: '12px' }}
              >
                <RefreshCw size={18} />
                Reset & Swipe Again
              </button>
              
              <button 
                onClick={() => setActiveTab('createProject')} 
                className="btn-secondary" 
                style={{ width: '100%', padding: '12px', borderRadius: '12px' }}
              >
                Post Your Project
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Swipe Action Buttons (Tinder Style) */}
      {currentProject && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '32px',
          marginTop: '32px',
        }}>
          {/* Nope Button */}
          <button
            onClick={triggerSwipeLeft}
            style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: 'rgba(239, 68, 68, 0.1)',
              border: '2px solid var(--danger)',
              color: 'var(--danger)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 10px rgba(239, 68, 68, 0.15)',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--danger)';
              e.currentTarget.style.color = 'white';
              e.currentTarget.style.transform = 'scale(1.08)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
              e.currentTarget.style.color = 'var(--danger)';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            <X size={28} strokeWidth={2.5} />
          </button>

          {/* Like/Apply Button */}
          <button
            onClick={triggerSwipeRight}
            style={{
              width: '70px',
              height: '70px',
              borderRadius: '50%',
              background: 'var(--tinder-gradient)',
              border: 'none',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 8px 20px rgba(253, 38, 125, 0.3)',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.08)';
              e.currentTarget.style.boxShadow = '0 10px 25px rgba(253, 38, 125, 0.45)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(253, 38, 125, 0.3)';
            }}
          >
            <Heart size={32} strokeWidth={2.5} fill="white" />
          </button>
        </div>
      )}
    </div>
  );
}
