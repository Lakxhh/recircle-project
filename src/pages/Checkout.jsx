import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { CheckCircle } from 'lucide-react';
import './Checkout.css';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate order placement
    setIsSuccess(true);
    setTimeout(() => {
      clearCart();
      navigate('/');
    }, 3000);
  };

  if (isSuccess) {
    return (
      <div className="container checkout-success flex-center" style={{padding: '6rem 0', flexDirection: 'column'}}>
        <CheckCircle size={80} color="var(--success)" style={{marginBottom: '2rem'}} />
        <h2>Order Placed Successfully!</h2>
        <p className="text-muted" style={{marginTop: '1rem'}}>
          Thank you for reusing products and helping the environment.
        </p>
        <p className="text-muted">You will be redirected to the home page shortly.</p>
      </div>
    );
  }

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="container checkout-page">
      <h1>Checkout</h1>
      <div className="checkout-content">
        <form onSubmit={handleSubmit} className="checkout-form card">
          <h3>Shipping Details</h3>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input type="text" className="form-control" required placeholder="John Doe" />
          </div>
          <div className="form-group">
            <label className="form-label">Address</label>
            <textarea className="form-control" required rows={3} placeholder="123 Eco Street..."></textarea>
          </div>
          <div className="form-group" style={{display: 'flex', gap: '1rem'}}>
            <div style={{flex: 1}}>
              <label className="form-label">City</label>
              <input type="text" className="form-control" required />
            </div>
            <div style={{flex: 1}}>
              <label className="form-label">Zip Code</label>
              <input type="text" className="form-control" required />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input type="tel" className="form-control" required />
          </div>
        </form>

        <div className="checkout-summary card">
          <h3>Order Items</h3>
          <div className="checkout-items">
            {cartItems.map(item => (
              <div key={item.id} className="checkout-item">
                <span>{item.quantity}x {item.title}</span>
                <span>₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <hr />
          <div className="checkout-total">
            <span>Total to Pay (Cash on Delivery)</span>
            <span>₹{cartTotal.toFixed(2)}</span>
          </div>
          <button type="submit" onClick={handleSubmit} className="btn btn-primary btn-block" style={{marginTop: '2rem', width: '100%'}}>
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
