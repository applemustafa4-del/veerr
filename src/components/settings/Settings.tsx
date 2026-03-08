import { useState, useEffect } from 'react';
import { Save, Key, Shield, User as UserIcon } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Settings = () => {
  const { user } = useAuth();
  const [apiKey, setApiKey] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    // Load existing key if any
    const storedKey = localStorage.getItem('GEMINI_API_KEY');
    if (storedKey) {
      setApiKey(storedKey);
    }
  }, []);

  const handleSave = () => {
    if (apiKey.trim() === '') {
      localStorage.removeItem('GEMINI_API_KEY');
    } else {
      localStorage.setItem('GEMINI_API_KEY', apiKey.trim());
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '800px', margin: '0 auto' }}>
      <div>
        <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
           إعدادات النظام <Shield size={24} color="var(--accent-blue)" />
        </h2>
        <p className="text-secondary" style={{ marginBottom: '24px' }}>إدارة الحساب، وتكوين مفاتيح واجهة برمجة التطبيقات.</p>
      </div>

      <div className="glass-panel" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <UserIcon size={18} color="var(--text-secondary)" /> ملف المستخدم (مزامنة Firebase)
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)' }}>
            <span style={{ color: 'var(--text-secondary)' }}>الاسم</span>
            <span style={{ fontWeight: 500 }}>{user?.displayName || 'غير محدد'}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)' }}>
            <span style={{ color: 'var(--text-secondary)' }}>البريد الإلكتروني</span>
            <span style={{ fontWeight: 500 }} className="mono-text">{user?.email || 'غير محدد'}</span>
          </div>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Key size={18} color="var(--accent-blue)" /> مفتاح وكيل الذكاء الاصطناعي (Gemini)
        </h3>
        <p className="text-secondary" style={{ marginBottom: '20px', fontSize: '14px', lineHeight: '1.6' }}>
          لتمكين وكيل NEXUS من تقديم تحليلات سوقية حقيقية، يرجى إدخال مفتاح Google Gemini API الخاص بك. 
          يتم تخزين هذا المفتاح <span className="text-blue">محلياً فقط</span> (Local Storage) على متصفحك ولا يتم إرساله لأي جهة أخرى.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <input 
            type="password" 
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="AIzaSy............................."
            style={{ 
              width: '100%', 
              padding: '12px 16px', 
              background: 'var(--bg-primary)', 
              border: '1px solid var(--border-color)', 
              borderRadius: 'var(--radius-sm)',
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-mono)',
              outline: 'none'
            }}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '16px' }}>
            {saved && <span className="text-green" style={{ fontSize: '14px' }}>✓ تم الحفظ بنجاح</span>}
            <button onClick={handleSave} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Save size={16} /> حفظ المفتاح
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
