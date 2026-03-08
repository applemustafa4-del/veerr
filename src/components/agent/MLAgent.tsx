import { useState, useEffect } from 'react';
import { BrainCircuit, Database, Cpu, Activity, Zap } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer } from 'recharts';

export const MLAgent = () => {
  const [epoch, setEpoch] = useState(0);
  const [lossData, setLossData] = useState<{epoch: number, loss: number}[]>([]);
  const [isTraining, setIsTraining] = useState(true);

  // Simulate Machine Learning Training Loop (Epochs & Loss Reduction)
  useEffect(() => {
    let currentEpoch = 0;
    let currentLoss = 2.5;

    const interval = setInterval(() => {
      if (currentEpoch >= 100) {
        setIsTraining(false);
        clearInterval(interval);
        return;
      }

      currentEpoch += 1;
      // Simulate gradient descent loss reduction
      currentLoss = currentLoss * 0.95 + (Math.random() * 0.1); 
      
      setEpoch(currentEpoch);
      setLossData(prev => {
        const newData = [...prev, { epoch: currentEpoch, loss: parseFloat(currentLoss.toFixed(4)) }];
        return newData.slice(-50); // Keep last 50 for chart
      });
    }, 250); // Fast epochs for visual effect

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 350px', gap: '24px', height: '100%' }}>
      
      {/* Left Area: Training Metrics & Visuals */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div className="glass-panel" style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div className="flex-between" style={{ marginBottom: '24px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '12px' }}>
               بيئة الذكاء الكمّي <BrainCircuit size={24} color="var(--accent-blue)" />
            </h2>
            <div className="flex-center" style={{ gap: '8px' }}>
              <span className="mono-text" style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Status:</span>
              {isTraining ? (
                 <span className="badge" style={{ background: 'rgba(252, 213, 53, 0.1)', color: 'var(--accent-blue)', border: '1px solid var(--accent-blue)' }}>Training Net...</span>
              ) : (
                 <span className="badge badge-green glow-active">Deployed</span>
              )}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
            <div style={{ background: 'var(--bg-secondary)', padding: '16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '8px' }}>Epoch (الدورة)</div>
              <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                {epoch}/100 {isTraining && <Activity size={16} color="var(--accent-blue)" className="animate-pulse" />}
              </div>
            </div>
            <div style={{ background: 'var(--bg-secondary)', padding: '16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '8px' }}>حجم البيانات المعالجة</div>
              <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Database size={18} color="var(--text-muted)" /> {(epoch * 4.2).toFixed(1)} GB
              </div>
            </div>
            <div style={{ background: 'var(--bg-secondary)', padding: '16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '8px' }}>خسارة النموذج (Loss)</div>
              <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--accent-green)', fontFamily: 'var(--font-mono)' }}>
                {lossData.length > 0 ? lossData[lossData.length - 1].loss.toFixed(4) : '---'}
              </div>
            </div>
          </div>

          <div style={{ flex: 1, minHeight: '200px', background: 'var(--bg-base)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', padding: '16px', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '16px' }}>منحنى هبوط الخسارة (Loss Curve)</h3>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={lossData}>
                <XAxis dataKey="epoch" hide />
                <YAxis domain={['auto', 'auto']} hide />
                <Area type="monotone" dataKey="loss" stroke="var(--accent-green)" fill="var(--accent-green-dim)" strokeWidth={2} isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Right Area: Features & Predictions */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div className="glass-panel" style={{ padding: '20px', flex: 1 }}>
          <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
            <Cpu size={16} color="var(--text-secondary)" /> الميزات المستخرجة (Features)
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              { name: 'زخم السعر (Price Momentum)', weight: '88%' },
              { name: 'تدفقات المنصات (Exchange Flows)', weight: '76%' },
              { name: 'تحليل المشاعر الآلي (Sentiment)', weight: '64%' },
              { name: 'سيولة دفتر الأوامر (Orderbook)', weight: '92%' },
            ].map((f, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div className="flex-between">
                  <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{f.name}</span>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-primary)' }}>{f.weight}</span>
                </div>
                <div style={{ width: '100%', height: '4px', background: 'var(--bg-secondary)', borderRadius: '2px', overflow: 'hidden' }}>
                  <div style={{ width: f.weight, height: '100%', background: 'linear-gradient(90deg, var(--bg-secondary) 0%, var(--accent-blue) 100%)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '20px', background: 'rgba(252, 213, 53, 0.05)' }}>
          <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Zap size={16} color="var(--accent-blue)" /> توقعات الوكيل الحية
          </h3>
          {!isTraining ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ borderLeft: '3px solid var(--accent-green)', padding: '8px 16px', background: 'var(--bg-glass)', borderRadius: 'var(--radius-sm)' }}>
                <div className="flex-between" style={{ marginBottom: '8px' }}>
                  <span className="badge badge-green">LONG BTC</span>
                  <span className="mono-text" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>ثقة التوقع: 92%</span>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0 }}>نماذج الانحسار الخطي تظهر تشبع بيعي حاد. تم رصد تدفقات شراء مؤسسية مخفية.</p>
              </div>
            </div>
          ) : (
             <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px' }}>
                جاري استخراج الأنماط من البيانات الديموغرافية...
             </div>
          )}
        </div>
      </div>

    </div>
  );
};
