import { Link } from 'react-router-dom';

export default function CategoryCard({ category }) {
  return (
    <Link to={`/products?category=${category.name}`} style={{ textDecoration: 'none' }}>
      <div style={{ background: '#f8f9fa', border: '1px solid #dee2e6', borderRadius: '8px', padding: '1.5rem', textAlign: 'center', cursor: 'pointer', transition: '0.3s' }}>
        <h4 style={{ color: '#333', margin: 0 }}>{category.name}</h4>
      </div>
    </Link>
  );
}