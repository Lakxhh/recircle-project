import { Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <div className="flex-center logo">
            <Leaf color="var(--primary)" size={24} />
            <span>Recyclink</span>
          </div>
          <p className="text-muted">An eco-friendly marketplace to recycle waste and reuse items sustainably.</p>
        </div>
        
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/shop">Shop Reuseables</Link></li>
            <li><Link to="/recycle">Recycle Your Waste</Link></li>
            <li><Link to="/about">About Us</Link></li>
          </ul>
        </div>
        
        <div className="footer-links">
          <h3>Customer Service</h3>
          <ul>
            <li><a href="/faq">FAQ</a></li>
            <li><a href="/shipping">Shipping Policy</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Recyclink. A college project MVP.</p>
      </div>
    </footer>
  );
};

export default Footer;
