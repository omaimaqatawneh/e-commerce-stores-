import { useState } from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false); 

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`تم تسجيل الدخول بالبريد: ${email}`);
  };

  return (
    <div>
      <Navbar />
      <div style={{ maxWidth: '400px', margin: '3rem auto', padding: '2rem', border: '1px solid #ddd', borderRadius: '8px' }}>
        <h2>تسجيل الدخول</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
          
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>البريد الإلكتروني:</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)}
              required 
              style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>كلمة المرور:</label>
            <div style={{ position: 'relative' }}>
              <input 
                type={showPassword ? 'text' : 'password'} 
                value={password} 
                onChange={(e) => setPassword(e.target.value)}
                required 
                style={{ width: '100%', padding: '0.5rem', paddingLeft: '2.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)} 
                style={{
                  position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem'
                }}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          <button type="submit" style={{ background: '#333', color: 'white', padding: '0.75rem', border: 'none', borderRadius: '4px', cursor: 'pointer', marginTop: '1rem' }}>
            دخول
          </button>
        </form>
      </div>
      <Footer />
    </div>
  );
}