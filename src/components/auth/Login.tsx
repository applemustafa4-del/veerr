import { useAuth } from '../../context/AuthContext';
import { Activity, Mail } from 'lucide-react';

export const Login = () => {
  const { signInWithGoogle } = useAuth();

  return (
    <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-primary)' }}>
      <div className="glass-panel" style={{ padding: '48px', width: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '8px', background: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--border-glow)' }}>
          <Activity size={28} color="#000" />
        </div>
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '24px', fontWeight: 700, letterSpacing: '1px', marginBottom: '8px' }}>NEXUS<span className="text-blue">TRM</span></h1>
          <p className="text-secondary" style={{ fontSize: '14px' }}>بوابة الوصول للمستثمرين المؤسسيين</p>
        </div>
        
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '16px' }}>
          <button 
            onClick={signInWithGoogle}
            className="btn-primary" 
            style={{ width: '100%', padding: '12px', fontSize: '15px' }}>
            تسجيل الدخول باستخدام حساب Google
          </button>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%' }}>
            <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }}></div>
            <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>أو</span>
            <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }}></div>
          </div>
          
          <button 
            className="btn-secondary" 
            style={{ width: '100%', padding: '12px', fontSize: '15px', justifyContent: 'center' }}>
            <Mail size={18} /> الاستمرار بالبريد الإلكتروني
          </button>
        </div>
        
        <p style={{ fontSize: '11px', color: 'var(--text-muted)', textAlign: 'center', marginTop: '16px' }}>
          ملاحظة: هذا النظام محمي ويتطلب تصريح دخول.
        </p>
      </div>
    </div>
  );
};
