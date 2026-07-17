import React, { useState } from 'react';
import { Award, Trash2, Plus, Sparkles, Trophy, BookOpen, GraduationCap } from 'lucide-react';

// Custom inline SVG icons for brands removed in recent Lucide versions
function Github({ size = 20, ...props }) {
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

function Linkedin({ size = 20, ...props }) {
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


export default function ProfileView({ profile, onSave }) {
  const [name, setName] = useState(profile.name || '');
  const [department, setDepartment] = useState(profile.department || '');
  const [year, setYear] = useState(profile.year || '1st Year');
  const [bio, setBio] = useState(profile.bio || '');
  const [skills, setSkills] = useState(profile.skills || []);
  const [skillInput, setSkillInput] = useState('');
  const [github, setGithub] = useState(profile.github || '');
  const [leetcode, setLeetcode] = useState(profile.leetcode || '');
  const [codeforces, setCodeforces] = useState(profile.codeforces || '');
  const [linkedin, setLinkedin] = useState(profile.linkedin || '');
  const [achievements, setAchievements] = useState(profile.achievements || '');
  
  const [showNotification, setShowNotification] = useState(false);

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

  const handleSave = () => {
    const updatedProfile = {
      name,
      department,
      year,
      bio,
      skills,
      github,
      leetcode,
      codeforces,
      linkedin,
      achievements
    };
    onSave(updatedProfile);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  return (
    <div style={{
      maxWidth: '1100px',
      margin: '0 auto',
      padding: '0 16px 40px 16px',
      display: 'grid',
      gridTemplateColumns: '1fr 1.2fr',
      gap: '32px',
      alignItems: 'start',
    }} className="animate-scale-up">
      {/* Toast Notification */}
      {showNotification && (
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
          <Sparkles size={18} />
          Profile Saved Successfully!
        </div>
      )}

      {/* LEFT: Gorgeous Preview Card */}
      <div style={{ position: 'sticky', top: '100px' }}>
        <h3 style={{ fontSize: '1.25rem', marginBottom: '16px', color: 'var(--text-secondary)' }}>
          Profile Live Preview
        </h3>
        
        {/* Tinder Profile Card */}
        <div className="glass-panel" style={{
          overflow: 'hidden',
          borderRadius: '24px',
          border: '1px solid rgba(253, 38, 125, 0.2)',
          boxShadow: 'var(--shadow-premium), var(--shadow-glow)',
          background: 'linear-gradient(180deg, rgba(23, 28, 45, 0.95) 0%, rgba(12, 14, 23, 0.98) 100%)'
        }}>
          {/* Card Header Profile Banner */}
          <div style={{
            height: '120px',
            background: 'var(--tinder-gradient)',
            position: 'relative',
            display: 'flex',
            alignItems: 'flex-end',
            padding: '16px',
          }}>
            {/* Abstract visual decor */}
            <div style={{
              position: 'absolute',
              top: '0',
              left: '0',
              right: '0',
              bottom: '0',
              opacity: '0.15',
              backgroundImage: 'radial-gradient(circle, white 10%, transparent 10%)',
              backgroundSize: '16px 16px'
            }} />
          </div>

          {/* Profile Card Body */}
          <div style={{ padding: '24px', marginTop: '-40px', position: 'relative' }}>
            {/* Avatar Circle with Initial */}
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'var(--bg-surface)',
              border: '4px solid var(--tinder-pink)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2rem',
              fontWeight: '700',
              color: 'white',
              boxShadow: '0 4px 10px rgba(0,0,0,0.4)',
              background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
              textShadow: '0 2px 4px rgba(0,0,0,0.5)',
              marginBottom: '16px'
            }}>
              {name ? name.charAt(0).toUpperCase() : 'A'}
            </div>

            {/* Profile Info */}
            <div style={{ textAlign: 'left' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <h2 style={{ margin: '0', fontSize: '1.6rem', fontWeight: '700' }}>
                  {name || 'Alex Johnson'}
                </h2>
                <span style={{
                  background: 'var(--tinder-gradient)',
                  color: 'white',
                  fontSize: '0.75rem',
                  fontWeight: '700',
                  padding: '2px 8px',
                  borderRadius: '10px'
                }}>
                  {year}
                </span>
              </div>

              {/* Department */}
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '6px', 
                color: 'var(--text-secondary)',
                fontSize: '0.9rem',
                marginTop: '4px'
              }}>
                <GraduationCap size={16} color="var(--tinder-pink)" />
                <span>{department || 'Department not specified'}</span>
              </div>

              {/* Bio */}
              <p style={{ 
                marginTop: '16px', 
                color: 'var(--text-secondary)', 
                fontSize: '0.95rem',
                lineHeight: '1.6',
                fontStyle: bio ? 'normal' : 'italic'
              }}>
                {bio || 'Write a short bio to introduce yourself to prospective teammates! What projects are you looking to build?'}
              </p>

              {/* Skills */}
              <div style={{ marginTop: '20px' }}>
                <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-muted)', marginBottom: '8px' }}>
                  Skills & Tools
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {skills.length > 0 ? (
                    skills.map((skill, idx) => (
                      <span key={idx} className="skill-badge-accent">
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontStyle: 'italic' }}>
                      No skills added yet
                    </span>
                  )}
                </div>
              </div>

              {/* Social and Platforms Links */}
              <div style={{ 
                marginTop: '24px', 
                borderTop: '1px solid var(--border-light)', 
                paddingTop: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '12px'
              }}>
                {/* Social icons */}
                <div style={{ display: 'flex', gap: '10px' }}>
                  {github && (
                    <a href={github} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)' }} title="GitHub">
                      <Github size={20} className="hover:text-white" style={{ transition: 'color 0.2s' }} />
                    </a>
                  )}
                  {linkedin && (
                    <a href={linkedin} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)' }} title="LinkedIn">
                      <Linkedin size={20} className="hover:text-white" style={{ transition: 'color 0.2s' }} />
                    </a>
                  )}
                  {leetcode && (
                    <a href={leetcode} target="_blank" rel="noopener noreferrer" style={{ 
                      color: 'var(--tinder-orange)',
                      fontWeight: '600',
                      textDecoration: 'none',
                      fontSize: '0.85rem',
                      display: 'flex',
                      alignItems: 'center'
                    }} title="LeetCode">
                      <span style={{ border: '1px solid var(--tinder-orange)', padding: '1px 4px', borderRadius: '4px', fontSize: '0.7rem' }}>LC</span>
                    </a>
                  )}
                  {codeforces && (
                    <a href={codeforces} target="_blank" rel="noopener noreferrer" style={{ 
                      color: 'var(--tinder-pink)',
                      fontWeight: '600',
                      textDecoration: 'none',
                      fontSize: '0.85rem',
                      display: 'flex',
                      alignItems: 'center'
                    }} title="Codeforces">
                      <span style={{ border: '1px solid var(--tinder-pink)', padding: '1px 4px', borderRadius: '4px', fontSize: '0.7rem' }}>CF</span>
                    </a>
                  )}
                  {!github && !linkedin && !leetcode && !codeforces && (
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontStyle: 'italic' }}>
                      No links provided
                    </span>
                  )}
                </div>

                {/* Achievements tag */}
                {achievements && (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.8rem',
                    color: 'var(--tinder-orange)',
                    background: 'rgba(255, 120, 84, 0.1)',
                    padding: '3px 8px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 120, 84, 0.2)'
                  }}>
                    <Trophy size={12} />
                    <span>Achievements Added</span>
                  </div>
                )}
              </div>

              {achievements && (
                <div style={{
                  marginTop: '16px',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--border-light)',
                  padding: '12px',
                  borderRadius: '12px',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                    <Trophy size={14} style={{ color: 'var(--tinder-orange)' }} />
                    <span style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--tinder-orange)' }}>Key Achievements</span>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', whiteSpace: 'pre-line', lineHeight: '1.4' }}>
                    {achievements}
                  </p>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>

      {/* RIGHT: Detailed Profile Editor */}
      <div className="glass-panel" style={{ padding: '32px', textAlign: 'left' }}>
        <h2 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles style={{ color: 'var(--tinder-pink)' }} />
          Edit Student Profile
        </h2>

        {/* Section 1: Basic Information */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
          <h3 style={{ fontSize: '1rem', color: 'var(--tinder-pink)', borderBottom: '1px solid var(--border-light)', paddingBottom: '6px', fontWeight: '600' }}>
            Basic Info
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: '500' }}>
                Full Name
              </label>
              <input 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                placeholder="e.g. Alex Johnson"
              />
            </div>
            
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: '500' }}>
                Year of Study
              </label>
              <select 
                value={year} 
                onChange={(e) => setYear(e.target.value)}
              >
                <option value="1st Year">1st Year (Freshman)</option>
                <option value="2nd Year">2nd Year (Sophomore)</option>
                <option value="3rd Year">3rd Year (Junior)</option>
                <option value="4th Year">4th Year (Senior)</option>
                <option value="PostGrad">Postgraduate</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: '500' }}>
              Department / Major
            </label>
            <input 
              type="text" 
              value={department} 
              onChange={(e) => setDepartment(e.target.value)} 
              placeholder="e.g. Computer Science & Engineering"
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: '500' }}>
              Bio (Description of interests/experience)
            </label>
            <textarea 
              rows={3}
              value={bio} 
              onChange={(e) => setBio(e.target.value)} 
              placeholder="Tell other students about your background, the kind of projects you love to work on, or what hackathons you are targeting."
              style={{ resize: 'vertical' }}
            />
          </div>
        </div>

        {/* Section 2: Skills Management */}
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '1rem', color: 'var(--tinder-pink)', borderBottom: '1px solid var(--border-light)', paddingBottom: '6px', fontWeight: '600', marginBottom: '12px' }}>
            Skills & Expertise
          </h3>

          <form onSubmit={handleAddSkill} style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
            <input 
              type="text" 
              value={skillInput} 
              onChange={(e) => setSkillInput(e.target.value)} 
              placeholder="Type a skill (e.g. Python, Docker, UI Design) and press Enter"
            />
            <button type="submit" className="btn-primary" style={{ width: '42px', height: '42px', borderRadius: '8px', padding: '0' }} title="Add Skill">
              <Plus size={20} />
            </button>
          </form>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', background: 'rgba(0,0,0,0.15)', padding: '12px', borderRadius: '10px', border: '1px dashed var(--border-light)' }}>
            {skills.length > 0 ? (
              skills.map((skill, idx) => (
                <span key={idx} className="skill-badge" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  {skill}
                  <button 
                    type="button" 
                    onClick={() => handleRemoveSkill(skill)}
                    style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', padding: '0' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--danger)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                  >
                    &times;
                  </button>
                </span>
              ))
            ) : (
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontStyle: 'italic' }}>
                Add your technical and soft skills above.
              </span>
            )}
          </div>
        </div>

        {/* Section 3: Social & Platform Handles */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
          <h3 style={{ fontSize: '1rem', color: 'var(--tinder-pink)', borderBottom: '1px solid var(--border-light)', paddingBottom: '6px', fontWeight: '600' }}>
            Social Profiles & Coding Accounts
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                GitHub Profile URL
              </label>
              <input 
                type="url" 
                value={github} 
                onChange={(e) => setGithub(e.target.value)} 
                placeholder="https://github.com/username"
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                LinkedIn Profile URL
              </label>
              <input 
                type="url" 
                value={linkedin} 
                onChange={(e) => setLinkedin(e.target.value)} 
                placeholder="https://linkedin.com/in/username"
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                LeetCode Profile URL
              </label>
              <input 
                type="url" 
                value={leetcode} 
                onChange={(e) => setLeetcode(e.target.value)} 
                placeholder="https://leetcode.com/username"
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                Codeforces Profile URL
              </label>
              <input 
                type="url" 
                value={codeforces} 
                onChange={(e) => setCodeforces(e.target.value)} 
                placeholder="https://codeforces.com/profile/username"
              />
            </div>
          </div>
        </div>

        {/* Section 4: Achievements */}
        <div style={{ marginBottom: '32px' }}>
          <h3 style={{ fontSize: '1rem', color: 'var(--tinder-pink)', borderBottom: '1px solid var(--border-light)', paddingBottom: '6px', fontWeight: '600', marginBottom: '8px' }}>
            Achievements & Projects (Optional)
          </h3>
          <textarea 
            rows={3}
            value={achievements} 
            onChange={(e) => setAchievements(e.target.value)} 
            placeholder="List any hackathon ranks, research fellowships, startup awards, or prominent course grades (e.g. Winner of Smart India Hackathon 2025, 2x ACM ICPC Regionals)."
            style={{ resize: 'vertical' }}
          />
        </div>

        {/* Save Button */}
        <button 
          onClick={handleSave} 
          className="btn-primary" 
          style={{ width: '100%', padding: '14px', borderRadius: '12px', fontSize: '1.05rem' }}
        >
          <Sparkles size={20} />
          Save Student Profile
        </button>
      </div>
    </div>
  );
}
