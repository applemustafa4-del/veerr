import { useState, useEffect } from 'react';

interface AssetData {
  symbol: string;
  name: string;
  price: string;
  change24h: string;
  volume: string;
  trend: 'bullish' | 'bearish';
}

export const AssetWatchlist = () => {
  const [assets, setAssets] = useState<AssetData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        const res = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin,ethereum,sei-network,worldcoin-wld,avalanche-2');
        if (!res.ok) throw new Error('API Error');
        const data = await res.json();
        
        const formatted = data.map((coin: any) => ({
          symbol: coin.symbol.toUpperCase(),
          name: coin.name,
          price: `$${coin.current_price.toLocaleString()}`,
          change24h: `${coin.price_change_percentage_24h > 0 ? '+' : ''}${coin.price_change_percentage_24h.toFixed(2)}%`,
          volume: `$${(coin.total_volume / 1e9).toFixed(2)}B`,
          trend: coin.price_change_percentage_24h > 0 ? 'bullish' : 'bearish'
        }));
        
        // Match the requested ordering
        const order = ['BTC', 'ETH', 'SEI', 'WLD', 'AVAX'];
        formatted.sort((a: any, b: any) => order.indexOf(a.symbol) - order.indexOf(b.symbol));
        
        setAssets(formatted);
      } catch (err) {
        console.error('Failed to fetch live asset data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAssets();
    const interval = setInterval(fetchAssets, 60000); // 1-minute updates
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-panel" style={{ overflow: 'hidden' }}>
      <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600 }}>الأصول الرئيسية والمراقبة</h3>
        <span className="badge badge-blue">مباشر</span>
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'right' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)', fontSize: '12px', textTransform: 'uppercase' }}>
            <th style={{ padding: '16px 24px', fontWeight: 500 }}>الأصل</th>
            <th style={{ padding: '16px 24px', fontWeight: 500 }}>السعر</th>
            <th style={{ padding: '16px 24px', fontWeight: 500 }}>تغيير 24س</th>
            <th style={{ padding: '16px 24px', fontWeight: 500 }}>السيولة 24س</th>
            <th style={{ padding: '16px 24px', fontWeight: 500 }}>إشارة</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={5} style={{ padding: '32px', textAlign: 'center', color: 'var(--text-secondary)' }}>
                جاري مزامنة الداتا المباشرة...
              </td>
            </tr>
          ) : (
            assets.map((asset, idx) => (
              <tr key={idx} style={{ borderBottom: idx !== assets.length - 1 ? '1px solid var(--border-color)' : 'none', transition: 'background 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-glass-hover)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-color)', color: 'var(--text-primary)', fontSize: '12px', fontWeight: 700 }}>
                      {asset.symbol.substring(0, 1)}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '14px' }}>{asset.symbol}</div>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>{asset.name}</div>
                    </div>
                  </div>
                </td>
                <td className="mono-text" style={{ padding: '16px 24px', fontSize: '14px', fontWeight: 500 }}>{asset.price}</td>
                <td className="mono-text" style={{ padding: '16px 24px', fontSize: '14px', color: asset.trend === 'bullish' ? 'var(--accent-green)' : 'var(--accent-red)' }}>
                  {asset.change24h}
                </td>
                <td className="mono-text" style={{ padding: '16px 24px', fontSize: '14px', color: 'var(--text-secondary)' }}>{asset.volume}</td>
                <td style={{ padding: '16px 24px' }}>
                  <span className={`badge ${asset.trend === 'bullish' ? 'badge-green' : 'badge-red'}`} style={{ fontSize: '10px' }}>
                    {asset.trend.toUpperCase()}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
