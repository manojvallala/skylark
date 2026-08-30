import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ChatAgent from './components/ChatAgent';
import ScenarioSimulator from './components/ScenarioSimulator';
import ARAgingCenter from './components/ARAgingCenter';
import DataQualityCenter from './components/DataQualityCenter';
import LeadershipReport from './components/LeadershipReport';
import DecisionLogView from './components/DecisionLogView';
import MondayConfigModal from './components/MondayConfigModal';
import { fetchBoardData } from './services/mondayApi';

export default function App() {
  const [activeTab, setActiveTab] = useState('chat');
  const [deals, setDeals] = useState([]);
  const [workOrders, setWorkOrders] = useState([]);
  const [isLiveApi, setIsLiveApi] = useState(false);
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  const loadData = async () => {
    setLoading(true);
    setErrorMessage(null);
    try {
      const res = await fetchBoardData();
      setDeals(res.deals || []);
      setWorkOrders(res.workOrders || []);
      setIsLiveApi(res.isLiveApi);
      if (res.error) setErrorMessage(res.error);
    } catch (e) {
      console.error("Failed to load dataset", e);
      setErrorMessage("Failed to load datasets.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isLiveApi={isLiveApi}
        onOpenConfig={() => setIsConfigOpen(true)}
      />

      {/* Error Alert Banner if any */}
      {errorMessage && (
        <div style={{ background: 'rgba(244, 63, 94, 0.15)', borderBottom: '1px solid rgba(244, 63, 94, 0.3)', padding: '8px 24px', color: '#fb7185', fontSize: '0.82rem', textAlign: 'center' }}>
          ⚠️ {errorMessage}
        </div>
      )}

      {/* Main Content View Switcher */}
      <main style={{ flex: 1 }}>
        {loading ? (
          <div style={{ height: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
            <p>Initializing Monday.com data connections & resilience engine...</p>
          </div>
        ) : (
          <>
            {activeTab === 'chat' && <ChatAgent deals={deals} workOrders={workOrders} />}
            {activeTab === 'simulator' && <ScenarioSimulator deals={deals} workOrders={workOrders} />}
            {activeTab === 'ar' && <ARAgingCenter workOrders={workOrders} />}
            {activeTab === 'quality' && <DataQualityCenter deals={deals} workOrders={workOrders} />}
            {activeTab === 'leadership' && <LeadershipReport deals={deals} workOrders={workOrders} />}
            {activeTab === 'decision' && <DecisionLogView />}
          </>
        )}
      </main>

      {/* Monday Config Modal */}
      <MondayConfigModal
        isOpen={isConfigOpen}
        onClose={() => setIsConfigOpen(false)}
        onSave={loadData}
      />

    </div>
  );
}
