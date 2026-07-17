import React, { useState } from 'react';
import { PlusCircle, Plus, Users, Calendar, Trash, Sparkles } from 'lucide-react';

export default function ProjectCreator({ userProfileName, onCreateProject }) {
  const [title, setTitle] = useState('');
  const [type, setType] = useState('Hackathon');
  const [description, setDescription] = useState('');
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState('');
  const [teamSize, setTeamSize] = useState(3);
  const [deadline, setDeadline] = useState('');
  const [showToast, setShowToast] = useState(false);

  const handleAddSkill = (e) => {
    e.preventDefault();
    const cleanSkill = skillInput.trim();
    if (cleanSkill && !skills.includes(cleanSkill)) {
      setSkills([...skills, cleanSkill]);
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !description || !deadline) {
      alert('Please fill in all required fields (Title, Description, and Deadline).');
      return;
    }

    const newProject = {
      id: `user-proj-${Date.now()}`,
      title,
      leaderName: userProfileName || 'You (Team Leader)',
      type,
      description,
      skills: skills.length > 0 ? skills : ['General Developer'],
      teamSize: parseInt(teamSize, 10),
      deadline
    };

    onCreateProject(newProject);
    setShowToast(true);
    
    // Reset Form
    setTitle('');
    setType('Hackathon');
    setDescription('');
    setSkills([]);
    setTeamSize(3);
    setDeadline('');

    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  return (
    <div style={{
      maxWidth: '1100px',
      margin: '0 auto',
      padding: '0 16px 40px 16px',
      display: 'grid',
      gridTemplateColumns: '1.2fr 1fr',
      gap: '32px',
      alignItems: 'start',
    }} className="animate-scale-up">
      {/* Toast Notification */}
      {showToast && (
        <div style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          background: 'var(--tinder-gradient)',
          color: 'white',
          padding: '12px 24px',
          borderRadius: '12px',
          boxShadow: '0 10px 25px rgba(253, 38, 125, 0.4)',
          zIndex: '999',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontWeight: '600',
          animation: 'scale-up 0.2s ease-out'
        }}>
          <CheckCircle size={18} color="white" />
          Project Post Created Successfully!
        </div>
      )}

      {/* LEFT: Project Form */}
      <div className="glass-panel" style={{ padding: '32px', textAlign: 'left' }}>
        <h2 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <PlusCircle style={{ color: 'var(--tinder-pink)' }} />
          Post a New Project
        </h2>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: '500' }}>
              Project Title *
            </label>
            <input 
              type="text" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
              placeholder="e.g. Next-Gen Fintech App, AI Smart Resume Builder"
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: '500' }}>
                Project Category
              </label>
              <select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="Hackathon">Hackathon</option>
                <option value="Research Project">Research Project</option>
                <option value="Startup / Side Project">Startup / Side Project</option>
                <option value="Course Project">Course Project</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: '500' }}>
                Team Size Limit
              </label>
              <select value={teamSize} onChange={(e) => setTeamSize(e.target.value)}>
                <option value="2">2 People</option>
                <option value="3">3 People</option>
                <option value="4">4 People</option>
                <option value="5">5 People</option>
                <option value="6">6+ People</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: '500' }}>
              Project Description *
            </label>
            <textarea 
              rows={4}
              value={description} 
              onChange={(e) => setDescription(e.target.value)} 
              placeholder="Describe the project goal, context, and what you aim to achieve. Make it exciting to attract top talent!"
              required
              style={{ resize: 'vertical' }}
            />
          </div>

          {/* Skills Management */}
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: '500' }}>
              Required Skills / Tools
            </label>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
              <input 
                type="text" 
                value={skillInput} 
                onChange={(e) => setSkillInput(e.target.value)} 
                placeholder="Add a required skill (e.g. React, Python, Solidity)"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSkill(e);
                  }
                }}
              />
              <button 
                type="button" 
                onClick={handleAddSkill} 
                className="btn-primary" 
                style={{ width: '42px', height: '42px', borderRadius: '8px', padding: '0' }}
              >
                <Plus size={20} />
              </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', minHeight: '40px', background: 'rgba(0,0,0,0.15)', padding: '10px', borderRadius: '8px', border: '1px dashed var(--border-light)' }}>
              {skills.length > 0 ? (
                skills.map((skill, idx) => (
                  <span key={idx} className="skill-badge" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    {skill}
                    <button 
                      type="button" 
                      onClick={() => handleRemoveSkill(skill)}
                      style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '1rem', padding: '0', display: 'flex', alignItems: 'center' }}
                    >
                      &times;
                    </button>
                  </span>
                ))
              ) : (
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontStyle: 'italic', display: 'flex', alignItems: 'center' }}>
                  No required skills added. Adding skills helps candidates know if they match.
                </span>
              )}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: '500' }}>
                Application Deadline *
              </label>
              <input 
                type="date" 
                value={deadline} 
                onChange={(e) => setDeadline(e.target.value)} 
                required
              />
            </div>
          </div>

          <button type="submit" className="btn-primary" style={{ padding: '14px', borderRadius: '10px', marginTop: '10px', fontSize: '1rem' }}>
            <Sparkles size={18} />
            Publish Project Post
          </button>
        </form>
      </div>

      {/* RIGHT: Live Preview Card */}
      <div style={{ position: 'sticky', top: '100px' }}>
        <h3 style={{ fontSize: '1.25rem', marginBottom: '16px', color: 'var(--text-secondary)', textAlign: 'left' }}>
          Card Preview (How students see it)
        </h3>

        <div className="glass-panel" style={{
          height: '460px',
          borderRadius: '24px',
          border: '1px solid rgba(253, 38, 125, 0.2)',
          boxShadow: 'var(--shadow-premium), var(--shadow-glow)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(180deg, rgba(28, 35, 54, 0.95) 0%, rgba(13, 17, 26, 0.98) 100%)',
          textAlign: 'left'
        }}>
          {/* Header */}
          <div style={{
            background: 'var(--tinder-gradient)',
            padding: '16px 20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <span style={{
              fontSize: '0.7rem',
              fontWeight: '800',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              background: 'rgba(255, 255, 255, 0.25)',
              color: 'white',
              padding: '2px 8px',
              borderRadius: '20px',
            }}>
              {type}
            </span>
            <span style={{
              fontSize: '0.75rem',
              fontWeight: '600',
              color: 'white',
              opacity: '0.9',
            }}>
              Lead: {userProfileName || 'You'}
            </span>
          </div>

          {/* Body */}
          <div style={{
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            flexGrow: '1',
            overflowY: 'auto'
          }}>
            <h2 style={{
              fontSize: '1.35rem',
              fontWeight: '700',
              color: 'white',
              lineHeight: '1.2',
            }}>
              {title || 'Your Project Title'}
            </h2>

            <p style={{
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
              lineHeight: '1.4',
              margin: '0',
              flexGrow: '1',
              fontStyle: description ? 'normal' : 'italic'
            }}>
              {description || 'Enter a project description on the left to see this card update dynamically in real time...'}
            </p>

            {/* Required Skills */}
            <div>
              <h4 style={{
                fontSize: '0.7rem',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                color: 'var(--text-muted)',
                marginBottom: '6px'
              }}>
                Required Skills
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {skills.length > 0 ? (
                  skills.map((skill, idx) => (
                    <span key={idx} className="skill-badge-accent">
                      {skill}
                    </span>
                  ))
                ) : (
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontStyle: 'italic' }}>
                    No skills added yet
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div style={{
            padding: '12px 20px',
            borderTop: '1px solid var(--border-light)',
            background: 'rgba(0, 0, 0, 0.2)',
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.8rem',
            color: 'var(--text-secondary)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Users size={14} style={{ color: 'var(--tinder-pink)' }} />
              <span>Team Size: <strong>{teamSize}</strong></span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Calendar size={14} style={{ color: 'var(--tinder-orange)' }} />
              <span>Deadline: <strong>{deadline || 'Not set'}</strong></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Simple check icon replacement for validation
function CheckCircle({ size, color }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || "currentColor"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}
