import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productsData } from '../data/products';
import Navbar from '../components/common/Navbar';

export default function ProductDetails() {
  const { id } = useParams();
  const product = productsData.find(p => p.id === parseInt(id));

  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');

  if (!product) {
    return (
      <div>
        <Navbar />
        <div style={{ padding: '2rem', textAlign: 'center' }}>
          <h2>المنتج غير موجود</h2>
          <Link to="/products">العودة إلى قائمة المنتجات</Link>
        </div>
      </div>
    );
  }

  let stockStatus = 'متوفر';
  let stockColor = 'var(--success-color)';
  if (product.stock === 0) {
    stockStatus = 'غير متوفر';
    stockColor = 'var(--error-color)';
  } else if (product.stock <= 3) {
    stockStatus = 'كمية محدودة';
    stockColor = 'var(--secondary-color)';
  }

  const handleAddToCart = () => {
    if (product.stock === 0) return;
    
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingIndex = cart.findIndex(item => item.id === product.id);

    if (existingIndex > -1) {
      cart[existingIndex].quantity += quantity;
    } else {
      cart.push({ ...product, quantity });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    setMessage('تم إضافة المنتج إلى السلة بنجاح!');
  };

  return (
    <div>
      <Navbar />
      <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
        <Link to="/products" style={{ textDecoration: 'none', color: 'var(--primary-color)' }}>← العودة للمنتجات</Link>
        
        <div style={{ display: 'flex', gap: '2rem', marginTop: '1.5rem', background: 'var(--surface-color)', padding: '2rem', borderRadius: 'var(--border-radius)', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <img src={product.image} alt={product.name} style={{ width: '300px', height: '300px', objectFit: 'cover', borderRadius: '8px' }} />
          
          <div style={{ flex: 1 }}>
            <h1>{product.name}</h1>
            <p style={{ color: 'var(--muted-text-color)' }}>التصنيف: {product.category}</p>
            <h3 style={{ color: 'var(--primary-color)' }}>{product.price} د.أ</h3>
            <p style={{ margin: '1rem 0' }}>{product.description}</p>
            
            <p style={{ fontWeight: 'bold', color: stockColor }}>حالة المخزون: {stockStatus} ({product.stock} متاح)</p>

            {product.stock > 0 && (
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', margin: '1rem 0' }}>
                <label>الكمية:</label>
                <input 
                  type="number" 
                  min="1" 
                  max={product.stock} 
                  value={quantity} 
                  onChange={(e) => setQuantity(Math.min(product.stock, Math.max(1, Number(e.target.value))))}
                  style={{ width: '60px', padding: '0.3rem' }}
                />
              </div>
            )}

            <button 
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              style={{ 
                padding: '0.75rem 1.5rem', 
                background: product.stock === 0 ? '#ccc' : 'var(--secondary-color)', 
                color: '#fff', 
                border: 'none', 
                borderRadius: 'var(--border-radius)', 
                cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
                fontWeight: 'bold'
              }}
            >
              {product.stock === 0 ? 'غير متوفر حالياً' : 'إضافة إلى السلة'}
            </button>

            {message && <p style={{ color: 'var(--success-color)', marginTop: '0.5rem' }}>{message}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}