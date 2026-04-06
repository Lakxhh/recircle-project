import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../firebase/config';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { PackageSearch, Store } from 'lucide-react';
import { Link } from 'react-router-dom';

const MyRecycles = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchMyRecycles = async () => {
      if (!user) return;
      
      try {
        const q = query(
          collection(db, "recycleRequests"), 
          where("userId", "==", user.uid)
        );
        
        const timeoutPromise = new Promise((_, reject) => 
           setTimeout(() => reject(new Error("Timeout")), 800)
        );
        
        const querySnapshot = await Promise.race([getDocs(q), timeoutPromise]);
        
        if (isMounted) {
            const fetchedRequests = querySnapshot.docs.map(doc => ({
              id: doc.id,
              ...doc.data()
            }));
            setRequests(fetchedRequests);
        }
      } catch (error) {
        console.warn("Network deferred. Check Firebase config.");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchMyRecycles();
    return () => { isMounted = false; };
  }, [user]);

  if (!user) {
    return (
      <div className="container flex-center" style={{padding: '5rem 1rem', flexDirection: 'column'}}>
        <h2>Authentication Required</h2>
        <p className="text-muted" style={{marginTop: '1rem'}}>Please log in to view your recycling requests.</p>
        <Link to="/login" className="btn btn-primary" style={{marginTop: '2rem'}}>Go to Login</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{padding: '4rem 1.5rem'}}>
      <div className="dashboard-header" style={{marginBottom: '3rem'}}>
        <h1 style={{fontSize: '2.5rem', color: 'var(--primary-dark)', marginBottom: '0.5rem'}}>My Recycles</h1>
        <p className="text-muted" style={{fontSize: '1.1rem'}}>Track your pending scrap deliveries to local Bhangarwalas.</p>
      </div>

      {loading ? (
        <div className="flex-center" style={{padding: '4rem 0'}}>
           <div className="loader"></div>
        </div>
      ) : requests.length === 0 ? (
        <div className="card text-center" style={{padding: '4rem 2rem', borderStyle: 'dashed', borderWidth: '2px', background: 'transparent'}}>
           <PackageSearch size={64} color="var(--text-light)" style={{marginBottom: '1.5rem'}} />
           <h2 style={{color: 'var(--text-secondary)'}}>No recycle requests found.</h2>
           <p className="text-muted" style={{marginTop: '1rem', marginBottom: '2rem'}}>You haven't scheduled any scrap collection pickups yet.</p>
           <Link to="/recycle" className="btn btn-primary">Find a Local Scrap Dealer</Link>
        </div>
      ) : (
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem'}}>
           {requests.map(req => {
             const payout = req.weight * req.price;
             return (
             <div key={req.id} className="card zomato-style" style={{padding: '2rem', display: 'flex', flexDirection: 'column', height: '100%'}}>
               
               <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem'}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                    <Store size={20} color="var(--primary)" />
                    <h3 style={{fontSize: '1.25rem', color: 'var(--text-color)'}}>{req.selectedShop}</h3>
                  </div>
                  <span style={{background: '#dbf9f4', color: '#0d9488', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontWeight: 600, fontSize: '0.8rem'}}>
                    {req.status}
                  </span>
               </div>
               
               <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem'}}>
                 <span className="text-muted">Waste Type:</span>
                 <span style={{fontWeight: 'bold', textTransform: 'capitalize'}}>{req.wasteType}</span>
               </div>
               
               <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem'}}>
                 <span className="text-muted">Weight Pledge:</span>
                 <span style={{fontWeight: 'bold'}}>{req.weight} kg</span>
               </div>

               <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem'}}>
                 <span className="text-muted">Agreed Rate:</span>
                 <span style={{fontWeight: 'bold'}}>₹{req.price}/kg</span>
               </div>

               <div style={{marginTop: 'auto', paddingTop: '1.5rem', borderTop: '1px dashed var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                  <span style={{fontSize: '1.1rem', color: 'var(--text-secondary)'}}>Earned:</span>
                  <span style={{fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)'}}>₹{payout.toFixed(2)}</span>
               </div>

             </div>
           )})}
        </div>
      )}
    </div>
  );
};

export default MyRecycles;
