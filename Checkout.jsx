import { useState } from 'react';
import Navbar from '../components/common/Navbar';

export default function Checkout() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    paymentMethod: 'Cash on Delivery'
  });

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.address || !formData.city) {
      alert('الرجاء تعبئة جميع الحقول المطلوبة!');
      return;
    }

    const randomId = Math.floor(100000 + Math.random() * 900000);
    setOrderId(randomId);
    setOrderPlaced(true);

  };

  return (
    <div>
      <Navbar />
      <div style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
        <h2>صفحة إتمام الطلب (Checkout)</h2>

        {orderPlaced ? (
          <div style={{ background: '#e6ffed', padding: '1.5rem', borderRadius: '8px', border: '1px solid #b7eb8f', marginTop: '1rem' }}>
            <h3 style={{ color: '#52c41a' }}>تم إتمام طلبك بنجاح! 🎉</h3>
            <p>رقم الطلب التجريبي الخاص بك هو: <strong>#{orderId}</strong></p>
            <p>شكراً لتسوقك معنا.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
            <div>
              <label>الاسم الكامل:</label><br />
              <input type="text" name="name" value={formData.name} onChange={handleChange} style={{ width: '100%', padding: '0.5rem' }} />
            </div>

            <div>
              <label>رقم الهاتف:</label><br />
              <input type="text" name="phone" value={formData.phone} onChange={handleChange} style={{ width: '100%', padding: '0.5rem' }} />
            </div>

            <div>
              <label>العنوان:</label><br />
              <input type="text" name="address" value={formData.address} onChange={handleChange} style={{ width: '100%', padding: '0.5rem' }} />
            </div>

            <div>
              <label>المدينة:</label><br />
              <input type="text" name="city" value={formData.city} onChange={handleChange} style={{ width: '100%', padding: '0.5rem' }} />
            </div>

            <div>
              <label>طريقة الدفع:</label><br />
              <select name="paymentMethod" value={formData.paymentMethod} onChange={handleChange} style={{ width: '100%', padding: '0.5rem' }}>
                <option value="Cash on Delivery">الدفع عند الاستلام</option>
                <option value="Credit Card">بطاقة ائتمان (تجريبي)</option>
              </select>
            </div>

            <button type="submit" style={{ background: '#28a745', color: 'white', padding: '0.75rem', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
              تأكيد الطلب
            </button>
          </form>
        )}
      </div>
    </div>
  );
}