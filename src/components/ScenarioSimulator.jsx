import React, { useState } from 'react';
import { Sliders, TrendingUp, DollarSign, Award, RefreshCw } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { formatCurrency } from '../services/dataResilience';

export default function ScenarioSimulator({ deals = [], workOrders = [] }) {
  const [winRateBoost, setWinRateBoost] = useState(15); // +15% win rate boost
  const [collectionRate, setCollectionRate] = useState(75); // 75% collection efficiency
  const [sectorGrowth, setSectorGrowth] = useState(10); // +10% energy sector growth

  // Baseline calculations
  const openDealsVal = deals.filter(d => d.deal_status === 'Open').reduce((sum, d) => sum + (d.masked_deal_value || 0), 0);
  const baselineWonVal = deals.filter(d => d.deal_status === 'Won').reduce((sum, d) => sum + (d.masked_deal_value || 0), 0);
  const totalBilled = workOrders.reduce((sum, w) => sum + (w.billed_value_incl_gst || 0), 0);
  const baselineCollected = workOrders.reduce((sum, w) => sum + (w.collected_amount_incl_gst || 0), 0);
  const totalAR = workOrders.reduce((sum, w) => sum + (w.amount_receivable || 0), 0);

  // Simulated calculations
  const simulatedIncrementalWon = openDealsVal * (winRateBoost / 100) * (1 + sectorGrowth / 100);
  const projectedTotalWon = baselineWonVal + simulatedIncrementalWon;
  const projectedCashCollected = baselineCollected + (totalAR * (collectionRate / 100));
  const remainingAR = totalAR * (1 - collectionRate / 100);

  const forecastData = [
    { name: 'Current Won Revenue', baseline: Math.round(baselineWonVal / 100000), simulated: Math.round(baselineWonVal / 100000) },
    { name: 'Projected Won Revenue', baseline: Math.round(baselineWonVal / 100000), simulated: Math.round(projectedTotalWon / 100000) },
    { name: 'Cash Collected', baseline: Math.round(baselineCollected / 100000), simulated: Math.round(projectedCashCollected / 100000) },
    { name: 'Remaining AR Risk', baseline: Math.round(totalAR / 100000), simulated: Math.round(remainingAR / 100000) }
  ];

  return (
    <div style={{ maxWidth: '1100px', margin: '24px auto', padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Banner */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sliders size={24} color="#fafafa" />
              <h2 style={{ fontSize: '1.3rem', fontWeight: '700' }}>Founder "What-If" Scenario Simulator</h2>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '2px' }}>
              Model live sales conversion boosts, sector expansion rates, and collection target projections in real-time.
            </p>
          </div>
          <button className="btn-secondary" onClick={() => { setWinRateBoost(15); setCollectionRate(75); setSectorGrowth(10); }}>
            <RefreshCw size={14} />
            <span>Reset Baseline</span>
          </button>
        </div>
      </div>

      {/* Control Sliders Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
        
        {/* Slider 1: Win Rate Boost */}
        <div className="glass-panel" style={{ padding: '18px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#fff' }}>Open Deal Win Rate Conversion</label>
            <span style={{ fontSize: '0.85rem', fontWeight: '700', color: '#fafafa' }}>+{winRateBoost}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="50"
            value={winRateBoost}
            onChange={(e) => setWinRateBoost(Number(e.target.value))}
            style={{ width: '100%', accentColor: '#ffffff', cursor: 'pointer' }}
          />
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            Converts active open pipeline (<strong>{formatCurrency(openDealsVal)}</strong>) into closed won contracts.
          </p>
        </div>

        {/* Slider 2: Cash Collection Target */}
        <div className="glass-panel" style={{ padding: '18px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#fff' }}>AR Cash Collection Target</label>
            <span style={{ fontSize: '0.85rem', fontWeight: '700', color: '#fafafa' }}>{collectionRate}%</span>
          </div>
          <input
            type="range"
            min="10"
            max="100"
            value={collectionRate}
            onChange={(e) => setCollectionRate(Number(e.target.value))}
            style={{ width: '100%', accentColor: '#ffffff', cursor: 'pointer' }}
          />
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            Simulates recovering outstanding receivables (<strong>{formatCurrency(totalAR)}</strong>).
          </p>
        </div>

        {/* Slider 3: Sector Growth */}
        <div className="glass-panel" style={{ padding: '18px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#fff' }}>Sector Acceleration Factor</label>
            <span style={{ fontSize: '0.85rem', fontWeight: '700', color: '#fafafa' }}>+{sectorGrowth}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="40"
            value={sectorGrowth}
            onChange={(e) => setSectorGrowth(Number(e.target.value))}
            style={{ width: '100%', accentColor: '#ffffff', cursor: 'pointer' }}
          />
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            Applies growth acceleration on Renewables & Mining sector contract sizes.
          </p>
        </div>

      </div>

      {/* Simulated Outcomes KPI Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
        
        <div className="glass-panel" style={{ padding: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', marginBottom: '4px' }}>
            <TrendingUp size={14} color="#fafafa" />
            <span style={{ fontSize: '0.75rem' }}>Incremental Won Revenue</span>
          </div>
          <p style={{ fontSize: '1.2rem', fontWeight: '700', color: '#fff' }}>+{formatCurrency(simulatedIncrementalWon)}</p>
        </div>

        <div className="glass-panel" style={{ padding: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', marginBottom: '4px' }}>
            <Award size={14} color="#fafafa" />
            <span style={{ fontSize: '0.75rem' }}>Projected Total Won</span>
          </div>
          <p style={{ fontSize: '1.2rem', fontWeight: '700', color: '#fff' }}>{formatCurrency(projectedTotalWon)}</p>
        </div>

        <div className="glass-panel" style={{ padding: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', marginBottom: '4px' }}>
            <DollarSign size={14} color="#fafafa" />
            <span style={{ fontSize: '0.75rem' }}>Projected Cash Collected</span>
          </div>
          <p style={{ fontSize: '1.2rem', fontWeight: '700', color: '#fff' }}>{formatCurrency(projectedCashCollected)}</p>
        </div>

      </div>

      {/* Forecast Visual Chart */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <h3 style={{ fontSize: '0.95rem', fontWeight: '600', color: '#fff', marginBottom: '14px' }}>
          Baseline vs. Simulated Outcome Comparison (₹ Lakhs)
        </h3>
        <div style={{ width: '100%', height: 220 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={forecastData}>
              <XAxis dataKey="name" stroke="#71717a" fontSize={11} tickLine={false} />
              <YAxis stroke="#71717a" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '6px', color: '#fff', fontSize: '12px' }} />
              <Bar dataKey="baseline" fill="#3f3f46" radius={[3, 3, 0, 0]} name="Current Baseline" />
              <Bar dataKey="simulated" fill="#fafafa" radius={[3, 3, 0, 0]} name="Simulated Target" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
