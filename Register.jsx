import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/common/Navbar';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!name || !email || !phone || !password || !confirmPassword) {
      setError('الرجاء تعبئة جميع الحقول المطلوبة');
      return;
    }

    if (password !== confirmPassword) {
      setError('كلمتا المرور غير متطابقتين');
      return;
    }

    if (!agreeTerms) {
      setError('يجب الموافقة على الشروط والأحكام لتتمكن من إنشاء الحساب');
      return;
    }

    setSuccess('تم إنشاء الحساب بنجاح! جاري تحويلك لصفحة تسجيل الدخول...');
    
    setTimeout(() => {
      navigate('/login');
    }, 1500);
  };

  return (
    <div>
      <Navbar />
      <div style={{ padding: '2rem', maxWidth: '400px', margin: '2rem auto', background: 'var(--surface-color)', borderRadius: 'var(--border-radius)', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <h2>إنشاء حساب جديد</h2>

        <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.3rem' }}>الاسم الكامل</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)}
              style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.3rem' }}>البريد الإلكتروني</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.3rem' }}>رقم الهاتف</label>
            <input 
              type="tel" 
              value={phone} 
              onChange={(e) => setPhone(e.target.value)}
              style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.3rem' }}>كلمة المرور</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.3rem' }}>تأكيد كلمة المرور</label>
            <input 
              type="password" 
              value={confirmPassword} 
              onChange={(e) => setConfirmPassword(e.target.value)}
              style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input 
              type="checkbox" 
              id="terms" 
              checked={agreeTerms} 
              onChange={(e) => setAgreeTerms(e.target.checked)}
            />
            <label htmlFor="terms" style={{ fontSize: '0.9rem' }}>أوافـق على الشروط والأحكام</label>
          </div>

          {error && <p style={{ color: 'var(--error-color)', margin: '0', fontSize: '0.9rem' }}>{error}</p>}
          {success && <p style={{ color: 'var(--success-color)', margin: '0', fontSize: '0.9rem' }}>{success}</p>}

          <button 
            type="submit" 
            style={{ 
              padding: '0.75rem', 
              background: 'var(--primary-color)', 
              color: '#fff', 
              border: 'none', 
              borderRadius: 'var(--border-radius)', 
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
          </button>
        </form>

        <p style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.9rem' }}>
          لديك حساب بالفعل؟ <Link to="/login" style={{ color: 'var(--secondary-color)' }}>تسجيل الدخول</Link>
        </p>
      </div>
    </div>
  );
}