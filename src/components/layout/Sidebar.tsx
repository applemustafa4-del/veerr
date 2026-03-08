import { Activity, BrainCircuit, LineChart, Settings, LayoutDashboard, Database } from 'lucide-react';

export const Sidebar = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (tab: string) => void }) => {
  const menuItems = [
    { id: 'dashboard', label: 'الأسواق', icon: LayoutDashboard },
    { id: 'ml_agent', label: 'الذكاء الكمّي (ML)', icon: BrainCircuit },
    { id: 'backtest', label: 'اختبار الاستراتيجيات', icon: LineChart },
    { id: 'onchain', label: 'لوحة تدفق الحيتان', icon: Database },
//    { id: 'alerts', label: 'تنبيهات المخاطر', icon: ShieldAlert },
    { id: 'settings', label: 'إعدادات النظام', icon: Settings },
  ];

  return (
    <aside className="sidebar">
      <div style={{ padding: '20px 24px', display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ width: '30px', height: '30px', borderRadius: '4px', background: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--border-glow)' }}>
          <Activity size={18} color="#000" />
        </div>
        <div>
          <h1 style={{ fontSize: '18px', fontWeight: 700, letterSpacing: '1px', margin: 0 }}>NEXUS<span className="text-blue">PRO</span></h1>
          <p className="text-secondary" style={{ fontSize: '10px', fontFamily: 'var(--font-mono)' }}>QUANT V_3.0</p>
        </div>
      </div>
      
      <nav style={{ padding: '16px 8px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {menuItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                width: '100%',
                padding: '10px 16px',
                background: isActive ? 'var(--bg-secondary)' : 'transparent',
                border: 'none',
                borderRadius: 'var(--radius-sm)',
                color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                cursor: 'pointer',
                transition: 'all 0.1s',
                textAlign: 'right',
                position: 'relative'
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.background = 'var(--bg-glass-hover)';
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.background = 'transparent';
              }}
            >
              {isActive && (
                <div style={{ position: 'absolute', right: 0, top: '25%', bottom: '25%', width: '3px', background: 'var(--accent-blue)', borderRadius: '0 2px 2px 0' }} />
              )}
              <Icon size={18} color={isActive ? 'var(--accent-blue)' : 'currentColor'} />
              <span style={{ fontSize: '13px', fontWeight: isActive ? 600 : 500 }}>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div style={{ marginTop: 'auto', padding: '16px', borderTop: '1px solid var(--border-color)' }}>
        <div style={{ padding: '12px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div className="flex-between">
            <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>تغذية البيانات</span>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-green)', boxShadow: '0 0 5px var(--accent-green)' }} />
          </div>
          <div className="flex-between">
            <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>حالة وكيل ML</span>
            <span className="mono-text" style={{ fontSize: '11px', color: 'var(--accent-blue)' }}>يتدرب</span>
          </div>
        </div>
      </div>
    </aside>
  );
};
