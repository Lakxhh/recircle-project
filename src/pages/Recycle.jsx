import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, MapPin, Store, CheckCircle, Tag, Users } from 'lucide-react';
import { db } from '../firebase/config';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useAuth } from '../contexts/AuthContext';
import './Recycle.css';

const Recycle = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  // We introduce a 'choice' step as the entry point
  const [step, setStep] = useState('choice'); // 'choice', 'form', 'buyers', 'success'
  
  // Track form and buyer data to display on success page
  const [formData, setFormData] = useState({
    type: '',
    weight: '',
    location: ''
  });
  const [buyerData, setBuyerData] = useState({
    name: '',
    pricePerKg: 0
  });

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setStep('buyers');
    window.scrollTo(0, 0);
  };

  const handleSell = async (buyerName, rate) => {
    try {
        await addDoc(collection(db, "recycleRequests"), {
            wasteType: formData.type,
            weight: Number(formData.weight),
            location: formData.location || "Not specified",
            selectedShop: buyerName,
            price: rate,
            status: "Request Sent",
            userId: user?.uid || 'anonymous',
            createdAt: serverTimestamp()
        });
        setBuyerData({ name: buyerName, pricePerKg: rate });
        setStep('success');
        window.scrollTo(0, 0);
    } catch(err) {
        console.error("Failed to save recycleRequest: ", err);
    }
  };

  if (step === 'choice') {
    return (
      <div className="container" style={{padding: '5rem 1.5rem'}}>
        <div className="recycle-header text-center" style={{marginBottom: '4rem'}}>
          <h1 style={{fontSize: '2.5rem', marginBottom: '0.5rem', color: 'var(--primary-dark)'}}>Where do you want to sell?</h1>
          <p className="text-muted" style={{fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto'}}>Select the path that best matches the items you want to dispose of today.</p>
        </div>

        <div style={{display: 'flex', gap: '3rem', justifyContent: 'center', flexWrap: 'wrap'}}>
           
           {/* Option A: Scrap Dealers */}
           <div 
             className="card zomato-style text-center flex-center" 
             style={{flex: '1 1 350px', maxWidth: '450px', padding: '3rem 2rem', cursor: 'pointer', flexDirection: 'column', transition: 'all 0.3s ease'}}
             onClick={() => setStep('form')}
            >
             <div className="icon-wrapper" style={{background: 'rgba(16, 185, 129, 0.1)', padding: '1.5rem', borderRadius: '50%', marginBottom: '1.5rem'}}>
               <Store size={64} color="var(--primary)" />
             </div>
             <h2 style={{marginBottom: '1rem', fontSize: '1.8rem'}}>Sell as Scrap (Recycle)</h2>
             <p className="text-muted" style={{marginBottom: '1.5rem', lineHeight: 1.6}}>
               Have unused plastics, metals, paper, or e-waste? Sell directly to local certified scrap dealers and aggregators for instant cash per kg.
             </p>
             <button className="btn btn-outline" style={{marginTop: 'auto', width: '100%'}}>Choose Recyclers</button>
           </div>

           {/* Option B: Sell to People Marketplace */}
           <div 
             className="card zomato-style text-center flex-center" 
             style={{flex: '1 1 350px', maxWidth: '450px', padding: '3rem 2rem', cursor: 'pointer', flexDirection: 'column', transition: 'all 0.3s ease'}}
             onClick={() => navigate('/reuse')}
            >
             <div className="icon-wrapper" style={{background: 'rgba(59, 130, 246, 0.1)', padding: '1.5rem', borderRadius: '50%', marginBottom: '1.5rem'}}>
               <Users size={64} color="#3b82f6" />
             </div>
             <h2 style={{marginBottom: '1rem', fontSize: '1.8rem'}}>Sell to People</h2>
             <p className="text-muted" style={{marginBottom: '1.5rem', lineHeight: 1.6}}>
               Have working electronics, good clothes, furniture or books? List your items on our community marketplace for everyday people to buy at your requested price.
             </p>
             <button className="btn btn-primary" style={{marginTop: 'auto', width: '100%', background: '#3b82f6', border: 'none'}}>List on Marketplace</button>
           </div>

        </div>
      </div>
    );
  }

  if (step === 'success') {
    const totalPayout = parseFloat(formData.weight || 0) * buyerData.pricePerKg;

    return (
      <div className="container flex-center" style={{padding: '6rem 0', flexDirection: 'column'}}>
        <CheckCircle size={80} color="var(--primary)" style={{marginBottom: '1rem'}} />
        <h2 style={{color: 'var(--primary)', marginBottom: '1rem'}}>Status: Request Sent</h2>
        
        <div className="card" style={{padding: '2.5rem', width: '100%', maxWidth: '500px', margin: '1rem 0'}}>
          <h3 style={{marginBottom: '1.5rem', textAlign: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem'}}>Pickup Confirmation</h3>
          
          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem'}}>
            <span className="text-muted">Waste Type:</span>
            <span style={{fontWeight: 'bold', textTransform: 'capitalize'}}>{formData.type}</span>
          </div>
          
          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem'}}>
            <span className="text-muted">Estimated Weight:</span>
            <span style={{fontWeight: 'bold'}}>{formData.weight} kg</span>
          </div>

          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem'}}>
            <span className="text-muted">Selected Shop:</span>
            <span style={{fontWeight: 'bold'}}>{buyerData.name}</span>
          </div>

          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem'}}>
            <span className="text-muted">Shop Offer Rate:</span>
            <span style={{fontWeight: 'bold', color: 'var(--success)'}}>₹{buyerData.pricePerKg} / kg</span>
          </div>

          <div style={{display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)'}}>
            <span style={{fontSize: '1.2rem', fontWeight: 'bold'}}>Total Value:</span>
            <span style={{fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)'}}>₹{totalPayout.toFixed(2)}</span>
          </div>
        </div>

        <p className="text-muted" style={{marginTop: '1rem', textAlign: 'center', maxWidth: '500px'}}>
          The shop ({buyerData.name}) will contact you shortly to coordinate the pickup and make the payment!
        </p>
        
        <button className="btn btn-outline" style={{marginTop: '2rem'}} onClick={() => {
          setFormData({type:'', weight:''});
          setStep('choice');
        }}>
          Back to Options
        </button>
      </div>
    );
  }

  if (step === 'buyers') {
    return (
      <div className="container recycle-page">
        <div className="recycle-header">
          <h1>Select a Scrap Dealer</h1>
          <p className="text-muted">Based on your location and {formData.weight}kg of {formData.type || 'waste'}, here are 4 local certified aggregators.</p>
        </div>
        
        <div className="buyers-grid">
          {/* Buyer 1 */}
          <div className="buyer-card card">
            <div className="buyer-header">
              <Store size={24} color="var(--primary)" />
              <h3>Green Earth Scrap</h3>
            </div>
            <div className="buyer-price">₹12/kg</div>
            <p className="text-muted">Distance: 1.2 km away</p>
            <button className="btn btn-primary" style={{marginTop: '1rem', width: '100%'}} onClick={() => handleSell("Green Earth Scrap", 12)}>
              Sell Here
            </button>
          </div>

          {/* Buyer 2 */}
          <div className="buyer-card card">
            <div className="buyer-header">
              <Store size={24} color="var(--primary)" />
              <h3>Sharma Trading Co.</h3>
            </div>
            <div className="buyer-price">₹10/kg</div>
            <p className="text-muted">Distance: 3.5 km away</p>
            <button className="btn btn-primary" style={{marginTop: '1rem', width: '100%'}} onClick={() => handleSell("Sharma Trading Co.", 10)}>
              Sell Here
            </button>
          </div>

          {/* Buyer 3 */}
          <div className="buyer-card card">
            <div className="buyer-header">
              <Store size={24} color="var(--primary)" />
              <h3>Eco Traders Hub</h3>
            </div>
            <div className="buyer-price">₹11/kg</div>
            <p className="text-muted">Distance: 4.0 km away</p>
            <button className="btn btn-primary" style={{marginTop: '1rem', width: '100%'}} onClick={() => handleSell("Eco Traders Hub", 11)}>
              Sell Here
            </button>
          </div>

          {/* Buyer 4 */}
          <div className="buyer-card card">
            <div className="buyer-header">
              <Store size={24} color="var(--primary)" />
              <h3>City Waste Management</h3>
            </div>
            <div className="buyer-price">₹9/kg</div>
            <p className="text-muted">Distance: 5.2 km away</p>
            <button className="btn btn-primary" style={{marginTop: '1rem', width: '100%'}} onClick={() => handleSell("City Waste Management", 9)}>
              Sell Here
            </button>
          </div>
        </div>
        <div style={{textAlign: 'center', marginTop: '3rem'}}>
           <button className="btn btn-outline" onClick={() => setStep('form')}>Cancel & Go Back</button>
        </div>
      </div>
    );
  }

  // Fallback to step === 'form'
  return (
    <div className="container recycle-page">
      <div className="recycle-header">
        <h1>Sell as Scrap</h1>
        <p className="text-muted">Turn your plastic, paper, and metal into instant cash directly from local aggregators.</p>
      </div>

      <div className="recycle-content">
        <form className="recycle-form card" onSubmit={handleFormSubmit}>
          
          <div className="form-group">
            <label className="form-label">Waste Type</label>
            <select 
               className="form-control" 
               required
               value={formData.type}
               onChange={(e) => setFormData({...formData, type: e.target.value})}
            >
              <option value="">Select waste category...</option>
              <option value="plastic">Plastic</option>
              <option value="metal">Metal</option>
              <option value="paper">Paper</option>
              <option value="ewaste">Electronic Waste</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Total Weight (kg)</label>
            <div style={{display: 'flex', gap: '1rem', alignItems: 'center'}}>
              <input 
                 type="number" 
                 min="1" 
                 step="0.5" 
                 className="form-control" 
                 placeholder="e.g. 5" 
                 required 
                 value={formData.weight}
                 onChange={(e) => setFormData({...formData, weight: e.target.value})}
              />
              <span style={{fontWeight: 600, color: 'var(--text-secondary)'}}>kg</span>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label"><MapPin size={16} style={{marginRight: '0.5rem', display: 'inline', verticalAlign: 'middle'}}/> Target Pickup Location</label>
            <input type="text" className="form-control" required placeholder="Enter your full address or locality..." value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} />
          </div>

          <button type="submit" className="btn btn-primary" style={{width: '100%', marginTop: '1.5rem'}}>
            Find Buyers
          </button>
          <button type="button" className="btn btn-outline" style={{width: '100%', marginTop: '1rem'}} onClick={() => setStep('choice')}>
            Change Category
          </button>
        </form>

        <div className="recycle-info">
          <div className="info-card card">
            <h3>How recycling works</h3>
            <ol className="steps-list">
              <li>
                <strong>1. Tell us what you have</strong>
                <p>Select the material and estimate the amount.</p>
              </li>
              <li>
                <strong>2. Enter pickup details</strong>
                <p>Provide a location and time that works for you.</p>
              </li>
              <li>
                <strong>3. Choose a buyer</strong>
                <p>Browse local scrap dealers and their live rates to get the best deal.</p>
              </li>
              <li>
                <strong>4. Get Paid Instantly!</strong>
                <p>Receive cash or UPI correctly from the vendor upon successful pickup.</p>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Recycle;
