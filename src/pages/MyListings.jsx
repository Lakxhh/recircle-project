import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../firebase/config';
import { collection, query, where, getDocs, doc, deleteDoc } from 'firebase/firestore';
import { Trash2, PackageSearch } from 'lucide-react';
import { Link } from 'react-router-dom';

const MyListings = () => {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const fetchMyListings = async () => {
      if (!user) return;
      
      try {
        const q = query(
          collection(db, "items"), 
          where("userId", "==", user.uid)
        );
        
        const timeoutPromise = new Promise((_, reject) => 
           setTimeout(() => reject(new Error("Timeout")), 800)
        );
        
        const querySnapshot = await Promise.race([getDocs(q), timeoutPromise]);
        
        if (isMounted) {
            const fetchedItems = querySnapshot.docs.map(doc => ({
              id: doc.id,
              ...doc.data()
            }));
            setItems(fetchedItems);
        }
      } catch (error) {
        console.warn("Network deferred. Check Firebase configuration.");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchMyListings();
    return () => { isMounted = false; };
  }, [user]);

  const handleDelete = async (itemId) => {
    if (!window.confirm("Are you sure you want to permanently delete this listing?")) return;
    
    setDeleteLoading(itemId);
    try {
      await deleteDoc(doc(db, "items", itemId));
      // Instantly remove it from the local feed
      setItems(prevItems => prevItems.filter(item => item.id !== itemId));
    } catch (error) {
      console.error("Error deleting listing: ", error);
      alert("Failed to delete listing.");
    } finally {
      setDeleteLoading(null);
    }
  };

  if (!user) {
    return (
      <div className="container flex-center" style={{padding: '5rem 1rem', flexDirection: 'column'}}>
        <h2>Authentication Required</h2>
        <p className="text-muted" style={{marginTop: '1rem'}}>Please log in to view your listings.</p>
        <Link to="/login" className="btn btn-primary" style={{marginTop: '2rem'}}>Go to Login</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{padding: '4rem 1.5rem'}}>
      <div className="dashboard-header" style={{marginBottom: '3rem'}}>
        <h1 style={{fontSize: '2.5rem', color: 'var(--primary-dark)', marginBottom: '0.5rem'}}>My Listings</h1>
        <p className="text-muted" style={{fontSize: '1.1rem'}}>Manage items you have listed on the marketplace.</p>
      </div>

      {loading ? (
        <div className="flex-center" style={{padding: '4rem 0'}}>
           <div className="loader"></div>
        </div>
      ) : items.length === 0 ? (
        <div className="card text-center" style={{padding: '4rem 2rem', borderStyle: 'dashed', borderWidth: '2px', background: 'transparent'}}>
           <PackageSearch size={64} color="var(--text-light)" style={{marginBottom: '1.5rem'}} />
           <h2 style={{color: 'var(--text-secondary)'}}>You haven't listed anything yet.</h2>
           <p className="text-muted" style={{marginTop: '1rem', marginBottom: '2rem'}}>Items you upload to the Reuse marketplace will appear here.</p>
           <Link to="/reuse" className="btn btn-primary">List Your First Item</Link>
        </div>
      ) : (
        <div className="products-grid zomato-grid">
           {items.map(item => (
             <div key={item.id} className="product-card zomato-style" style={{display: 'flex', flexDirection: 'column'}}>
                <div className="product-image-container">
                  <img src={item.image} alt={item.title} className="product-img" />
                  <span className="category-badge">{item.category}</span>
                  <span className="price-badge">₹{item.price}</span>
                </div>
                
                <div className="product-content" style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
                  <div className="product-info-top" style={{marginBottom: 'auto'}}>
                    <h3 className="product-title" style={{marginBottom: '0.25rem'}}>{item.title}</h3>
                    <p className="text-muted" style={{fontSize: '0.9rem', marginBottom: '1rem'}}>Status: <b style={{color: 'var(--success)'}}>Active</b></p>
                  </div>
                  
                  <div style={{display: 'flex', gap: '0.5rem', marginTop: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem'}}>
                    <Link to={`/item/${item.id}`} className="btn btn-outline" style={{flex: 1, padding: '0.5rem', fontSize: '0.9rem'}}>
                       View Item
                    </Link>
                    <button 
                       className="btn" 
                       style={{background: '#fee2e2', color: '#ef4444', border: '1px solid #fca5a5', flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', padding: '0.5rem'}}
                       onClick={() => handleDelete(item.id)}
                       disabled={deleteLoading === item.id}
                    >
                       {deleteLoading === item.id ? 'Deleting...' : <><Trash2 size={16}/> Delete</>}
                    </button>
                  </div>
                </div>
             </div>
           ))}
        </div>
      )}
    </div>
  );
};

export default MyListings;
