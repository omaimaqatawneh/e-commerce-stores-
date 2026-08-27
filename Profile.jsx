import { useState } from 'react';
import Navbar from '../components/common/Navbar';

export default function Profile() {
  const [user, setUser] = useState({
    name: 'أحمد محمد',
    email: 'ahmed@example.com',
    phone: '0791234567'
  });

  const [isEditing, setIsEditing] = useState(false);
  const [passwords, setPasswords] = useState({ oldPass: '', newPass: '' });

  const [orders] = useState([
    { id: 101, date: '2026-08-20', total: '45 دينار', status: 'تم التسليم' },
    { id: 102, date: '2026-08-22', total: '120 دينار', status: 'قيد الشحن' },
    { id: 103, date: '2026-08-24', total: '30 دينار', status: 'قيد المعالجة' },
    { id: 104, date: '2026-08-25', total: '85 دينار', status: 'تم التسليم' },
    { id: 105, date: '2026-08-26', total: '210 دينار', status: 'قيد المعالجة' }
  ]);

  const handleUserChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setIsEditing(false);
    alert('تم تحديث البيانات بنجاح!');
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (!passwords.oldPass || !passwords.newPass) {
      alert('الرجاء إدخال كلمة المرور القديمة والجديدة!');
      return;
    }
    alert('تم تغيير كلمة المرور بنجاح!');
    setPasswords({ oldPass: '', newPass: '' });
  };

  const handleLogout = () => {
    const confirmLogout = window.confirm('هل أنت متأكد أنك تريد تسجيل الخروج؟');
    if (confirmLogout) {
      alert('تم تسجيل الخروج بنجاح (تجريبي)');
    }
  };

  return (
    <div>
      <Navbar />
      <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
        <h2>حساب المستخدم (Profile)</h2>

        {/* قسم بيانات المستخدم */}
        <div style={{ background: '#f9f9f9', padding: '1.5rem', borderRadius: '8px', marginTop: '1rem', border: '1px solid #ddd' }}>
          <h3>البيانات الشخصية</h3>
          {!isEditing ? (
            <div>
              <p><strong>الاسم:</strong> {user.name}</p>
              <p><strong>البريد الإلكتروني:</strong> {user.email}</p>
              <p><strong>الهاتف:</strong> {user.phone}</p>
              <button onClick={() => setIsEditing(true)} style={{ background: '#007bff', color: 'white', padding: '0.5rem 1rem', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                تعديل البيانات
              </button>
            </div>
          ) : (
            <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
              <div>
                <label>الاسم:</label><br />
                <input type="text" name="name" value={user.name} onChange={handleUserChange} style={{ width: '100%', padding: '0.4rem' }} />
              </div>
              <div>
                <label>الهاتف:</label><br />
                <input type="text" name="phone" value={user.phone} onChange={handleUserChange} style={{ width: '100%', padding: '0.4rem' }} />
              </div>
              <div>
                <button type="submit" style={{ background: '#28a745', color: 'white', padding: '0.5rem 1rem', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '0.5rem' }}>حفظ</button>
                <button type="button" onClick={() => setIsEditing(false)} style={{ background: '#6c757d', color: 'white', padding: '0.5rem 1rem', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>إلغاء</button>
              </div>
            </form>
          )}
        </div>

        {/* قسم تغيير كلمة المرور */}
        <div style={{ background: '#f9f9f9', padding: '1.5rem', borderRadius: '8px', marginTop: '1.5rem', border: '1px solid #ddd' }}>
          <h3>تغيير كلمة المرور</h3>
          <form onSubmit={handlePasswordChange} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
            <input type="password" placeholder="كلمة المرور القديمة" value={passwords.oldPass} onChange={(e) => setPasswords({...passwords, oldPass: e.target.value})} style={{ padding: '0.4rem' }} />
            <input type="password" placeholder="كلمة المرور الجديدة" value={passwords.newPass} onChange={(e) => setPasswords({...passwords, newPass: e.target.value})} style={{ padding: '0.4rem' }} />
            <button type="submit" style={{ background: '#ffc107', padding: '0.5rem 1rem', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>تحديث كلمة المرور</button>
          </form>
        </div>

        {/* عرض الطلبات التجريبية الخمسة */}
        <div style={{ background: '#f9f9f9', padding: '1.5rem', borderRadius: '8px', marginTop: '1.5rem', border: '1px solid #ddd' }}>
          <h3>سجل الطلبات التجريبية</h3>
          <table style={{ width: '100%', marginTop: '1rem', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#eee', textAlign: 'right' }}>
                <th style={{ padding: '8px', border: '1px solid #ddd' }}>رقم الطلب</th>
                <th style={{ padding: '8px', border: '1px solid #ddd' }}>التاريخ</th>
                <th style={{ padding: '8px', border: '1px solid #ddd' }}>المبلغ</th>
                <th style={{ padding: '8px', border: '1px solid #ddd' }}>الحالة</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id}>
                  <td style={{ padding: '8px', border: '1px solid #ddd' }}>#{order.id}</td>
                  <td style={{ padding: '8px', border: '1px solid #ddd' }}>{order.date}</td>
                  <td style={{ padding: '8px', border: '1px solid #ddd' }}>{order.total}</td>
                  <td style={{ padding: '8px', border: '1px solid #ddd' }}>{order.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* زر تسجيل الخروج */}
        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
          <button onClick={handleLogout} style={{ background: '#dc3545', color: 'white', padding: '0.75rem 2rem', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
            تسجيل الخروج
          </button>
        </div>

      </div>
    </div>
  );
}