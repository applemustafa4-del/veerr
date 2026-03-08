import { useState, useEffect } from 'react';
import { Search, Bell, User, Clock, LogOut, Loader, ArrowUpRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Header = () => {
  const [time, setTime] = useState(new Date());
  const { logout } = useAuth();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Debounced Search Effect
  useEffect(() => {
    if (!searchQuery.trim()) {
      setResults([]);
      setShowDropdown(false);
      return;
    }

    const fetchSearch = async () => {
      setIsSearching(true);
      setShowDropdown(true);
      try {
        const res = await fetch(`https://api.coingecko.com/api/v3/search?query=${searchQuery}`);
        const data = await res.json();
        setResults(data.coins.slice(0, 5)); // Keep top 5 results
      } catch (err) {
        console.error("Search failed", err);
      } finally {
        setIsSearching(false);
      }
    };

    const handler = setTimeout(fetchSearch, 500); // 500ms debounce
    return () => clearTimeout(handler);
  }, [searchQuery]);

  return (
    <header className="header" style={{ position: 'relative' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '24px', width: '400px', position: 'relative' }}>
        <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', width: '100%', borderRadius: 'var(--radius-md)', border: showDropdown ? '1px solid var(--accent-blue)' : '' }}>
          <Search size={16} color="var(--text-muted)" />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => searchQuery.trim() && setShowDropdown(true)}
            onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
            placeholder="البحث عن عملة (مثال: SOL, Bitcoin)..." 
            style={{ 
              background: 'transparent', 
              border: 'none', 
              color: 'var(--text-primary)', 
              width: '100%',
              outline: 'none',
              fontFamily: 'var(--font-sans)',
              fontSize: '14px'
            }} 
          />
          {isSearching && <Loader size={14} className="animate-spin" color="var(--accent-blue)" />}
        </div>

        {/* Search Results Dropdown */}
        {showDropdown && (
          <div className="glass-panel" style={{ 
            position: 'absolute', top: '100%', left: 0, right: 0, marginTop: '8px', 
            padding: '8px 0', zIndex: 100, maxHeight: '300px', overflowY: 'auto' 
          }}>
            {results.length > 0 ? (
               results.map(coin => (
                 <div key={coin.id} style={{ 
                   padding: '10px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
                   cursor: 'pointer', borderBottom: '1px solid var(--border-color)', transition: 'background 0.2s'
                 }} onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-glass-hover)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                     <img src={coin.thumb} alt={coin.name} style={{ width: '24px', height: '24px', borderRadius: '50%' }} />
                     <div style={{ display: 'flex', flexDirection: 'column' }}>
                       <span style={{ fontSize: '14px', fontWeight: 600 }}>{coin.name}</span>
                       <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{coin.symbol}</span>
                     </div>
                   </div>
                   <ArrowUpRight size={14} color="var(--text-muted)" />
                 </div>
               ))
            ) : (
               !isSearching && <div style={{ padding: '16px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px' }}>لم يتم العثور على نتائج</div>
            )}
          </div>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <div className="glass-panel flex-center" style={{ padding: '6px 16px', gap: '8px', borderRadius: 'var(--radius-md)' }}>
          <Clock size={14} color="var(--accent-blue)" />
          <span className="mono-text" style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            {time.toISOString().replace('T', ' ').substring(0, 19)} UTC
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', position: 'relative', display: 'flex' }}>
            <Bell size={20} color="var(--text-secondary)" />
            <span style={{ position: 'absolute', top: '-2px', right: '-2px', width: '8px', height: '8px', background: 'var(--accent-blue)', borderRadius: '50%', boxShadow: '0 0 8px var(--accent-blue)' }}></span>
          </button>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--bg-glass-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-color)', cursor: 'pointer' }}>
            <User size={16} color="var(--text-secondary)" />
          </div>
          <div onClick={logout} title="تسجيل الخروج" style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--bg-glass-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-color)', cursor: 'pointer', transition: 'all 0.2s' }} onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent-red)'} onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-color)'}>
            <LogOut size={16} color="var(--accent-red)" />
          </div>
        </div>
      </div>
    </header>
  );
};
