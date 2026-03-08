import { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Maximize2, Activity } from 'lucide-react';

export const TechnicalChart = () => {
  const [data, setData] = useState<{time: string, price: number}[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchChartData = async () => {
      try {
        setLoading(true);
        // Fetch 24h historical data for Bitcoin
        const response = await fetch('https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=1');
        const json = await response.json();
        
        // Format data: [timestamp, price] -> { time: 'HH:MM', price: number }
        const formattedData = json.prices.map((item: [number, number]) => {
          const date = new Date(item[0]);
          return {
            time: `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`,
            price: Math.round(item[1])
          };
        });

        // Downsample for cleaner chart (take every 12th data point ~ 1 hour intervals)
        const downsampled = formattedData.filter((_: any, i: number) => i % 12 === 0);
        
        setData(downsampled);
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch chart data", error);
        setLoading(false);
      }
    };

    fetchChartData();
    // Refresh chart data every 5 minutes
    const interval = setInterval(fetchChartData, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-panel" style={{ height: '400px', display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
      <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
          BTC/USD <span className="text-secondary" style={{ fontSize: '12px' }}>24H (مباشر)</span>
        </h3>
        <div style={{ display: 'flex', gap: '8px' }}>
          <span className="badge badge-blue">المؤشرات</span>
          <span className="badge" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Maximize2 size={12} /> ملء الشاشة
          </span>
        </div>
      </div>
      
      {loading && (
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(5, 5, 7, 0.7)', zIndex: 10 }}>
           <Activity className="animate-pulse" color="var(--accent-blue)" size={32} />
        </div>
      )}

      <div style={{ flex: 1, padding: '16px' }}>
        <ResponsiveContainer width="100%" height="100%" minHeight={300} minWidth={100}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--accent-blue)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="var(--accent-blue)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
            <XAxis dataKey="time" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis domain={['auto', 'auto']} stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value.toLocaleString()}`} orientation="right" dx={10} />
            <Tooltip 
              contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)' }}
              itemStyle={{ color: 'var(--accent-blue)', fontWeight: 600 }}
              labelStyle={{ color: 'var(--text-secondary)' }}
            />
            <Area type="monotone" dataKey="price" stroke="var(--accent-blue)" strokeWidth={2} fillOpacity={1} fill="url(#colorPrice)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
