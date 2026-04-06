import { Link } from 'react-router-dom';
import { ShoppingCart, Leaf, Search, User, Menu } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo flex-center">
          <Leaf color="var(--primary)" size={28} />
          <span>Recyclink</span>
        </Link>
        
        <div className="navbar-search">
          <input type="text" placeholder="Search for recycled products..." className="search-input" />
          <button className="search-btn"><Search size={20} /></button>
        </div>

        <div className="navbar-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/recycle" className="nav-link">Recycle</Link>
          <Link to="/reuse" className="nav-link">Reuse</Link>
          
          <Link to="/cart" className="nav-cart flex-center">
            <ShoppingCart size={24} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>

          {user ? (
            <div style={{display: 'flex', alignItems: 'center', gap: '2rem'}}>
              <div style={{display: 'flex', gap: '1rem'}}>
                 <Link to="/my-listings" style={{fontWeight: 'bold', color: 'var(--primary)', textDecoration: 'none'}}>My Listings</Link>
                 <Link to="/my-recycles" style={{fontWeight: 'bold', color: 'var(--success)', textDecoration: 'none'}}>My Recycles</Link>
              </div>
              <button onClick={() => logout()} className="btn btn-outline btn-sm">Log out</button>
            </div>
          ) : (
            <Link to="/login" className="nav-profile flex-center">
              <User size={24} />
            </Link>
          )}
        </div>

        <button className="mobile-menu-btn">
          <Menu size={24} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
