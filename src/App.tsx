import { useState } from 'react';
import { Layout } from './components/layout/Layout';
import { MarketOverview } from './components/dashboard/MarketOverview';
import { AssetWatchlist } from './components/dashboard/AssetWatchlist';
import { TechnicalChart } from './components/dashboard/TechnicalChart';
import { OnChainFeed } from './components/dashboard/OnChainFeed';
import { MLAgent } from './components/agent/MLAgent';
import { BacktestDash } from './components/dashboard/BacktestDash';
import { Settings } from './components/settings/Settings';
import { RiskAlerts } from './components/dashboard/RiskAlerts';
import { useAuth } from './context/AuthContext';
import { Login } from './components/auth/Login';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { user } = useAuth();

  if (!user) {
    return <Login />;
  }

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {activeTab === 'dashboard' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '8px' }}>نظرة عامة على السوق</h2>
              <p className="text-secondary" style={{ marginBottom: '24px' }}>المؤشرات الاقتصادية الكلية وأداء الأصول.</p>
              <MarketOverview />
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '24px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <TechnicalChart />
                <AssetWatchlist />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <OnChainFeed />
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'ml_agent' && (
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <div>
                <h2 style={{ fontSize: '24px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '12px' }}>
                  وكيل الذكاء الاصطناعي
                  <span className="badge badge-blue">بنية GPT-4</span>
                </h2>
                <p className="text-secondary" style={{ marginTop: '4px' }}>محرك تحليل السوق وتوليف البيانات بدرجة مؤسسية.</p>
              </div>
            </div>
            
            <MLAgent />
          </div>
        )}

        {/* Backtest Module */}
        {activeTab === 'backtest' && (
           <BacktestDash />
        )}

        {/* OnChainFeed as a full page module */}
        {activeTab === 'onchain' && (
           <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <OnChainFeed />
           </div>
        )}

        {/* Settings Module */}
        {activeTab === 'settings' && (
           <Settings />
        )}

        {/* Risk Alerts Module */}
        {activeTab === 'alerts' && (
           <RiskAlerts />
        )}
      </div>
    </Layout>
  );
}

export default App;
