import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, Target, TrendingUp, Settings2 } from 'lucide-react';

export const BacktestDash = () => {
  const [asset, setAsset] = useState('BTC');
  const [timeframe, setTimeframe] = useState('6M');
  const [strategy, setStrategy] = useState('momentum');
  const [isSimulating, setIsSimulating] = useState(false);
  const [results, setResults] = useState<any>(null);

  const runSimulation = () => {
    setIsSimulating(true);
    setResults(null);
    
    // Simulate complex backtesting calculation
    setTimeout(() => {
      // Generate some dummy equity curve data that looks like a trading strategy result
      const curve = Array.from({ length: 30 }, (_, i) => ({
        day: `Day ${i * 6}`,
        equity: 10000 + (Math.sin(i / 2) * 500) + (i * 150) + (Math.random() * 800 - 400)
      }));

      setResults({
        totalTrades: Math.floor(Math.random() * 150) + 50,
        winRate: (Math.random() * 20 + 55).toFixed(1),
        profitFactor: (Math.random() * 1.5 + 1.2).toFixed(2),
        netProfit: ((curve[curve.length - 1].equity - 10000) / 100).toFixed(1),
        maxDrawdown: (Math.random() * 15 + 5).toFixed(1),
        equityCurve: curve
      });
      setIsSimulating(false);
    }, 2000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', height: '100%' }}>
      
      {/* Header & Controls */}
      <div className="glass-panel" style={{ padding: '24px', display: 'flex', gap: '24px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
        <div style={{ flex: 1, minWidth: '200px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
             اختبار الاستراتيجيات <Target size={20} color="var(--accent-blue)" />
          </h2>
          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
              <label style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>الأصل (Asset)</label>
              <select value={asset} onChange={e => setAsset(e.target.value)} style={{ padding: '10px', background: 'var(--bg-primary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', borderRadius: 'var(--radius-sm)', outline: 'none' }}>
                <option value="BTC">Bitcoin (BTC)</option>
                <option value="ETH">Ethereum (ETH)</option>
                <option value="SOL">Solana (SOL)</option>
              </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
              <label style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>الاستراتيجية (Strategy)</label>
              <select value={strategy} onChange={e => setStrategy(e.target.value)} style={{ padding: '10px', background: 'var(--bg-primary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', borderRadius: 'var(--radius-sm)', outline: 'none' }}>
                <option value="momentum">زخم السعر (Momentum)</option>
                <option value="mean_reversion">العودة للمتوسط (Mean Reversion)</option>
                <option value="breakout">اختراق النطاق (Breakout)</option>
              </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
              <label style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>المدة (Period)</label>
              <select value={timeframe} onChange={e => setTimeframe(e.target.value)} style={{ padding: '10px', background: 'var(--bg-primary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', borderRadius: 'var(--radius-sm)', outline: 'none' }}>
                <option value="1M">1 شهر</option>
                <option value="3M">3 أشهر</option>
                <option value="6M">6 أشهر</option>
                <option value="1Y">سنة واحدة</option>
              </select>
            </div>
          </div>
        </div>
        <button className="btn-primary" onClick={runSimulation} disabled={isSimulating} style={{ height: '42px', padding: '0 32px' }}>
          {isSimulating ? <Activity size={18} className="animate-pulse" /> : 'بدء المحاكاة'}
        </button>
      </div>

      {/* Results Workspace */}
      <div className="glass-panel" style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px', position: 'relative' }}>
        {!results && !isSimulating && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '16px' }}>
            <Settings2 size={48} color="var(--border-color)" />
            <span style={{ color: 'var(--text-muted)' }}>قم بتهيئة المتغيرات واضغط على بدء المحاكاة.</span>
          </div>
        )}

        {isSimulating && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '24px', background: 'var(--bg-glass)' }}>
            <Activity size={48} color="var(--accent-blue)" className="animate-pulse" />
            <div className="mono-text" style={{ color: 'var(--accent-blue)' }}>يتم اختبار التداولات التاريخية ومعالجة البيانات...</div>
          </div>
        )}

        {results && (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '16px' }}>
              <div style={{ background: 'var(--bg-secondary)', padding: '16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '8px' }}>صافي الربح</div>
                <div style={{ fontSize: '20px', fontWeight: 600, color: 'var(--accent-green)' }}>+{results.netProfit}%</div>
              </div>
              <div style={{ background: 'var(--bg-secondary)', padding: '16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '8px' }}>نسبة النجاح (Win Rate)</div>
                <div style={{ fontSize: '20px', fontWeight: 600, color: 'var(--text-primary)' }}>{results.winRate}%</div>
              </div>
              <div style={{ background: 'var(--bg-secondary)', padding: '16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '8px' }}>عامل الربح (Profit Factor)</div>
                <div style={{ fontSize: '20px', fontWeight: 600, color: 'var(--text-primary)' }}>{results.profitFactor}</div>
              </div>
              <div style={{ background: 'var(--bg-secondary)', padding: '16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '8px' }}>أقصى تراجع (Max Drawdown)</div>
                <div style={{ fontSize: '20px', fontWeight: 600, color: 'var(--accent-red)' }}>-{results.maxDrawdown}%</div>
              </div>
              <div style={{ background: 'var(--bg-secondary)', padding: '16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '8px' }}>إجمالي الصفقات</div>
                <div style={{ fontSize: '20px', fontWeight: 600, color: 'var(--text-primary)' }}>{results.totalTrades}</div>
              </div>
            </div>

            <div style={{ flex: 1, minHeight: '300px' }}>
              <h3 style={{ fontSize: '14px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                 منحنى نمو رأس المال التدريجي <TrendingUp size={16} color="var(--accent-blue)" />
              </h3>
              <ResponsiveContainer width="100%" height="80%">
                <LineChart data={results.equityCurve}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                  <XAxis dataKey="day" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis domain={['auto', 'auto']} stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value.toLocaleString()}`} />
                  <Tooltip 
                    contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)' }}
                  />
                  <Line type="monotone" dataKey="equity" stroke="var(--accent-blue)" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
