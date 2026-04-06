import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { MapPin, ShoppingBag } from 'lucide-react';
import './ProductCard.css';

const ProductCard = ({ product, isBestDeal }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="product-card zomato-style">
      <div className="product-image-container" onClick={() => navigate(`/item/${product.id}`)} style={{cursor: 'pointer'}}>
        <img src={product.image} alt={product.title} className="product-img" loading="lazy" decoding="async" />
        <span className="category-badge">{product.category}</span>
        {isBestDeal && <span className="best-deal-badge">🔥 Best Deal</span>}
        <span className="price-badge">₹{product.price}</span>
      </div>
      
      <div className="product-content">
        <div className="product-info-top">
          <h3 className="product-title" onClick={() => navigate(`/item/${product.id}`)} style={{cursor: 'pointer'}}>{product.title}</h3>
          <p className="product-seller text-muted">Sold by: {product.seller || product.sellerName}</p>
        </div>

        <div className="product-location flex-center" style={{justifyContent: 'flex-start', margin: '0.5rem 0', color: 'var(--text-secondary)', fontSize: '0.9rem'}}>
          <MapPin size={14} style={{marginRight: '0.25rem', color: 'var(--primary)'}}/> 
          <span style={{overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'}}>{product.location || 'Location upon request'}</span>
        </div>
        
        <button 
          className={`btn ${isAdded ? 'btn-success' : 'btn-outline'} add-to-cart-btn`}
          onClick={handleAddToCart}
          style={{width: '100%', marginTop: '0.5rem'}}
        >
          {isAdded ? 'Added to Cart' : <><ShoppingBag size={16} /> Add to Cart</>}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
