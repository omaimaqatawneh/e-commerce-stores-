import { useState } from 'react';
import { productsData, categories } from '../data/mockData';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { Link } from 'react-router-dom';

export default function Products() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('الكل');
  const [sortOrder, setSortOrder] = useState('default'); 

  const filteredProducts = productsData
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'الكل' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortOrder === 'low-high') return a.price - b.price;
      if (sortOrder === 'high-low') return b.price - a.price;
      return 0;
    });

  return (
    <div>
      <Navbar />
      <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2>جميع المنتجات</h2>

        {/* شريط البحث، الفلتر، والترتيب */}
        <div style={{ display: 'flex', gap: '1rem', margin: '1.5rem 0', flexWrap: 'wrap' }}>
          {/* حقل البحث */}
          <input 
            type="text" 
            placeholder="ابحث عن منتج..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ padding: '0.5rem', flex: '1', minWidth: '200px', borderRadius: '4px', border: '1px solid #ccc' }}
          />

          {/* فلتر التصنيفات */}
          <select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
          >
            <option value="الكل">جميع التصنيفات</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.name}>{cat.name}</option>
            ))}
          </select>

          {/* الترتيب حسب السعر */}
          <select 
            value={sortOrder} 
            onChange={(e) => setSortOrder(e.target.value)}
            style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
          >
            <option value="default">الترتيب الافتراضي</option>
            <option value="low-high">السعر: من الأرخص للأغلى</option>
            <option value="high-low">السعر: من الأغلى للأرخص</option>
          </select>
        </div>

        {/* عرض المنتجات */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' }}>
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <div key={product.id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1rem', background: '#fff', textAlign: 'center' }}>
                <h3>{product.name}</h3>
                <p style={{ color: '#666', fontSize: '0.9rem' }}>{product.description}</p>
                <p style={{ fontWeight: 'bold', color: '#e44d26', margin: '0.5rem 0' }}>{product.price} دولار</p>
                
                {product.stockQuantity > 0 ? (
                  <span style={{ color: 'green', fontSize: '0.85rem' }}>متوفر في المخزون ({product.stockQuantity})</span>
                ) : (
                  <span style={{ color: 'red', fontSize: '0.85rem' }}>غير متوفر حالياً</span>
                )}
                
                <div style={{ marginTop: '1rem' }}>
                  <Link to={`/products/${product.id}`} style={{ background: '#333', color: 'white', padding: '0.4rem 0.8rem', textDecoration: 'none', borderRadius: '4px', fontSize: '0.9rem' }}>
                    عرض التفاصيل
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <p>لا توجد منتجات تطابق بحثك.</p>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}