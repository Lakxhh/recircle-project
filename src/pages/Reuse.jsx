import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Tag, UploadCloud, CheckCircle } from 'lucide-react';
import { db } from '../firebase/config';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useAuth } from '../contexts/AuthContext';
import './Home.css'; 

const Reuse = () => {
    const { user } = useAuth();
    const [view, setView] = useState('menu'); // 'menu', 'sell', 'success'
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        title: '',
        category: '',
        price: '',
        description: '',
        sellerName: '',
        phone: '',
        location: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSellItem = async (e) => {
        e.preventDefault(); 
        setIsSubmitting(true);
        setError('');

        try {
            // Save the item to Firestore Database as per explicit schema requirements
            await addDoc(collection(db, "items"), {
                title: formData.title, // Kept for legacy component map
                name: formData.title,  // Required schema addition
                category: formData.category,
                price: parseFloat(formData.price),
                description: formData.description,
                sellerName: formData.sellerName, // Legacy Component map
                phone: formData.phone,
                location: formData.location,
                sellerDetails: { name: formData.sellerName, phone: formData.phone, location: formData.location }, // Required schema addition
                userId: user?.uid || 'anonymous', // Track owner metadata
                image: "https://images.unsplash.com/photo-1549841584-d5d0ce187014?auto=format&fit=crop&q=30&w=250",
                createdAt: serverTimestamp(),
                status: 'available'
            });

            // Reset Form and Redirect to Success View
            setFormData({
                title: '', category: '', price: '', description: '', sellerName: '', phone: '', location: ''
            });
            setView('success'); 
            window.scrollTo(0, 0);
        } catch (err) {
            console.error("Error adding document: ", err);
            setError('Failed to save the item. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    }

    if (view === 'success') {
         return (
             <div className="container flex-center" style={{padding: '6rem 0', flexDirection: 'column'}}>
                <CheckCircle size={80} color="var(--primary)" style={{marginBottom: '2rem'}} />
                <h2 style={{color: 'var(--primary)', marginBottom: '1rem'}}>Item Successfully Listed!</h2>
                <p className="text-muted" style={{marginTop:'1rem', textAlign:'center', maxWidth:'500px'}}>Your item has been securely saved to our database and is now live in the local community marketplace.</p>
                
                <div style={{marginTop: '3rem', display:'flex', gap:'1rem', flexDirection: 'column', width: '100%', maxWidth: '300px'}}>
                   <Link to="/shop" className="btn btn-primary btn-block flex-center">Go to Marketplace</Link>
                   <button className="btn btn-outline btn-block" onClick={() => setView('sell')}>List Another Item</button>
                </div>
             </div>
         );
    }

    if (view === 'sell') {
        return (
            <div className="container" style={{padding: '3rem 1.5rem', maxWidth: '600px', margin: '0 auto'}}>
                <h1 style={{textAlign: 'center', marginBottom:'0.5rem'}}>Sell an Item</h1>
                <p className="text-muted" style={{textAlign: 'center', marginBottom: '2rem'}}>Provide the details below to list your item in the Reuse database.</p>
                
                {error && <div className="alert-error" style={{color: 'red', textAlign: 'center', marginBottom: '1rem'}}>{error}</div>}

                <form className="card" style={{padding:'2rem'}} onSubmit={handleSellItem}>
                    
                    <div className="form-group" style={{marginBottom: '1.5rem'}}>
                       <label className="form-label" style={{display: 'block', marginBottom: '0.5rem', fontWeight: 600}}>
                          <UploadCloud size={16} style={{display:'inline', marginRight:'0.5rem', verticalAlign:'middle'}}/> 
                          Upload Image
                       </label>
                       <input type="file" className="form-control" style={{width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px dotted #ccc'}} accept="image/*" />
                    </div>

                    <div className="form-group" style={{marginBottom: '1.5rem'}}>
                       <label className="form-label" style={{display: 'block', marginBottom: '0.5rem', fontWeight: 600}}>Product Name</label>
                       <input type="text" name="title" value={formData.title} onChange={handleInputChange} className="form-control" style={{width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #ccc'}} required placeholder="e.g. Vintage Leather Jacket" />
                    </div>
                    
                    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
                        <div className="form-group" style={{marginBottom: '1.5rem'}}>
                           <label className="form-label" style={{display: 'block', marginBottom: '0.5rem', fontWeight: 600}}>Category</label>
                           <select name="category" value={formData.category} onChange={handleInputChange} className="form-control" style={{width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #ccc'}} required>
                              <option value="">Select...</option>
                              <option value="Books">Books</option>
                              <option value="Electronics">Electronics</option>
                              <option value="Furniture">Furniture</option>
                              <option value="Others">Others</option>
                           </select>
                        </div>
                        
                        <div className="form-group" style={{marginBottom: '1.5rem'}}>
                           <label className="form-label" style={{display: 'block', marginBottom: '0.5rem', fontWeight: 600}}>Price (₹)</label>
                           <input type="number" min="0" name="price" value={formData.price} onChange={handleInputChange} className="form-control" style={{width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #ccc'}} required placeholder="1500" />
                        </div>
                    </div>

                    <div className="form-group" style={{marginBottom: '1.5rem'}}>
                       <label className="form-label" style={{display: 'block', marginBottom: '0.5rem', fontWeight: 600}}>Description</label>
                       <textarea name="description" value={formData.description} onChange={handleInputChange} className="form-control" rows={3} style={{width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #ccc', resize: 'vertical'}} required placeholder="Describe the item condition, size, brand, defects, etc..."></textarea>
                    </div>

                    <hr style={{margin: '1.5rem 0', borderColor: '#ccc'}} />
                    <h3 style={{marginBottom: '1rem', fontSize: '1.1rem'}}>Seller Details</h3>

                    <div className="form-group" style={{marginBottom: '1.5rem'}}>
                       <label className="form-label" style={{display: 'block', marginBottom: '0.5rem', fontWeight: 600}}>Your Name</label>
                       <input type="text" name="sellerName" value={formData.sellerName} onChange={handleInputChange} className="form-control" style={{width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #ccc'}} required placeholder="John Doe" />
                    </div>

                    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
                        <div className="form-group" style={{marginBottom: '1.5rem'}}>
                           <label className="form-label" style={{display: 'block', marginBottom: '0.5rem', fontWeight: 600}}>Phone Number</label>
                           <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="form-control" style={{width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #ccc'}} required placeholder="+91 9876543210" />
                        </div>

                        <div className="form-group" style={{marginBottom: '1.5rem'}}>
                           <label className="form-label" style={{display: 'block', marginBottom: '0.5rem', fontWeight: 600}}>Location</label>
                           <input type="text" name="location" value={formData.location} onChange={handleInputChange} className="form-control" style={{width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #ccc'}} required placeholder="City/Locality" />
                        </div>
                    </div>
                    
                    <button type="submit" disabled={isSubmitting} className="btn btn-primary btn-block" style={{marginTop:'0.5rem', width: '100%', opacity: isSubmitting ? 0.7 : 1}}>
                        {isSubmitting ? 'Saving to Database...' : 'Save Item & Publish'}
                    </button>
                    <button type="button" disabled={isSubmitting} className="btn btn-outline btn-block" style={{marginTop:'1rem', width: '100%'}} onClick={() => setView('menu')}>
                        Cancel
                    </button>
                </form>
            </div>
        );
    }

    // Default 'menu' View
    return (
      <div className="container dashboard-home" style={{padding: '5rem 1.5rem', textAlign: 'center'}}>
        <div className="dashboard-header">
          <h1 style={{fontSize: '2.5rem', marginBottom: '0.5rem'}}>Reuse Marketplace</h1>
          <p className="text-muted" style={{fontSize: '1.2rem'}}>Would you like to buy or sell second-hand items today?</p>
        </div>

        <div className="dashboard-cards-grid">
           
           <div onClick={() => setView('sell')} className="dashboard-action-card card" style={{cursor: 'pointer'}}>
             <div className="icon-wrapper bg-green-light"><Tag size={56} color="var(--primary)" /></div>
             <h2>Sell Item</h2>
             <p>List your own gently used items on our marketplace to extend their lifespan.</p>
           </div>
           
           <Link to="/shop" className="dashboard-action-card card">
             <div className="icon-wrapper bg-emerald-light"><ShoppingBag size={56} color="var(--success)" /></div>
             <h2>Buy Item</h2>
             <p>Explore our curated community listings to find high-quality sustainable products.</p>
           </Link>

        </div>
      </div>
    );
};

export default Reuse;
