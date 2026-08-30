import React, { useState } from 'react';
import { X, Key, Database, Layers, CheckCircle, RefreshCw } from 'lucide-react';
import { getStoredConfig, saveStoredConfig } from '../services/mondayApi';

export default function MondayConfigModal({ isOpen, onClose, onSave }) {
  const current = getStoredConfig();
  const [apiKey, setApiKey] = useState(current.apiKey || '');
  const [dealsBoardId, setDealsBoardId] = useState(current.dealsBoardId || '');
  const [workOrdersBoardId, setWorkOrdersBoardId] = useState(current.workOrdersBoardId || '');
  const [useLiveApi, setUseLiveApi] = useState(current.useLiveApi || false);
  const [statusMsg, setStatusMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const config = {
      apiKey: apiKey.trim(),
      dealsBoardId: dealsBoardId.trim(),
      workOrdersBoardId: workOrdersBoardId.trim(),
      useLiveApi
    };
    saveStoredConfig(config);
    setStatusMsg('Settings saved!');
    setTimeout(() => {
      onSave();
      onClose();
    }, 500);
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.8)',
      backdropFilter: 'blur(6px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100,
      padding: '16px'
    }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '480px', padding: '24px', background: '#09090b', border: '1px solid var(--border-color)' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Database size={18} color="#fafafa" />
            <h3 style={{ fontSize: '1.1rem', fontWeight: '600' }}>Monday.com API Configuration</h3>
          </div>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          
          {/* Mode Switch Toggle */}
          <div style={{ background: 'rgba(255,255,255,0.02)', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <p style={{ fontSize: '0.82rem', fontWeight: '600', color: '#fff' }}>Integration Mode</p>
              <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                {useLiveApi ? 'Live Monday GraphQL API' : 'Demo Dataset Mode (346 deals + 176 work orders)'}
              </p>
            </div>
            <label style={{ display: 'inline-flex', alignItems: 'center', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={useLiveApi}
                onChange={(e) => setUseLiveApi(e.target.checked)}
                style={{ width: '16px', height: '16px', accentColor: '#ffffff' }}
              />
            </label>
          </div>

          {/* API Key */}
          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
              Monday.com API Token
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: '6px', padding: '8px 12px' }}>
              <Key size={14} color="var(--text-dim)" />
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="eyJhbGciOiJIUzI1..."
                style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: '#fff', fontSize: '0.82rem' }}
              />
            </div>
          </div>

          {/* Deals Board ID */}
          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
              Deals Board ID
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: '6px', padding: '8px 12px' }}>
              <Layers size={14} color="var(--text-dim)" />
              <input
                type="text"
                value={dealsBoardId}
                onChange={(e) => setDealsBoardId(e.target.value)}
                placeholder="e.g. 1234567890"
                style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: '#fff', fontSize: '0.82rem' }}
              />
            </div>
          </div>

          {/* Work Orders Board ID */}
          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
              Work Orders Board ID
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: '6px', padding: '8px 12px' }}>
              <Layers size={14} color="var(--text-dim)" />
              <input
                type="text"
                value={workOrdersBoardId}
                onChange={(e) => setWorkOrdersBoardId(e.target.value)}
                placeholder="e.g. 0987654321"
                style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: '#fff', fontSize: '0.82rem' }}
              />
            </div>
          </div>

          {statusMsg && (
            <div style={{ color: '#fafafa', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CheckCircle size={14} />
              <span>{statusMsg}</span>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '6px' }}>
            <button type="button" className="btn-secondary" onClick={onClose} style={{ fontSize: '0.8rem', padding: '7px 12px' }}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" style={{ fontSize: '0.8rem', padding: '7px 14px' }}>
              <RefreshCw size={14} />
              <span>Save Settings</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
