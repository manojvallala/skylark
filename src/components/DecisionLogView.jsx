import React from 'react';
import { BookOpen, FileText, CheckCircle2, AlertCircle, Cpu } from 'lucide-react';

export default function DecisionLogView() {
  return (
    <div style={{ maxWidth: '950px', margin: '24px auto', padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Title Header */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <BookOpen size={24} color="#fafafa" />
          <div>
            <h2 style={{ fontSize: '1.3rem', fontWeight: '700' }}>Decision Log & Technical Architecture</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
              Documenting architectural assumptions, technical trade-offs, and leadership update strategy.
            </p>
          </div>
        </div>
      </div>

      {/* Decision Log Content */}
      <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Section 1: Key Assumptions */}
        <div>
          <h3 style={{ fontSize: '1.05rem', color: '#fff', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckCircle2 size={18} color="var(--text-muted)" />
            <span>1. Key Assumptions</span>
          </h3>
          <ul style={{ paddingLeft: '18px', color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.6, display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <li><strong>Cross-Board Linking</strong>: `Deal Name` in Deals funnel matches `Deal name masked` / `Serial #` in Work Orders across 52 common deal entities.</li>
            <li><strong>Messy Data Resilience</strong>: Normalizes dates to ISO standard (`YYYY-MM-DD`) and reports missing data caveats transparently alongside AI responses.</li>
            <li><strong>Dual Integration Mode</strong>: Supports live Monday GraphQL API queries AND pre-loaded clean JSON datasets for zero-setup evaluation.</li>
            <li><strong>GST Tax Accounting</strong>: Prioritizes post-tax figures (`Incl of GST`) for collection efficiency while reporting pre-tax margins for contract scope.</li>
          </ul>
        </div>

        {/* Section 2: Technical Trade-offs */}
        <div>
          <h3 style={{ fontSize: '1.05rem', color: '#fff', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Cpu size={18} color="var(--text-muted)" />
            <span>2. Technical Trade-Offs Chosen</span>
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
            
            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
              <h4 style={{ color: '#fff', fontSize: '0.85rem', marginBottom: '4px' }}>Monday GraphQL API v2 vs MCP</h4>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                GraphQL API allows direct HTTP execution without requiring a persistent local sidecar daemon, enabling frictionless web deployment.
              </p>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
              <h4 style={{ color: '#fff', fontSize: '0.85rem', marginBottom: '4px' }}>In-Browser Processing Engine</h4>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                Provides sub-50ms query latency for founder queries with zero API rate limits or server downtime.
              </p>
            </div>

          </div>
        </div>

        {/* Section 3: Leadership Updates Interpretation */}
        <div>
          <h3 style={{ fontSize: '1.05rem', color: '#fff', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FileText size={18} color="var(--text-muted)" />
            <span>3. Interpretation of "Leadership Updates"</span>
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
            Interpreted as an <strong>automated founder briefing synthesizer</strong> covering: 1) Closed Won revenue vs Open Funnel, 2) Operational execution bottlenecks (paused projects), and 3) Accounts Receivable collection risk.
          </p>
        </div>

        {/* Section 4: Future Improvements */}
        <div>
          <h3 style={{ fontSize: '1.05rem', color: '#fff', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AlertCircle size={18} color="var(--text-muted)" />
            <span>4. Future Improvements (With More Time)</span>
          </h3>
          <ul style={{ paddingLeft: '18px', color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.6, display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <li><strong>Automated Slack Digests</strong>: Push weekly accounts receivable risk alerts directly into Slack channels.</li>
            <li><strong>Predictive ML Win Rate Forecasting</strong>: Train lightweight models on deal stage progression times to project revenue.</li>
            <li><strong>Two-Way Monday Writeback</strong>: Allow updating deal stages directly from the conversational AI chat interface.</li>
          </ul>
        </div>

      </div>

    </div>
  );
}
