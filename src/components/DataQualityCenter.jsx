import React from 'react';
import { ShieldCheck, Database, FileSpreadsheet, Activity } from 'lucide-react';
import { calculateDataQualityReport } from '../services/dataResilience';

export default function DataQualityCenter({ deals = [], workOrders = [] }) {
  const report = calculateDataQualityReport(deals, workOrders);

  return (
    <div style={{ maxWidth: '1100px', margin: '24px auto', padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Top Banner */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldCheck size={24} color="#fafafa" />
              <h2 style={{ fontSize: '1.3rem', fontWeight: '700' }}>Data Resilience & Quality Center</h2>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '2px' }}>
              Audits dataset completeness, standardizes messy formats, and transparently flags missing metadata.
            </p>
          </div>

          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Overall Health Score</p>
            <p style={{ fontSize: '1.8rem', fontWeight: '800', color: '#ffffff' }}>{report.overallHealth}%</p>
          </div>
        </div>
      </div>

      {/* Dataset Health Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
        
        {/* Deals Board Health */}
        <div className="glass-panel" style={{ padding: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FileSpreadsheet size={18} color="var(--text-muted)" />
              <h3 style={{ fontSize: '1rem', fontWeight: '600' }}>Deals Funnel Board</h3>
            </div>
            <span className="badge badge-won">{report.dealsCompleteness}% Complete</span>
          </div>

          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '14px' }}>
            Total Records: <strong>{report.totalDeals}</strong> deals.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {report.dealCaveats.map((item, idx) => (
              <div key={idx} style={{ background: 'rgba(255,255,255,0.02)', padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                  <span style={{ fontWeight: '500', color: '#fff' }}>{item.field}</span>
                  <span style={{ color: 'var(--text-muted)', fontWeight: '600' }}>{item.missingCount} Missing ({item.pct}%)</span>
                </div>
                <p style={{ fontSize: '0.72rem', color: 'var(--text-dim)', margin: '2px 0 0 0' }}>{item.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Work Orders Board Health */}
        <div className="glass-panel" style={{ padding: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Database size={18} color="var(--text-muted)" />
              <h3 style={{ fontSize: '1rem', fontWeight: '600' }}>Work Orders Board</h3>
            </div>
            <span className="badge badge-open">{report.woCompleteness}% Complete</span>
          </div>

          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '14px' }}>
            Total Records: <strong>{report.totalWorkOrders}</strong> work orders.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {report.woCaveats.map((item, idx) => (
              <div key={idx} style={{ background: 'rgba(255,255,255,0.02)', padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                  <span style={{ fontWeight: '500', color: '#fff' }}>{item.field}</span>
                  <span style={{ color: 'var(--text-muted)', fontWeight: '600' }}>{item.missingCount} Missing ({item.pct}%)</span>
                </div>
                <p style={{ fontSize: '0.72rem', color: 'var(--text-dim)', margin: '2px 0 0 0' }}>{item.note}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Resilience Strategies Explained */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Activity size={18} color="#fafafa" />
          <span>Implemented Resilience Engine Rules</span>
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
          
          <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            <h4 style={{ fontSize: '0.85rem', color: '#fff', marginBottom: '4px' }}>1. Fuzzy Sector Normalization</h4>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
              Maps messy string variations (e.g. "Renewable", "Solar") into standard sector buckets.
            </p>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            <h4 style={{ fontSize: '0.85rem', color: '#fff', marginBottom: '4px' }}>2. Financial Tax Accounting</h4>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
              Distinguishes between Pre-GST (`Excl of GST`) and Post-GST (`Incl of GST`) metrics.
            </p>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            <h4 style={{ fontSize: '0.85rem', color: '#fff', marginBottom: '4px' }}>3. Cross-Board Relational Matching</h4>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
              Links Deals to Work Orders via Deal Name across 52 overlapping deal entities.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}
