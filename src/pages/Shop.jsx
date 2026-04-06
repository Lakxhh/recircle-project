import { useState, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import ProductCard from '../components/ecommerce/ProductCard';
import { mockProducts, categories } from '../data/mockData';
import { db } from '../firebase/config';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { Search } from 'lucide-react';
import './Shop.css';

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [dbProducts, setDbProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const category = params.get('category');
    if (category && categories.includes(category)) {
      setActiveCategory(category);
    }
  }, [location]);

  // Fetch from Firebase
  useEffect(() => {
    let isMounted = true;
    const fetchProducts = async () => {
      try {
        const q = query(collection(db, "items"), orderBy("createdAt", "desc"));
        
        // Timeout mechanism to ensure lighting fast load falling back to mockData
        const timeoutPromise = new Promise((_, reject) => 
           setTimeout(() => reject(new Error("Timeout")), 800)
        );
        
        const querySnapshot = await Promise.race([getDocs(q), timeoutPromise]);
        
        if (isMounted) {
            const fetchedItems = querySnapshot.docs.map(doc => ({
              id: doc.id,
              ...doc.data()
            }));
            setDbProducts(fetchedItems);
        }
      } catch(error) {
        console.warn("Network deferred. Using local mock data.");
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    fetchProducts();
    return () => { isMounted = false; };
  }, []);

  // Combine Mock Data & Firebase Real Data, then filter based on Category & Search
  const filteredProducts = useMemo(() => {
    const allProducts = [...dbProducts, ...mockProducts];
    
    return allProducts.filter(p => {
      // 1. Filter by Category
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
      
      // 2. Filter by Search Query
      const lowerQuery = searchQuery.toLowerCase();
      const matchesSearch = p.title?.toLowerCase().includes(lowerQuery) || 
                            p.description?.toLowerCase().includes(lowerQuery) ||
                            p.location?.toLowerCase().includes(lowerQuery);
      
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery, dbProducts]);

  // Determine the lowest price to flag as 'Best Deal' dynamically
  const lowestPrice = useMemo(() => {
    if (filteredProducts.length <= 1) return null; // Avoid tagging if it's the only product
    return Math.min(...filteredProducts.map(p => Number(p.price) || 0));
  }, [filteredProducts]);

  return (
    <div className="shop-page container">
      <div className="shop-header text-center" style={{padding: '2rem 1rem'}}>
        <h1 style={{fontSize: '2.5rem', marginBottom: '0.5rem', color: 'var(--primary-dark)'}}>Reuse Marketplace</h1>
        <p className="text-muted" style={{fontSize: '1.1rem'}}>Find second-hand treasures locally and give them a new life.</p>
      </div>

      <div className="search-container" style={{maxWidth: '600px', margin: '0 auto 2rem auto', position: 'relative'}}>
         <Search size={20} color="var(--text-light)" style={{position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)'}} />
         <input 
            type="text" 
            placeholder="Search by product name, description, or location..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="form-control"
            style={{width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '50px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)'}}
         />
      </div>

      <div className="category-scroll-wrapper">
        <div className="category-filters zoom-scroll">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn-pill ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
          <div className="flex-center" style={{padding: '4rem 0'}}>
             <div className="loader"></div>
          </div>
      ) : (
          <>
            <div className="products-grid zomato-grid">
              {filteredProducts.map(product => (
                <ProductCard 
                   key={product.id} 
                   product={product} 
                   isBestDeal={Number(product.price) === lowestPrice} 
                />
              ))}
            </div>
            
            {filteredProducts.length === 0 && (
              <div className="empty-state text-center" style={{padding: '4rem 1rem', background: 'var(--surface)', borderRadius: '12px', marginTop: '2rem'}}>
                 <h3 style={{marginBottom: '1rem'}}>No products found.</h3>
                 <p className="text-muted" style={{marginBottom: '2rem'}}>Adjust your search or category filters.</p>
                 <button className="btn btn-primary" onClick={() => {setActiveCategory('All'); setSearchQuery('');}}>Clear Filters</button>
              </div>
            )}
          </>
      )}
    </div>
  );
};

export default Shop;
