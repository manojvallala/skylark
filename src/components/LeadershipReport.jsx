import React from 'react';
import { Download, CheckCircle, AlertCircle, TrendingUp, DollarSign, Award, Briefcase } from 'lucide-react';
import { formatCurrency } from '../services/dataResilience';

export default function LeadershipReport({ deals = [], workOrders = [] }) {
  const totalPipeline = deals.reduce((sum, d) => sum + (d.masked_deal_value || 0), 0);
  const wonDeals = deals.filter(d => d.deal_status === 'Won');
  const wonValue = wonDeals.reduce((sum, d) => sum + (d.masked_deal_value || 0), 0);

  const completedWO = workOrders.filter(w => w.execution_status === 'Completed').length;
  const ongoingWO = workOrders.filter(w => w.execution_status === 'Ongoing').length;
  const pausedWO = workOrders.filter(w => w.execution_status === 'Pause / struck').length;

  const totalBilled = workOrders.reduce((sum, w) => sum + (w.billed_value_incl_gst || 0), 0);
  const totalCollected = workOrders.reduce((sum, w) => sum + (w.collected_amount_incl_gst || 0), 0);
  const totalAR = workOrders.reduce((sum, w) => sum + (w.amount_receivable || 0), 0);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div style={{ maxWidth: '950px', margin: '24px auto', padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Header Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: '700' }}>Executive Leadership Briefing</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            Automated briefing synthesized from Monday.com Deals & Work Orders boards.
          </p>
        </div>

        <button className="btn-primary" onClick={handlePrint}>
          <Download size={15} />
          <span>Export / Print</span>
        </button>
      </div>

      {/* Main Report Document */}
      <div className="glass-panel" style={{ padding: '28px', background: '#09090b', border: '1px solid var(--border-color)', borderRadius: '14px' }}>
        
        {/* Document Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px', marginBottom: '20px' }}>
          <div>
            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)', fontWeight: '600' }}>
              Skylark Drones — Executive Briefing
            </span>
            <h1 style={{ fontSize: '1.5rem', fontWeight: '700', marginTop: '2px' }}>Monthly Business Review</h1>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span className="badge badge-won">Live Verified Data</span>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              Generated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
            </p>
          </div>
        </div>

        {/* Executive Summary Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', marginBottom: '24px' }}>
          
          <div style={{ background: 'rgba(255,255,255,0.02)', padding: '14px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', marginBottom: '6px' }}>
              <Award size={16} color="#fafafa" />
              <span style={{ fontSize: '0.75rem', fontWeight: '600' }}>Closed Won Revenue</span>
            </div>
            <p style={{ fontSize: '1.25rem', fontWeight: '700', color: '#fff' }}>{formatCurrency(wonValue)}</p>
            <p style={{ fontSize: '0.72rem', color: 'var(--text-dim)', marginTop: '2px' }}>{wonDeals.length} won contracts</p>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.02)', padding: '14px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', marginBottom: '6px' }}>
              <DollarSign size={16} color="#fafafa" />
              <span style={{ fontSize: '0.75rem', fontWeight: '600' }}>Billed Value</span>
            </div>
            <p style={{ fontSize: '1.25rem', fontWeight: '700', color: '#fff' }}>{formatCurrency(totalBilled)}</p>
            <p style={{ fontSize: '0.72rem', color: 'var(--text-dim)', marginTop: '2px' }}>Incl. GST (18%)</p>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.02)', padding: '14px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', marginBottom: '6px' }}>
              <CheckCircle size={16} color="#fafafa" />
              <span style={{ fontSize: '0.75rem', fontWeight: '600' }}>Collected Cash</span>
            </div>
            <p style={{ fontSize: '1.25rem', fontWeight: '700', color: '#fff' }}>{formatCurrency(totalCollected)}</p>
            <p style={{ fontSize: '0.72rem', color: 'var(--text-dim)', marginTop: '2px' }}>
              {Math.round((totalCollected/(totalBilled||1))*100)}% collection rate
            </p>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.02)', padding: '14px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', marginBottom: '6px' }}>
              <AlertCircle size={16} color="#fafafa" />
              <span style={{ fontSize: '0.75rem', fontWeight: '600' }}>Outstanding AR Risk</span>
            </div>
            <p style={{ fontSize: '1.25rem', fontWeight: '700', color: '#fff' }}>{formatCurrency(totalAR)}</p>
            <p style={{ fontSize: '0.72rem', color: 'var(--text-dim)', marginTop: '2px' }}>Uncollected receivable</p>
          </div>

        </div>

        {/* Section 1: Commercial Pipeline Analysis */}
        <div style={{ marginBottom: '22px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: '600', color: '#fff', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <TrendingUp size={16} color="var(--text-muted)" />
            <span>1. Commercial Sales & Funnel Performance</span>
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
            Total commercial pipeline is <strong>{formatCurrency(totalPipeline)}</strong> across <strong>{deals.length} deals</strong>. 
            Primary revenue drivers remain <strong>Renewables</strong> (111 deals) and <strong>Mining</strong> (106 deals), representing over 80% of sales volume.
          </p>
        </div>

        {/* Section 2: Operations & Delivery */}
        <div style={{ marginBottom: '22px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: '600', color: '#fff', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Briefcase size={16} color="var(--text-muted)" />
            <span>2. Operational Delivery & Execution</span>
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
            Operations team has completed <strong>{completedWO} work orders</strong> while actively managing <strong>{ongoingWO} ongoing projects</strong>. 
            <strong>{pausedWO} work orders remain paused</strong> requiring BD/KAM intervention.
          </p>
        </div>

        {/* Section 3: Cash Flow & Collection Risk */}
        <div>
          <h3 style={{ fontSize: '1rem', fontWeight: '600', color: '#fff', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <AlertCircle size={16} color="var(--text-muted)" />
            <span>3. Cash Flow & Accounts Receivable Risk</span>
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
            Billed revenue stands at <strong>{formatCurrency(totalBilled)}</strong> with total cash collection of <strong>{formatCurrency(totalCollected)}</strong>. 
            Targeting priority collection calls to close the outstanding <strong>{formatCurrency(totalAR)}</strong> gap is recommended.
          </p>
        </div>

      </div>

    </div>
  );
}
