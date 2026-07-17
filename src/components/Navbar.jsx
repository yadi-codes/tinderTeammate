import React from 'react';
import { Flame, User, Compass, PlusCircle, LayoutDashboard, MessageSquare } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, pendingCount, matchCount }) {
  return (
    <nav className="glass-panel" style={{
      position: 'sticky',
      top: '0',
      zIndex: '100',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '12px 24px',
      margin: '16px auto',
      width: 'calc(100% - 32px)',
      maxWidth: '1200px',
      border: '1px solid var(--border-light)',
      borderRadius: '24px',
    }}>
      {/* Brand Logo */}
      <div 
        onClick={() => setActiveTab('swipe')}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          cursor: 'pointer',
          userSelect: 'none'
        }}
      >
        <div style={{
          background: 'var(--tinder-gradient)',
          borderRadius: '50%',
          padding: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(253, 38, 125, 0.3)'
        }}>
          <Flame size={20} color="white" fill="white" />
        </div>
        <span style={{
          fontWeight: '800',
          fontSize: '1.4rem',
          background: 'var(--tinder-gradient)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          letterSpacing: '-0.5px'
        }}>
          tinderTeammate
        </span>
      </div>

      {/* Nav Links */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
      }}>
        {[
          { id: 'profile', label: 'My Profile', icon: User },
          { id: 'swipe', label: 'Swipe Projects', icon: Compass },
          { id: 'createProject', label: 'Post Project', icon: PlusCircle },
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: pendingCount },
          { id: 'chat', label: 'Chats', icon: MessageSquare, badge: matchCount }
        ].map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{
                background: isActive ? 'rgba(253, 38, 125, 0.09)' : 'transparent',
                color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                border: 'none',
                padding: '10px 16px',
                borderRadius: '16px',
                fontSize: '0.9rem',
                fontWeight: isActive ? '600' : '500',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                position: 'relative',
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                border: isActive ? '1px solid rgba(253, 38, 125, 0.25)' : '1px solid transparent',
              }}
              className={isActive ? 'nav-item-active' : ''}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.color = 'var(--text-primary)';
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.color = 'var(--text-secondary)';
                  e.currentTarget.style.background = 'transparent';
                }
              }}
            >
              <Icon 
                size={18} 
                style={{ 
                  color: isActive ? 'var(--tinder-pink)' : 'inherit',
                  transition: 'color 0.2s ease'
                }} 
              />
              <span style={{ display: 'inline' }}>
                {item.label}
              </span>
              {item.badge > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-4px',
                  background: 'var(--tinder-gradient)',
                  color: 'white',
                  borderRadius: '50%',
                  minWidth: '18px',
                  height: '18px',
                  fontSize: '0.7rem',
                  fontWeight: '700',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 5px rgba(0,0,0,0.3)',
                  padding: '2px',
                  border: '1px solid var(--bg-surface)'
                }}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
