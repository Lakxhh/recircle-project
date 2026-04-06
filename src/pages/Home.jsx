import { Link } from 'react-router-dom';
import { Recycle, ShoppingBag, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import './Home.css';

const Home = () => {
  const { user } = useAuth();

  if (user) {
    return (
      <div className="container dashboard-home">
        <div className="dashboard-header text-center">
          <h1 style={{fontSize: '2.5rem', marginBottom: '0.5rem'}}>Welcome, {user.displayName || 'Eco-Warrior'}!</h1>
          <p className="text-muted" style={{fontSize: '1.2rem'}}>Pick a path to start making an impact today.</p>
        </div>
        <div className="dashboard-cards-grid">
           <Link to="/recycle" className="dashboard-action-card card">
             <div className="icon-wrapper bg-green-light">
               <Recycle size={56} color="var(--primary)" />
             </div>
             <h2>Recycle to Scrap Dealers</h2>
             <p>Sell your waste (plastic, e-waste, metal) directly to authorized Kabadiwalas / Bhangarwalas for instant cash.</p>
           </Link>
           <Link to="/reuse" className="dashboard-action-card card">
             <div className="icon-wrapper bg-emerald-light">
               <ShoppingBag size={56} color="var(--success)" />
             </div>
             <h2>Buy & Sell Marketplace</h2>
             <p>Explore the marketplace for second-hand items. Buy items or list your own gently used items for sale!</p>
           </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-container">
          <div className="hero-content">
            <h1>Recycle the Past, Sustain the Future.</h1>
            <p className="text-muted">
              Recyclink is your one-stop platform to responsibly recycle waste for rewards, 
              and buy or sell reusable second-hand items.
            </p>
            <div className="hero-actions">
              <Link to="/shop" className="btn btn-primary">
                <ShoppingBag size={20} />
                Explore Marketplace
              </Link>
              <Link to="/recycle" className="btn btn-outline">
                <Recycle size={20} />
                Recycle Waste
              </Link>
            </div>
          </div>
          <div className="hero-image-container">
            <img 
               src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=40&w=700" 
               alt="Recycling Concept" 
               className="hero-image"
               fetchPriority="high"
               rel="preload"
            />
          </div>
        </div>
      </section>

      {/* Featured Categories with Native Images */}
      <section className="container categories-section">
        <h2 className="section-title">Shop by Category</h2>
        <div className="category-grid">
          {[
            { name: 'Electronics', img: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=30&w=250' },
            { name: 'Furniture', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=30&w=250' },
            { name: 'Books', img: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&q=30&w=250' },
            { name: 'Clothing', img: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=30&w=250' }
          ].map(cat => (
             <Link key={cat.name} to={`/shop?category=${cat.name}`} className="category-image-card">
               <img src={cat.img} alt={cat.name} loading="lazy" decoding="async" className="category-native-img" />
               <div className="category-card-overlay">
                 <h3 style={{color: 'white', fontSize: '1.5rem', fontWeight: 'bold', textShadow: '0 2px 4px rgba(0,0,0,0.5)'}}>{cat.name}</h3>
               </div>
             </Link>
          ))}
        </div>
      </section>

      {/* Global Impact Statistics */}
      <section className="impact-section bg-light-green" style={{padding: '5rem 2rem', margin: '4rem 1.5rem', borderRadius: 'var(--radius-xl)'}}>
         <div className="container text-center">
            <h2 style={{color: 'var(--primary-dark)', marginBottom: '3rem', fontSize: '2.5rem'}}>Our Growing Impact</h2>
            <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'space-around', gap: '2rem'}}>
                <div className="impact-stat">
                    <h3 style={{fontSize: '3rem', color: 'var(--primary)', marginBottom: '0.5rem', fontWeight: 800}}>5,200+</h3>
                    <p style={{fontSize: '1.1rem', color: 'var(--text-color)', fontWeight: 600}}>Items Kept from Landfills</p>
                </div>
                <div className="impact-stat">
                    <h3 style={{fontSize: '3rem', color: 'var(--primary)', marginBottom: '0.5rem', fontWeight: 800}}>14.2</h3>
                    <p style={{fontSize: '1.1rem', color: 'var(--text-color)', fontWeight: 600}}>Tons of Carbon Offset</p>
                </div>
                <div className="impact-stat">
                    <h3 style={{fontSize: '3rem', color: 'var(--primary)', marginBottom: '0.5rem', fontWeight: 800}}>3,800+</h3>
                    <p style={{fontSize: '1.1rem', color: 'var(--text-color)', fontWeight: 600}}>Active Community Members</p>
                </div>
            </div>
         </div>
      </section>
      
      {/* CTA Section */}
      <section className="cta-section" style={{marginBottom: '4rem'}}>
         <div className="container flex-center" style={{flexDirection: 'column', textAlign: 'center', padding: '4rem 1rem'}}>
           <h2>Have scrap or working items to sell?</h2>
           <p className="text-muted" style={{maxWidth: '600px', margin: '1rem 0 2rem'}}>
             Don't throw them away! Recycle your bulk plastic & paper to a local Bhangarwala, or list your working phones and clothes instantly on our marketplace.
           </p>
           <Link to="/recycle" className="btn btn-primary">
             Start Recycling <ArrowRight size={20}/>
           </Link>
         </div>
      </section>
    </div>
  );
};

export default Home;
