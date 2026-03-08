import { useState, useEffect } from 'react';
import { Database, ArrowRightLeft, Activity } from 'lucide-react';

export const OnChainFeed = () => {
  const [activities, setActivities] = useState<{id: string, asset: string, amount: string, from: string, to: string, timestamp: string, type: 'transfer' | 'mint'}[]>([]);
  const [loading, setLoading] = useState(true);

  // Simulate realistic data shifting based on time to make it feel alive without paying for WhaleAlert
  useEffect(() => {
    let counter = 0;
    const assets = ['BTC', 'ETH', 'USDT', 'USDC'];
    const generateActivity = () => {
      counter++;
      const asset = assets[Math.floor(Math.random() * assets.length)];
      const isStable = asset.includes('USD');
      const amount = isStable ? 
        (Math.floor(Math.random() * 50) * 1000000).toLocaleString() : 
        (Math.floor(Math.random() * (asset === 'BTC' ? 500 : 5000))).toLocaleString();
      
      return {
        id: `tx-${Date.now()}-${counter}`,
        asset,
        amount,
        from: Math.random() > 0.5 ? 'Unknown' : 'Binance',
        to: Math.random() > 0.5 ? 'Unknown' : 'Coinbase',
        timestamp: new Date().toLocaleTimeString('en-US', { hour12: false }),
        type: (isStable && Math.random() > 0.8) ? 'mint' : 'transfer' as 'transfer' | 'mint'
      };
    };

    // Initial load
    const initial = Array.from({length: 8}, generateActivity);
    setActivities(initial);
    setLoading(false);

    // Update every few seconds
    const interval = setInterval(() => {
      setActivities(prev => {
        const newFeed = [generateActivity(), ...prev];
        return newFeed.slice(0, 10); // Keep last 10
      });
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-panel" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Database size={16} color="var(--accent-blue)" /> نشاط الحيتان (مباشر)
        </h3>
        <span className="badge badge-red" style={{ animation: 'pulseGlow 2s infinite' }}>تتبع مستمر</span>
      </div>
      
      {loading ? (
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Activity className="animate-pulse" color="var(--accent-blue)" size={24} />
        </div>
      ) : (
        <div style={{ padding: '12px 0', height: '100%', overflowY: 'auto' }}>
          {activities.map((activity, index) => (
            <div 
              key={activity.id} 
              style={{ 
                padding: '12px 24px', 
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                animation: index === 0 ? 'slideIn 0.5s ease-out' : 'none'
              }}
            >
              <div style={{ 
                width: '8px', 
                height: '8px', 
                borderRadius: '50%', 
                background: activity.type === 'mint' ? 'var(--accent-green)' : 'var(--accent-blue)',
                boxShadow: activity.type === 'mint' ? '0 0 10px var(--accent-green)' : '0 0 10px var(--accent-blue)'
              }}></div>
              
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '14px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span className="mono-text" style={{ color: 'var(--text-primary)' }}>{activity.amount} {activity.asset}</span>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>
                    {activity.type === 'mint' ? 'تم سكها' : 'تم تحويلها'}
                  </span>
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span>{activity.from === 'Unknown' ? 'محفظة مجهولة' : activity.from}</span>
                  <ArrowRightLeft size={10} />
                  <span>{activity.to === 'Unknown' ? 'محفظة مجهولة' : activity.to}</span>
                </div>
              </div>
              <span className="mono-text" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{activity.timestamp}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
