import Navbar from '../components/common/Navbar';

export default function Home() {
  return (
    <div>
      <Navbar />
      
      {/* Hero Section */}
      <header style={{ textAlign: 'center', padding: '4rem 2rem', background: 'var(--primary-color)', color: '#fff' }}>
        <h1>أهلاً بك في متجرنا الإلكتروني</h1>
        <p>اكتشف أفضل المنتجات العصرية بأفضل الأسعار</p>
        <a href="/products" style={{ display: 'inline-block', marginTop: '1rem', padding: '0.75rem 1.5rem', background: 'var(--secondary-color)', color: '#fff', textDecoration: 'none', borderRadius: 'var(--border-radius)' }}>
          تسوق الآن
        </a>
      </header>

      <main style={{ padding: '2rem' }}>
        <section>
          <h2>التصنيفات الرئيسية</h2>
          <p>قريباً عرض التصنيفات...</p>
        </section>
      </main>
    </div>
  );
}