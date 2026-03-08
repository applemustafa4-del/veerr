import { useState, useEffect } from 'react';
import { ShieldAlert, AlertTriangle, TrendingDown, TrendingUp, Activity } from 'lucide-react';

export const RiskAlerts = () => {
  const [alerts, setAlerts] = useState<{id: string, asset: string, type: 'critical' | 'warning' | 'info', message: string, time: string}[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVolatility = async () => {
      try {
        setLoading(true);
        // Fetch top 10 coins by market cap to check their 24h change
        const res = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false');
        const data = await res.json();
        
        const newAlerts: any[] = [];
        
        data.forEach((coin: any) => {
          const change = coin.price_change_percentage_24h;
          
          if (change <= -5) {
            newAlerts.push({
              id: `${coin.id}-drop`,
              asset: coin.symbol.toUpperCase(),
              type: 'critical',
              message: `هبوط حاد في السعر! انخفض ${coin.name} بنسبة ${Math.abs(change).toFixed(2)}% خلال 24 ساعة. خطر تصفية المراكز المفتوحة.`,
              time: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })
            });
          } else if (change >= 5) {
             newAlerts.push({
              id: `${coin.id}-pump`,
              asset: coin.symbol.toUpperCase(),
              type: 'warning',
              message: `ارتفاع مفاجئ في السيولة! صعد ${coin.name} بنسبة ${change.toFixed(2)}% خلال 24 ساعة. راقب مؤشر القوة النسبية (RSI) للتشبع الشرائي.`,
              time: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })
            });
          }
        });

        // Add a general macro alert if no extreme moves found
        if (newAlerts.length === 0) {
           newAlerts.push({
              id: `macro-stable-${Date.now()}`,
              asset: 'GLOBAL',
              type: 'info',
              message: 'الأسواق مستقرة حالياً. تقلبات الـ 24 ساعة الأخيرة للعملات الرئيسية ضمن النطاق الطبيعي.',
              time: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })
            });
        }

        setAlerts(newAlerts);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch risk data', err);
        setLoading(false);
      }
    };

    fetchVolatility();
    const interval = setInterval(fetchVolatility, 60000); // 1 minute refresh
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '800px', margin: '0 auto', width: '100%' }}>
      <div>
        <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
           تنبيهات المخاطر <ShieldAlert size={24} color="var(--accent-red)" />
        </h2>
        <p className="text-secondary" style={{ marginBottom: '24px' }}>مراقبة حية للتقلبات العنيفة ومخاطر التصفيات في السوق.</p>
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '48px' }}>
          <Activity size={32} color="var(--accent-red)" className="animate-pulse" />
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {alerts.map(alert => (
            <div key={alert.id} className="glass-panel" style={{ 
              padding: '20px', 
              borderLeft: `4px solid ${alert.type === 'critical' ? 'var(--accent-red)' : alert.type === 'warning' ? '#ffab00' : 'var(--accent-blue)'}`,
              display: 'flex',
              gap: '16px',
              alignItems: 'flex-start',
              animation: 'slideIn 0.3s ease-out'
            }}>
               <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '8px', 
                  background: 'var(--bg-secondary)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  flexShrink: 0
               }}>
                 {alert.type === 'critical' ? <TrendingDown size={20} color="var(--accent-red)" /> : 
                  alert.type === 'warning' ? <TrendingUp size={20} color="#ffab00" /> : 
                  <AlertTriangle size={20} color="var(--accent-blue)" />}
               </div>
               
               <div style={{ flex: 1 }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                   <span className="badge" style={{ 
                     background: alert.type === 'critical' ? 'rgba(255,59,48,0.1)' : 'rgba(255,171,0,0.1)', 
                     color: alert.type === 'critical' ? 'var(--accent-red)' : '#ffab00',
                     border: `1px solid ${alert.type === 'critical' ? 'var(--accent-red)' : '#ffab00'}`
                   }}>
                     {alert.asset}
                   </span>
                   <span className="mono-text" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{alert.time}</span>
                 </div>
                 <p style={{ color: 'var(--text-primary)', lineHeight: '1.6', fontSize: '15px' }}>{alert.message}</p>
               </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
