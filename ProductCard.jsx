import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1rem', background: 'white', width: '220px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <div style={{ height: '150px', background: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', borderRadius: '4px' }}>
        <span>صورة المنتج</span>
      </div>
      <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{product.name}</h3>
      <p style={{ color: '#28a745', fontWeight: 'bold', marginBottom: '0.5rem' }}>{product.price}</p>
      <Link to={`/products/${product.id}`} style={{ display: 'block', textAlign: 'center', background: '#007bff', color: 'white', padding: '0.5rem', textDecoration: 'none', borderRadius: '4px' }}>
        عرض التفاصيل
      </Link>
    </div>
  );
}