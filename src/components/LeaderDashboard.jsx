import React, { useState } from 'react';
import { Check, X, Award, Trophy, MessageSquare, Briefcase, GraduationCap, Users } from 'lucide-react';

// Custom inline SVG icons for brands removed in recent Lucide versions
function Github({ size = 16, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function Linkedin({ size = 16, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" rx="1" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}


export default function LeaderDashboard({ projects, applications, onAcceptApplication, onRejectApplication, setActiveTab }) {
  const [selectedProjectId, setSelectedProjectId] = useState('all');

  // Filter projects to only those created or managed by the user (mocked as user projects or all)
  const userProjects = projects; 

  const filteredApplications = applications.filter(app => {
    if (selectedProjectId === 'all') return app.status === 'pending';
    return app.projectId === selectedProjectId && app.status === 'pending';
  });

  const getProjectTitle = (projectId) => {
    const project = projects.find(p => p.id === projectId);
    return project ? project.title : 'Unknown Project';
  };

  const getAcceptedCount = () => {
    return applications.filter(app => app.status === 'accepted').length;
  };

  const getRejectedCount = () => {
    return applications.filter(app => app.status === 'rejected').length;
  };

  return (
    <div style={{
      maxWidth: '1100px',
      margin: '0 auto',
      padding: '0 16px 40px 16px',
      textAlign: 'left'
    }} className="animate-scale-up">

      {/* Header Statistics Banner */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '16px',
        marginBottom: '32px'
      }}>
        {[
          { label: 'Active Projects', value: userProjects.length, icon: Briefcase, color: 'var(--info)' },
          { label: 'Pending Applicants', value: applications.filter(a => a.status === 'pending').length, icon: Users, color: 'var(--tinder-orange)' },
          { label: 'Matched Teammates', value: getAcceptedCount(), icon: Check, color: 'var(--success)' },
          { label: 'Rejected Applications', value: getRejectedCount(), icon: X, color: 'var(--danger)' }
        ].map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="glass-card" style={{
              padding: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderRadius: '16px',
              background: 'rgba(23, 28, 45, 0.45)'
            }}>
              <div>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>
                  {stat.label}
                </span>
                <span style={{ fontSize: '1.8rem', fontWeight: '700', color: 'white' }}>
                  {stat.value}
                </span>
              </div>
              <div style={{
                background: 'rgba(255,255,255,0.03)',
                padding: '12px',
                borderRadius: '12px',
                border: '1px solid var(--border-light)'
              }}>
                <Icon size={24} style={{ color: stat.color }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Project Selector Tab Row */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px',
        marginBottom: '24px',
        borderBottom: '1px solid var(--border-light)',
        paddingBottom: '16px'
      }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700', margin: '0' }}>
            Review Applicants
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '2px' }}>
            Screen candidate profiles, view their github/leetcode handles, and accept them to start chatting.
          </p>
        </div>

        {/* Dropdown Filter */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Filter by Project:</span>
          <select 
            value={selectedProjectId} 
            onChange={(e) => setSelectedProjectId(e.target.value)}
            style={{
              width: '240px',
              background: 'rgba(18, 22, 34, 0.8)',
              border: '1px solid var(--border-light)',
              borderRadius: '8px',
              color: 'white',
              padding: '8px 12px',
              fontSize: '0.85rem'
            }}
          >
            <option value="all">All Projects ({applications.filter(a => a.status === 'pending').length})</option>
            {userProjects.map(proj => (
              <option key={proj.id} value={proj.id}>
                {proj.title} ({applications.filter(a => a.projectId === proj.id && a.status === 'pending').length})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Applicants List Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {filteredApplications.length > 0 ? (
          filteredApplications.map(app => {
            const candidate = app.applicantProfile;
            return (
              <div key={app.id} className="glass-panel animate-scale-up" style={{
                display: 'grid',
                gridTemplateColumns: '1.2fr 1fr',
                gap: '24px',
                padding: '24px',
                borderRadius: '20px',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                background: 'linear-gradient(135deg, rgba(23, 28, 45, 0.8) 0%, rgba(13, 17, 26, 0.9) 100%)'
              }}>
                
                {/* Column 1: Candidate Profile Info */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {/* Header info */}
                  <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                    <div style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '50%',
                      background: 'var(--tinder-gradient)',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.5rem',
                      fontWeight: '700'
                    }}>
                      {candidate.name ? candidate.name.charAt(0).toUpperCase() : 'S'}
                    </div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <h3 style={{ margin: '0', fontSize: '1.25rem', fontWeight: '700', color: 'white' }}>
                          {candidate.name}
                        </h3>
                        <span style={{
                          background: 'rgba(255,255,255,0.08)',
                          border: '1px solid var(--border-light)',
                          color: 'var(--text-secondary)',
                          fontSize: '0.7rem',
                          fontWeight: '600',
                          padding: '2px 8px',
                          borderRadius: '10px'
                        }}>
                          {candidate.year}
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                        <GraduationCap size={14} style={{ color: 'var(--tinder-pink)' }} />
                        <span>{candidate.department}</span>
                      </div>
                    </div>
                  </div>

                  {/* Bio */}
                  <div>
                    <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '1px', marginBottom: '4px' }}>
                      About
                    </h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                      {candidate.bio}
                    </p>
                  </div>

                  {/* Skills */}
                  <div>
                    <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '1px', marginBottom: '6px' }}>
                      Skills
                    </h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {candidate.skills.map((skill, idx) => (
                        <span key={idx} className="skill-badge">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Social Handles */}
                  <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginTop: '4px' }}>
                    {candidate.github && (
                      <a href={candidate.github} target="_blank" rel="noopener noreferrer" style={{
                        display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--text-secondary)', textDecoration: 'none'
                      }}>
                        <Github size={16} />
                        <span>GitHub</span>
                      </a>
                    )}
                    {candidate.linkedin && (
                      <a href={candidate.linkedin} target="_blank" rel="noopener noreferrer" style={{
                        display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--text-secondary)', textDecoration: 'none'
                      }}>
                        <Linkedin size={16} />
                        <span>LinkedIn</span>
                      </a>
                    )}
                    {candidate.leetcode && (
                      <a href={candidate.leetcode} target="_blank" rel="noopener noreferrer" style={{
                        display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--tinder-orange)', textDecoration: 'none'
                      }}>
                        <span style={{ border: '1px solid var(--tinder-orange)', padding: '0 4px', borderRadius: '4px', fontSize: '0.65rem' }}>LC</span>
                        <span>LeetCode</span>
                      </a>
                    )}
                    {candidate.codeforces && (
                      <a href={candidate.codeforces} target="_blank" rel="noopener noreferrer" style={{
                        display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--tinder-pink)', textDecoration: 'none'
                      }}>
                        <span style={{ border: '1px solid var(--tinder-pink)', padding: '0 4px', borderRadius: '4px', fontSize: '0.65rem' }}>CF</span>
                        <span>Codeforces</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Column 2: Application Message & Decision */}
                <div style={{
                  borderLeft: '1px solid var(--border-light)',
                  paddingLeft: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '16px'
                }}>
                  {/* Applied Project Info */}
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      Applying for project
                    </span>
                    <h4 style={{ fontSize: '1rem', color: 'white', fontWeight: '600', marginTop: '2px' }}>
                      {getProjectTitle(app.projectId)}
                    </h4>
                  </div>

                  {/* Application Message */}
                  <div style={{
                    background: 'rgba(253, 38, 125, 0.04)',
                    border: '1px solid rgba(253, 38, 125, 0.15)',
                    padding: '16px',
                    borderRadius: '12px',
                    flexGrow: '1',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    position: 'relative'
                  }}>
                    <MessageSquare size={14} style={{
                      position: 'absolute', top: '10px', right: '12px', color: 'var(--tinder-pink)', opacity: '0.5'
                    }} />
                    <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--tinder-pink)', textTransform: 'uppercase', marginBottom: '6px', display: 'block' }}>
                      Why I want to join:
                    </span>
                    <p style={{
                      fontSize: '0.85rem', color: 'var(--text-primary)', fontStyle: 'italic', margin: '0', lineHeight: '1.4'
                    }}>
                      "{app.message || 'No pitch message written. Swipe matching only.'}"
                    </p>
                  </div>

                  {/* Achievements, if any */}
                  {candidate.achievements && (
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', fontSize: '0.8rem', color: 'var(--tinder-orange)' }}>
                      <Trophy size={14} style={{ marginTop: '2px', flexShrink: '0' }} />
                      <span style={{ lineHeight: '1.3' }}><strong>Achievements:</strong> {candidate.achievements}</span>
                    </div>
                  )}

                  {/* Decision Buttons */}
                  <div style={{ display: 'flex', gap: '12px', marginTop: '4px' }}>
                    <button
                      onClick={() => onRejectApplication(app.id)}
                      className="btn-danger"
                      style={{
                        flex: '1', padding: '10px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
                      }}
                    >
                      <X size={16} />
                      Reject
                    </button>
                    
                    <button
                      onClick={() => onAcceptApplication(app.id)}
                      className="btn-success"
                      style={{
                        flex: '1.5', padding: '10px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                        background: 'rgba(16, 185, 129, 0.15)', borderColor: 'var(--success)'
                      }}
                    >
                      <Check size={16} />
                      Accept Candidate
                    </button>
                  </div>
                </div>

              </div>
            );
          })
        ) : (
          /* Empty State */
          <div className="glass-panel" style={{
            padding: '60px 40px',
            textAlign: 'center',
            borderRadius: '24px',
            border: '1px dashed rgba(255,255,255,0.1)',
            background: 'rgba(18, 22, 34, 0.3)'
          }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '8px', color: 'white' }}>
              No Pending Applicants
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '460px', margin: '0 auto 24px auto', lineHeight: '1.5' }}>
              You don't have any pending applications at the moment. Try posting a new project with clear skill requirements to attract more applicants, or check your active matches in the chat tab!
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button
                onClick={() => setActiveTab('createProject')}
                className="btn-primary"
                style={{ padding: '10px 20px', borderRadius: '10px' }}
              >
                Post New Project
              </button>
              
              <button
                onClick={() => setActiveTab('chat')}
                className="btn-secondary"
                style={{ padding: '10px 20px', borderRadius: '10px' }}
              >
                Go to Chats
              </button>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
