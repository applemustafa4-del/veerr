import { TrendingUp, TrendingDown, DollarSign, Activity } from 'lucide-react';

export const MarketOverview = () => {
  const metrics = [
    { label: 'مؤشر الدولار الأمريكي (DXY)', value: '104.25', change: '-0.32%', isPositive: false, icon: DollarSign },
    { label: 'الذهب (XAU)', value: '$2,345.10', change: '+1.12%', isPositive: true, icon: Activity },
    { label: 'هيمنة البيتكوين (BTC.D)', value: '54.2%', change: '+0.15%', isPositive: true, icon: TrendingUp },
    { label: 'سوق العملات المشفرة', value: '$2.45T', change: '-1.20%', isPositive: false, icon: TrendingDown },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
      {metrics.map((metric, idx) => {
        const Icon = metric.icon;
        return (
          <div key={idx} className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div className="flex-between">
              <span className="text-secondary" style={{ fontSize: '13px', fontWeight: 500 }}>{metric.label}</span>
              <Icon size={16} color="var(--text-muted)" />
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
              <span className="mono-text" style={{ fontSize: '24px', fontWeight: 700 }}>{metric.value}</span>
              <span className={`badge ${metric.isPositive ? 'badge-green' : 'badge-red'}`}>
                {metric.change}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
