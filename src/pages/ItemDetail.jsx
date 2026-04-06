import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Phone, User, Tag } from 'lucide-react';
import { db } from '../firebase/config';
import { doc, getDoc } from 'firebase/firestore';
import { mockProducts } from '../data/mockData';
import { useCart } from '../contexts/CartContext';
import './ItemDetail.css';

const ItemDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      // 1. Check if the requested ID exists in the local Mock Data
      const foundMock = mockProducts.find(p => p.id === id);
      if (foundMock) {
        setProduct(foundMock);
        setLoading(false);
        return;
      }

      // 2. If not local, scan the Firebase Cloud Firestore Database
      try {
        const docRef = doc(db, "items", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProduct({ id: docSnap.id, ...docSnap.data() });
        } else {
          console.log("No such document!");
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
        <div className="container flex-center" style={{minHeight: '60vh'}}>
           <div className="loader"></div>
        </div>
    );
  }

  if (!product) {
    return (
      <div className="container flex-center" style={{minHeight: '60vh', flexDirection: 'column'}}>
        <h2>Item Not Found</h2>
        <p className="text-muted" style={{margin: '1rem 0 2rem'}}>The item you are looking for does not exist or has been removed.</p>
        <Link to="/shop" className="btn btn-primary">Browse Marketplace</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="container item-detail-page" style={{padding: '3rem 1.5rem'}}>
       <Link to="/shop" className="back-link flex-center">
         <ArrowLeft size={20} /> Back to Marketplace
       </Link>

       <div className="item-detail-grid">
          <div className="item-detail-image-box card border-0">
             <img src={product.image || "https://images.unsplash.com/photo-1549841584-d5d0ce187014?auto=format&fit=crop&q=30&w=250"} alt={product.title} />
          </div>

          <div className="item-detail-content">
             <div className="category-tag"><Tag size={14} style={{marginRight: '0.25rem', display: 'inline', verticalAlign: 'middle'}}/>{product.category}</div>
             <h1 className="item-title">{product.title}</h1>
             <div className="item-price">₹{product.price}</div>

             <div className="seller-box card">
                <h3>Contact Information</h3>
                <div className="seller-info-row">
                   <User size={18} color="var(--primary)" />
                   <span><strong>Seller:</strong> {product.seller || product.sellerName || 'Anonymous User'}</span>
                </div>
                <div className="seller-info-row">
                   <Phone size={18} color="var(--primary)" />
                   <span><strong>Phone:</strong> {product.phone || '+91 9876543210'}</span>
                </div>
                <div className="seller-info-row">
                   <MapPin size={18} color="var(--primary)" />
                   <span><strong>Location:</strong> {product.location || 'Location upon request'}</span>
                </div>
                
                <button className="btn btn-primary" style={{width: '100%', marginTop: '1.25rem', fontSize: '1.1rem'}} onClick={() => alert(`Dialing ${product.seller || product.sellerName} at ${product.phone || '+91 9876543210'}...`)}>
                   Contact Seller
                </button>
             </div>

             <div className="description-box">
                <h3 style={{marginBottom: '0.5rem'}}>Description</h3>
                <p className="text-muted" style={{lineHeight: 1.6}}>{product.description}</p>
             </div>

             <button className={`btn ${isAdded ? 'btn-success' : 'btn-outline'} btn-block`} onClick={handleAddToCart} style={{marginTop: '2.5rem'}}>
                {isAdded ? 'Saved to Cart' : 'Add to Cart Later'}
             </button>
          </div>
       </div>
    </div>
  );
};

export default ItemDetail;
