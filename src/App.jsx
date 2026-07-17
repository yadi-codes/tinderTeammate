import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProfileView from './components/ProfileView';
import StudentSwipe from './components/StudentSwipe';
import ProjectCreator from './components/ProjectCreator';
import LeaderDashboard from './components/LeaderDashboard';
import ChatWindow from './components/ChatWindow';

import { INITIAL_PROFILE, DEFAULT_PROJECTS, DEFAULT_APPLICANTS, INITIAL_CHAT_MESSAGES } from './mockData';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('swipe');

  // 1. Profile State
  const [profile, setProfile] = useState(() => {
    const stored = localStorage.getItem('tinder_profile');
    return stored ? JSON.parse(stored) : INITIAL_PROFILE;
  });

  // 2. Projects State
  const [projects, setProjects] = useState(() => {
    const stored = localStorage.getItem('tinder_projects');
    if (stored) return JSON.parse(stored);
    
    // Default project owned by the user to warm-start the dashboard
    const userDefaultProject = {
      id: "user-fintech-proj",
      title: "Next-Gen Fintech App",
      leaderName: "You", // Indicates this project is posted by the user
      type: "Startup / Side Project",
      description: "Building a next-generation decentralized mobile bank with biometric security, real-time fiat-to-crypto swaps, and a gorgeous glassmorphic dashboard. Looking for CSS layout gurus and backend scaling specialists to form our core team.",
      skills: ["React", "Figma", "Node.js", "Redis", "Docker"],
      teamSize: 4,
      deadline: "2026-08-30"
    };
    return [userDefaultProject, ...DEFAULT_PROJECTS];
  });

  // 3. Swipes State (Student swiped history)
  const [swipes, setSwipes] = useState(() => {
    const stored = localStorage.getItem('tinder_swipes');
    return stored ? JSON.parse(stored) : {};
  });

  // 4. Applications State (Applicants applying to projects)
  const [applications, setApplications] = useState(() => {
    const stored = localStorage.getItem('tinder_applications');
    if (stored) return JSON.parse(stored);
    
    // Map default mock applicants to the user's default project
    return DEFAULT_APPLICANTS.map(app => ({
      ...app,
      projectId: "user-fintech-proj"
    }));
  });

  // 5. Chats State (Messages grouped by applicationId)
  const [chatMessages, setChatMessages] = useState(() => {
    const stored = localStorage.getItem('tinder_chats');
    return stored ? JSON.parse(stored) : INITIAL_CHAT_MESSAGES;
  });

  // Persist State to LocalStorage
  useEffect(() => {
    localStorage.setItem('tinder_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('tinder_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('tinder_swipes', JSON.stringify(swipes));
  }, [swipes]);

  useEffect(() => {
    localStorage.setItem('tinder_applications', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('tinder_chats', JSON.stringify(chatMessages));
  }, [chatMessages]);

  // Sync profile name to project leaderName if "You" is used
  useEffect(() => {
    setProjects(prev => prev.map(p => {
      if (p.id === 'user-fintech-proj') {
        return { ...p, leaderName: profile.name };
      }
      return p;
    }));
  }, [profile.name]);

  // Handlers
  const handleSaveProfile = (updatedProfile) => {
    setProfile(updatedProfile);
  };

  const handleCreateProject = (newProject) => {
    setProjects(prev => [newProject, ...prev]);
    setActiveTab('dashboard');
  };

  const handleSwipeLeft = (projectId) => {
    setSwipes(prev => ({ ...prev, [projectId]: false }));
  };

  const handleSwipeRight = (projectId, pitchMessage) => {
    setSwipes(prev => ({ ...prev, [projectId]: true }));

    // Create a student application representing the user applying to another student's project
    const newApp = {
      id: `app-user-${Date.now()}`,
      projectId: projectId,
      projectName: projects.find(p => p.id === projectId)?.title || 'Project',
      applicantProfile: { ...profile },
      message: pitchMessage,
      status: 'pending'
    };

    setApplications(prev => [...prev, newApp]);

    // To simulate realistic UX: Lead accepts user's swipe application after 4 seconds!
    const targetProject = projects.find(p => p.id === projectId);
    const leaderName = targetProject ? targetProject.leaderName : 'Sarah Jenkins';

    setTimeout(() => {
      // 1. Mark application as accepted
      setApplications(prev => prev.map(a => a.id === newApp.id ? { ...a, status: 'accepted' } : a));

      // 2. Open chat stream
      setChatMessages(prev => ({
        ...prev,
        [newApp.id]: [
          { sender: 'system', text: `Match made! Chat unlocked with ${leaderName}.`, timestamp: new Date().toISOString() },
          { sender: leaderName, text: `Hey ${profile.name}! I just saw your swipe and message. Your profile is super impressive, especially your skills in ${profile.skills.slice(0,2).join(' & ') || 'development'}. Let's work together!`, timestamp: new Date().toISOString() }
        ]
      }));

      // 3. Optional visual cue
      alert(`🔥 It's a MATCH! ${leaderName} accepted your application for "${newApp.projectName}". Go to Chats to talk!`);
    }, 4000);
  };

  const handleResetSwipes = () => {
    setSwipes({});
  };

  const handleAcceptApplication = (appId) => {
    setApplications(prev => prev.map(a => a.id === appId ? { ...a, status: 'accepted' } : a));
    
    // Initialize Chat
    setChatMessages(prev => {
      if (prev[appId]) return prev;
      const app = applications.find(a => a.id === appId);
      const name = app ? app.applicantProfile.name : 'Candidate';
      return {
        ...prev,
        [appId]: [
          { sender: 'system', text: 'Match made! Chat unlocked.', timestamp: new Date().toISOString() },
          { sender: name, text: `Hey! Thanks for accepting my application. Really excited to build this project with you!`, timestamp: new Date().toISOString() }
        ]
      };
    });
    
    // Transition user directly to the chat window to make it highly satisfying!
    setActiveTab('chat');
  };

  const handleRejectApplication = (appId) => {
    setApplications(prev => prev.map(a => a.id === appId ? { ...a, status: 'rejected' } : a));
  };

  const handleSendMessage = (appId, sender, text) => {
    const newMessage = {
      sender,
      text,
      timestamp: new Date().toISOString()
    };
    
    setChatMessages(prev => ({
      ...prev,
      [appId]: [...(prev[appId] || []), newMessage]
    }));
  };

  // Nav counts
  // Total pending applicants for projects owned by the user
  // (We filter by projects where leaderName matches user's name or is 'You')
  const userProjectIds = projects
    .filter(p => p.leaderName === profile.name || p.id === 'user-fintech-proj')
    .map(p => p.id);

  const pendingCount = applications.filter(app => 
    userProjectIds.includes(app.projectId) && app.status === 'pending'
  ).length;

  const matchCount = applications.filter(app => app.status === 'accepted').length;

  return (
    <div className="app-container">
      {/* Premium Sticky Navigation */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        pendingCount={pendingCount} 
        matchCount={matchCount}
      />

      {/* Main Tab Render Workspace */}
      <main className="main-content">
        {activeTab === 'profile' && (
          <ProfileView 
            profile={profile} 
            onSave={handleSaveProfile} 
          />
        )}
        
        {activeTab === 'swipe' && (
          <StudentSwipe 
            projects={projects.filter(p => p.id !== 'user-fintech-proj' && p.leaderName !== profile.name)} 
            swipes={swipes}
            onSwipeLeft={handleSwipeLeft}
            onSwipeRight={handleSwipeRight}
            onResetSwipes={handleResetSwipes}
            setActiveTab={setActiveTab}
          />
        )}
        
        {activeTab === 'createProject' && (
          <ProjectCreator 
            userProfileName={profile.name}
            onCreateProject={handleCreateProject}
          />
        )}
        
        {activeTab === 'dashboard' && (
          <LeaderDashboard 
            projects={projects.filter(p => p.leaderName === profile.name || p.id === 'user-fintech-proj')}
            applications={applications.filter(a => userProjectIds.includes(a.projectId))}
            onAcceptApplication={handleAcceptApplication}
            onRejectApplication={handleRejectApplication}
            setActiveTab={setActiveTab}
          />
        )}
        
        {activeTab === 'chat' && (
          <ChatWindow 
            applications={applications}
            projects={projects}
            chatMessages={chatMessages}
            onSendMessage={handleSendMessage}
          />
        )}
      </main>

      <footer className="footer">
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', alignItems: 'center', marginBottom: '8px' }}>
          <span style={{ fontWeight: '700', background: 'var(--tinder-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            tinderTeammate
          </span>
          <span>© 2026. Made with ❤️ for Hackathons & Startups.</span>
        </div>
        <div style={{ fontSize: '0.75rem', opacity: '0.6' }}>
          Interactive MVP demo powered by LocalStorage state persistence.
        </div>
      </footer>
    </div>
  );
}

export default App;
