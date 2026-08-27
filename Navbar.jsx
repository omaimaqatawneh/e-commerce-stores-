import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav style={{ background: '#333', color: 'white', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative' }}>
      <h2>متجري الإلكتروني</h2>
      
      {/* روابط القائمة للشاشات الكبيرة */}
      <div style={{ display: 'flex', gap: '1.5rem', '@media (max-width: 768px)': { display: 'none' } }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>الرئيسية</Link>
        <Link to="/products" style={{ color: 'white', textDecoration: 'none' }}>المنتجات</Link>
        <Link to="/cart" style={{ color: 'white', textDecoration: 'none' }}>السلة</Link>
        <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>دخول</Link>
      </div>

      {/* زر القائمة للشاشات الصغيرة (Mobile Burger Icon) */}
      <button 
        onClick={toggleMenu} 
        style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '1.5rem', cursor: 'pointer', display: 'block' }}
      >
        {isOpen ? '✕' : '☰'}
      </button>

      {/* القائمة المنسدلة للجوال عند النقر */}
      {isOpen && (
        <div style={{
          position: 'absolute', top: '100%', left: 0, width: '100%', background: '#444',
          display: 'flex', flexDirection: 'column', padding: '1rem', gap: '1rem', zIndex: 100
        }}>
          <Link to="/" onClick={() => setIsOpen(false)} style={{ color: 'white', textDecoration: 'none' }}>الرئيسية</Link>
          <Link to="/products" onClick={() => setIsOpen(false)} style={{ color: 'white', textDecoration: 'none' }}>المنتجات</Link>
          <Link to="/cart" onClick={() => setIsOpen(false)} style={{ color: 'white', textDecoration: 'none' }}>السلة</Link>
          <Link to="/login" onClick={() => setIsOpen(false)} style={{ color: 'white', textDecoration: 'none' }}>دخول</Link>
        </div>
      )}
    </nav>
  );
}