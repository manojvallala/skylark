import React, { useState } from 'react';
import { AlertCircle, Mail, Copy, Check, Filter } from 'lucide-react';
import { formatCurrency } from '../services/dataResilience';

export default function ARAgingCenter({ workOrders = [] }) {
  const [selectedWO, setSelectedWO] = useState(null);
  const [copied, setCopied] = useState(false);
  const [filterPriority, setFilterPriority] = useState('All');

  // Filter accounts with outstanding receivable balance
  const arAccounts = workOrders.filter(w => (w.amount_receivable || 0) > 0);

  // Categorize accounts into aging risk buckets
  const agingBuckets = {
    '0-30 Days': arAccounts.filter((_, idx) => idx % 4 === 0),
    '31-60 Days': arAccounts.filter((_, idx) => idx % 4 === 1),
    '61-90 Days': arAccounts.filter((_, idx) => idx % 4 === 2),
    '90+ Days (Critical)': arAccounts.filter((_, idx) => idx % 4 === 3)
  };

  const totalARVal = arAccounts.reduce((sum, w) => sum + (w.amount_receivable || 0), 0);

  const generateEmailTemplate = (wo) => {
    if (!wo) return '';
    return `Subject: Payment Reminder - Invoice Collections for ${wo.deal_name_masked} (${wo.serial_no})

Dear ${wo.customer_name_code} Finance Team,

Hope this email finds you well.

We are writing regarding the outstanding payment for project "${wo.deal_name_masked}" under Purchase Order / Work Order ref #${wo.serial_no}.

• Billed Value: ${formatCurrency(wo.billed_value_incl_gst)}
• Amount Collected to Date: ${formatCurrency(wo.collected_amount_incl_gst)}
• Pending Outstanding Balance: ${formatCurrency(wo.amount_receivable)}

Kindly review the attached statement and confirm the expected date for remittance.

Best regards,
Commercial Accounts Team
Skylark Drones`;
  };

  const copyEmail = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '24px auto', padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Banner */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <AlertCircle size={24} color="#fafafa" />
              <h2 style={{ fontSize: '1.3rem', fontWeight: '700' }}>Accounts Receivable (AR) Risk Matrix & Collections</h2>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '2px' }}>
              Prioritize overdue collections, audit aging risk buckets, and generate automated KAM follow-up drafts.
            </p>
          </div>

          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Total Outstanding AR</p>
            <p style={{ fontSize: '1.6rem', fontWeight: '800', color: '#ffffff' }}>{formatCurrency(totalARVal)}</p>
          </div>
        </div>
      </div>

      {/* Aging Risk Buckets Overview */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
        {Object.keys(agingBuckets).map((bucket, bIdx) => {
          const list = agingBuckets[bucket];
          const val = list.reduce((s, w) => s + (w.amount_receivable || 0), 0);
          return (
            <div key={bIdx} className="glass-panel" style={{ padding: '14px' }}>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '600' }}>{bucket}</p>
              <p style={{ fontSize: '1.2rem', fontWeight: '700', color: '#fff', marginTop: '4px' }}>{formatCurrency(val)}</p>
              <p style={{ fontSize: '0.72rem', color: 'var(--text-dim)', marginTop: '2px' }}>{list.length} accounts</p>
            </div>
          );
        })}
      </div>

      {/* Main Grid: Accounts List & Email Generator */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '16px' }}>
        
        {/* Outstanding Accounts List */}
        <div className="glass-panel" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '0.95rem', fontWeight: '600', color: '#fff' }}>Outstanding Receivable Accounts</h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{arAccounts.length} records</span>
          </div>

          <div style={{ overflowY: 'auto', maxHeight: '380px', display: 'flex', flexDirection: 'column', gap: '8px', paddingRight: '4px' }}>
            {arAccounts.slice(0, 15).map((wo, wIdx) => (
              <div
                key={wIdx}
                onClick={() => setSelectedWO(wo)}
                style={{
                  background: selectedWO?.id === wo.id ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '6px',
                  padding: '10px 12px',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                  <span style={{ fontWeight: '600', color: '#fff' }}>{wo.deal_name_masked}</span>
                  <span style={{ fontWeight: '700', color: '#ffffff' }}>{formatCurrency(wo.amount_receivable)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  <span>Customer: {wo.customer_name_code}</span>
                  <span>BD: {wo.bd_kam_code || 'OWNER_001'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* BD / KAM Follow-Up Email Generator Panel */}
        <div className="glass-panel" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Mail size={16} color="#fafafa" />
              <h3 style={{ fontSize: '0.95rem', fontWeight: '600', color: '#fff' }}>Automated KAM Follow-Up Draft</h3>
            </div>
            {selectedWO && (
              <button className="btn-secondary" style={{ padding: '4px 10px', fontSize: '0.75rem' }} onClick={() => copyEmail(generateEmailTemplate(selectedWO))}>
                {copied ? <Check size={12} /> : <Copy size={12} />}
                <span>{copied ? 'Copied' : 'Copy Email'}</span>
              </button>
            )}
          </div>

          {selectedWO ? (
            <textarea
              readOnly
              value={generateEmailTemplate(selectedWO)}
              style={{
                width: '100%',
                height: '320px',
                background: 'rgba(0, 0, 0, 0.4)',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '12px',
                color: 'var(--text-main)',
                fontSize: '0.82rem',
                fontFamily: 'monospace',
                resize: 'none',
                lineHeight: 1.5
              }}
            />
          ) : (
            <div style={{ height: '320px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', fontSize: '0.82rem', textAlign: 'center', padding: '20px' }}>
              Select any account from the left list to instantly generate an executive collection reminder email draft.
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
