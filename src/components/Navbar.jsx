import React from 'react';
import { Bot, ShieldCheck, FileSpreadsheet, BookOpen, Settings, Sliders, AlertCircle } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, isLiveApi, onOpenConfig }) {
  const tabs = [
    { id: 'chat', label: 'AI Agent', icon: Bot },
    { id: 'simulator', label: 'What-If Simulator', icon: Sliders },
    { id: 'ar', label: 'AR Risk Matrix', icon: AlertCircle },
    { id: 'quality', label: 'Data Audit', icon: ShieldCheck },
    { id: 'leadership', label: 'Executive Briefing', icon: FileSpreadsheet },
    { id: 'decision', label: 'Decision Log', icon: BookOpen }
  ];

  return (
    <header style={{
      background: 'rgba(12, 12, 14, 0.85)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border-color)',
      padding: '12px 24px',
      position: 'sticky',
      top: 0,
      zIndex: 50
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        
        {/* Brand Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '34px',
            height: '34px',
            borderRadius: '8px',
            background: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Bot size={20} color="#09090b" />
          </div>
          <div>
            <h1 style={{ fontSize: '1.1rem', fontWeight: '700', lineHeight: 1.1, color: '#ffffff' }}>Skylark BI</h1>
            <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Monday.com Intelligence</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(255, 255, 255, 0.03)', padding: '3px', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '7px 12px',
                  borderRadius: '7px',
                  border: 'none',
                  background: isActive ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                  color: isActive ? '#ffffff' : 'var(--text-muted)',
                  fontSize: '0.8rem',
                  fontWeight: isActive ? '600' : '400',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                <Icon size={14} color={isActive ? '#ffffff' : 'var(--text-muted)'} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* API Connection Indicator & Settings */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div className="glass-pill" style={{ cursor: 'pointer', fontSize: '0.75rem' }} onClick={onOpenConfig}>
            <span style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              backgroundColor: isLiveApi ? '#fafafa' : '#71717a',
              display: 'inline-block'
            }} />
            <span>{isLiveApi ? 'Live GraphQL API' : 'Demo Dataset'}</span>
          </div>

          <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem' }} onClick={onOpenConfig}>
            <Settings size={14} />
            <span>API Config</span>
          </button>
        </div>

      </div>
    </header>
  );
}
