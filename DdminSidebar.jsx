export default function AdminSidebar({ activeTab, setActiveTab }) {
  return (
    <div style={{ width: '250px', background: '#343a40', color: 'white', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', minHeight: '100vh' }}>
      <h3>إدارة المتجر</h3>
      <button
        onClick={() => setActiveTab('stats')}
        style={{ background: activeTab === 'stats' ? '#007bff' : 'transparent', color: 'white', border: 'none', padding: '0.75Rem', textAlign: 'right', cursor: 'pointer', borderRadius: '4px' }}
      >
        📊 الإحصائيات
      </button>
      <button
        onClick={() => setActiveTab('products')}
        style={{ background: activeTab === 'products' ? '#007bff' : 'transparent', color: 'white', border: 'none', padding: '0.75rem', textAlign: 'right', cursor: 'pointer', borderRadius: '4px' }}
      >
        📦 إدارة المنتجات
      </button>
      <button
        onClick={() => setActiveTab('orders')}
        style={{ background: activeTab === 'orders' ? '#007bff' : 'transparent', color: 'white', border: 'none', padding: '0.75rem', textAlign: 'right', cursor: 'pointer', borderRadius: '4px' }}
      >
        🛍️ إدارة الطلبات
      </button>
    </div>
  );
}