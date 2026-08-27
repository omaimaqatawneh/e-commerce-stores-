import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { Link } from 'react-router-dom';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useContext(CartContext);

  const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <div>
      <Navbar />
      <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
        <h2>سلة التسوق</h2>

        {cart.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem' }}>
            <p>سلتك فارغة حالياً.</p>
            <Link to="/products" style={{ background: '#333', color: 'white', padding: '0.5rem 1rem', textDecoration: 'none', borderRadius: '4px' }}>
              تصفح المنتجات
            </Link>
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', margin: '1.5rem 0' }}>
              {cart.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #ddd', padding: '1rem', borderRadius: '8px', background: '#fff' }}>
                  <div>
                    <h4>{item.name}</h4>
                    <p style={{ color: '#666' }}>السعر: {item.price} دولار</p>
                  </div>

                  {/* أزرار تعديل الكمية */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      style={{ padding: '0.2rem 0.6rem', cursor: 'pointer' }}
                    >-</button>
                    <span>{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      style={{ padding: '0.2rem 0.6rem', cursor: 'pointer' }}
                    >+</button>
                  </div>

                  <p style={{ fontWeight: 'bold' }}>{item.price * item.quantity} دولار</p>

                  {/* زر الحذف */}
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    style={{ background: '#ff4d4d', color: 'white', border: 'none', padding: '0.4rem 0.8rem', borderRadius: '4px', cursor: 'pointer' }}
                  >
                    حذف
                  </button>
                </div>
              ))}
            </div>

            {/* المجموع وأزرار التحكم */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '2px solid #ddd', paddingTop: '1rem', marginTop: '1.5rem' }}>
              <button 
                onClick={clearCart}
                style={{ background: '#ccc', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }}
              >
                إفراغ السلة
              </button>
              <h3>المجموع الكلي: {totalPrice} دولار</h3>
            </div>

            <div style={{ textAlign: 'left', marginTop: '1.5rem' }}>
              <Link to="/checkout" style={{ background: '#28a745', color: 'white', padding: '0.75rem 1.5rem', textDecoration: 'none', borderRadius: '4px' }}>
                إتمام الطلب
              </Link>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}