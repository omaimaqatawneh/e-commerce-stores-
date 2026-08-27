import { useState } from 'react';
import Navbar from '../components/common/Navbar';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('stats');

  const stats = {
    usersCount: 154,
    productsCount: 12,
    ordersCount: 48,
    totalSales: '3,450 دينار'
  };

  const [products, setProducts] = useState([
    { id: 1, name: 'قميص رجالي أنيق', price: '25 دينار', category: 'ملابس', active: true },
    { id: 2, name: 'حذاء رياضي مريح', price: '45 دينار', category: 'أحذية', active: true },
    { id: 3, name: 'ساعة يد كلاسيكية', price: '60 دينار', category: 'إكسسوارات', active: false }
  ]);

  const [newProduct, setNewProduct] = useState({ name: '', price: '', category: '' });

  const [orders, setOrders] = useState([
    { id: 101, customer: 'أحمد محمد', total: '45 دينار', status: 'قيد المعالجة' },
    { id: 102, customer: 'سارة خالد', total: '120 دينار', status: 'تم الشحن' }
  ]);

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price || !newProduct.category) {
      alert('الرجاء تعبئة جميع بيانات المنتج!');
      return;
    }
    const productItem = {
      id: Date.now(),
      ...newProduct,
      active: true
    };
    setProducts([...products, productItem]);
    setNewProduct({ name: '', price: '', category: '' });
    alert('تم إضافة المنتج بنجاح!');
  };

  const toggleProductStatus = (id) => {
    const confirmToggle = window.confirm('هل أنت متأكد من تغيير حالة هذا المنتج؟');
    if (confirmToggle) {
      setProducts(products.map(p => p.id === id ? { ...p, active: !p.active } : p));
    }
  };

  const updateOrderStatus = (id, newStatus) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
  };

  return (
    <div>
      <Navbar />
      <div style={{ display: 'flex', minHeight: '80vh', background: '#f4f6f9' }}>
        
        {/* Sidebar خاص بالأدمن */}
        <div style={{ width: '250px', background: '#343a40', color: 'white', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h3>لوحة التحكم</h3>
          <button onClick={() => setActiveTab('stats')} style={{ background: activeTab === 'stats' ? '#007bff' : 'transparent', color: 'white', border: 'none', padding: '0.75rem', textAlign: 'right', cursor: 'pointer', borderRadius: '4px' }}>📊 الإحصائيات</button>
          <button onClick={() => setActiveTab('products')} style={{ background: activeTab === 'products' ? '#007bff' : 'transparent', color: 'white', border: 'none', padding: '0.75rem', textAlign: 'right', cursor: 'pointer', borderRadius: '4px' }}>📦 إدارة المنتجات</button>
          <button onClick={() => setActiveTab('orders')} style={{ background: activeTab === 'orders' ? '#007bff' : 'transparent', color: 'white', border: 'none', padding: '0.75rem', textAlign: 'right', cursor: 'pointer', borderRadius: '4px' }}>🛍️ إدارة الطلبات</button>
        </div>

        {/* محتوى اللوحة الرئيسي */}
        <div style={{ flex: 1, padding: '2rem' }}>
          
          {/* تبويب الإحصائيات */}
          {activeTab === 'stats' && (
            <div>
              <h2>الإحصائيات العامة</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1.5rem' }}>
                <div style={{ background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                  <h4>المستخدمون</h4>
                  <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#007bff' }}>{stats.usersCount}</p>
                </div>
                <div style={{ background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                  <h4>المنتجات</h4>
                  <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#28a745' }}>{products.length}</p>
                </div>
                <div style={{ background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                  <h4>الطلبات</h4>
                  <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#ffc107' }}>{stats.ordersCount}</p>
                </div>
                <div style={{ background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                  <h4>إجمالي المبيعات</h4>
                  <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#dc3545' }}>{stats.totalSales}</p>
                </div>
              </div>
            </div>
          )}

          {/* تبويب إدارة المنتجات */}
          {activeTab === 'products' && (
            <div>
              <h2>إدارة المنتجات</h2>
              
              {/* نموذج إضافة منتج */}
              <form onSubmit={handleAddProduct} style={{ background: 'white', padding: '1.5rem', borderRadius: '8px', marginTop: '1rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <input type="text" placeholder="اسم المنتج" value={newProduct.name} onChange={(e) => setNewProduct({...newProduct, name: e.target.value})} style={{ padding: '0.5rem', flex: '1' }} />
                <input type="text" placeholder="السعر" value={newProduct.price} onChange={(e) => setNewProduct({...newProduct, price: e.target.value})} style={{ padding: '0.5rem', flex: '1' }} />
                <input type="text" placeholder="التصنيف" value={newProduct.category} onChange={(e) => setNewProduct({...newProduct, category: e.target.value})} style={{ padding: '0.5rem', flex: '1' }} />
                <button type="submit" style={{ background: '#28a745', color: 'white', border: 'none', padding: '0.5rem 1.5rem', borderRadius: '4px', cursor: 'pointer' }}>إضافة منتج</button>
              </form>

              {/* جدول المنتجات */}
              <table style={{ width: '100%', background: 'white', marginTop: '1.5rem', borderCollapse: 'collapse', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <thead>
                  <tr style={{ background: '#eee', textAlign: 'right' }}>
                    <th style={{ padding: '10px' }}>اسم المنتج</th>
                    <th style={{ padding: '10px' }}>السعر</th>
                    <th style={{ padding: '10px' }}>التصنيف</th>
                    <th style={{ padding: '10px' }}>الحالة</th>
                    <th style={{ padding: '10px' }}>الإجراء</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map(p => (
                    <tr key={p.id} style={{ borderBottom: '1px solid #eee' }}>
                      <td style={{ padding: '10px' }}>{p.name}</td>
                      <td style={{ padding: '10px' }}>{p.price}</td>
                      <td style={{ padding: '10px' }}>{p.category}</td>
                      <td style={{ padding: '10px' }}>{p.active ? '🟢 مفعل' : '🔴 معطل'}</td>
                      <td style={{ padding: '10px' }}>
                        <button onClick={() => toggleProductStatus(p.id)} style={{ background: p.active ? '#ffc107' : '#28a745', border: 'none', padding: '0.3rem 0.8rem', borderRadius: '4px', cursor: 'pointer', color: 'white' }}>
                          {p.active ? 'تعطيل' : 'تفعيل'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* تبويب إدارة الطلبات */}
          {activeTab === 'orders' && (
            <div>
              <h2>إدارة الطلبات</h2>
              <table style={{ width: '100%', background: 'white', marginTop: '1.5rem', borderCollapse: 'collapse', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <thead>
                  <tr style={{ background: '#eee', textAlign: 'right' }}>
                    <th style={{ padding: '10px' }}>رقم الطلب</th>
                    <th style={{ padding: '10px' }}>العميل</th>
                    <th style={{ padding: '10px' }}>المبلغ</th>
                    <th style={{ padding: '10px' }}>الحالة</th>
                    <th style={{ padding: '10px' }}>تغيير الحالة</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.orderList || orders.map(o => (
                    <tr key={o.id} style={{ borderBottom: '1px solid #eee' }}>
                      <td style={{ padding: '10px' }}>#{o.id}</td>
                      <td style={{ padding: '10px' }}>{o.customer}</td>
                      <td style={{ padding: '10px' }}>{o.total}</td>
                      <td style={{ padding: '10px' }}>{o.status}</td>
                    <td style={{ padding: '10px' }}>
                        <select value={o.status} onChange={(e) => updateOrderStatus(o.id, e.target.value)} style={{ padding: '0.3rem' }}>
                          <option value="قيد المعالجة">قيد المعالجة</option>
                          <option value="تم الشحن">تم الشحن</option>
                          <option value="تم التسليم">تم التسليم</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}