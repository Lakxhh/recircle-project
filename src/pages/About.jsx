import React from 'react';
import { Leaf, Users, Target, ShieldCheck } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <div className="about-page container" style={{padding: '4rem 1.5rem', maxWidth: '1000px', margin: '0 auto'}}>
      
      
      {/* Banner Image */}
      <div style={{width: '100%', height: '350px', marginBottom: '3rem', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.1)'}}>
         <img 
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=40&w=700" 
            alt="Environmental impact team" 
            style={{width: '100%', height: '100%', objectFit: 'cover'}}
         />
      </div>

      {/* Hero Section */}
      <div className="text-center" style={{marginBottom: '5rem'}}>
        <div className="icon-wrapper bg-green-light" style={{margin: '0 auto 2rem'}}>
          <Leaf size={48} color="var(--primary)" />
        </div>
        <h1 style={{fontSize: '3rem', color: 'var(--primary-dark)', marginBottom: '1.5rem'}}>About Circular Thinkers</h1>
        <p className="text-muted" style={{fontSize: '1.25rem', lineHeight: '1.8', maxWidth: '800px', margin: '0 auto'}}>
          We are the creators behind <strong>Recyclink</strong>. Born out of a deep passion for sustainability, we are bridging the gap between everyday consumers, local scrap dealers, and the thriving second-hand marketplace.
        </p>
      </div>

      {/* Our Story Section */}
      <section className="story-section card" style={{padding: '3rem', marginBottom: '5rem'}}>
        <h2 style={{fontSize: '2rem', marginBottom: '1.5rem', color: 'var(--text-color)', borderBottom: '2px solid var(--primary-light)', paddingBottom: '0.5rem'}}>Our Story</h2>
        <div className="text-muted" style={{fontSize: '1.1rem', lineHeight: '1.8'}}>
          <p style={{marginBottom: '1rem'}}>
            The journey of <strong>Circular Thinkers</strong> started on our college campus. As structurally minded students watching heaps of recyclable plastics and salvageable electronics head blindly into landfills, we realized that the core issue wasn't a lack of awareness, but a lack of <em>accessibility</em>.
          </p>
          <p style={{marginBottom: '1rem'}}>
            People inherently want to do the right thing with their waste. Furthermore, local scrap dealers (Bhangarwalas) desperately need consistent streams of materials. Yet, there was no centralized system to connect the two gracefully. 
          </p>
          <p>
            That's when we decided to build <strong>Recyclink</strong>. Our platform doesn't just act as a standard marketplace—it's a dual-purpose engine. It serves as a community hub for people to buy and sell working items to one another, while simultaneously acting as a direct bridge to dispatch pure scrap to local authorized recyclers for instant cash. We're proud to deploy code that makes our cities cleaner and more sustainable.
          </p>
        </div>
      </section>

      {/* The Team Section */}
      <section className="team-section" style={{marginBottom: '4rem'}}>
        <div className="text-center" style={{marginBottom: '3rem'}}>
           <h2 style={{fontSize: '2.5rem', color: 'var(--primary-dark)'}}>Meet The Team</h2>
           <p className="text-muted" style={{fontSize: '1.1rem', marginTop: '0.5rem'}}>The college engineers behind the Recyclink MVP.</p>
        </div>
        
        <div className="team-grid" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem'}}>
          
          {/* Member 1 */}
          <div className="card text-center" style={{padding: '3rem 2rem', transition: 'transform 0.3s ease'}}>
             <div style={{width: '100px', height: '100px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--success))', margin: '0 auto 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '2rem', fontWeight: 'bold'}}>
                LC
             </div>
             <h3 style={{fontSize: '1.5rem', marginBottom: '0.5rem'}}>Laksh Choudhary</h3>
             <div className="badge" style={{background: 'var(--primary-light)', color: 'var(--primary-dark)', padding: '0.4rem 1rem', borderRadius: '20px', display: 'inline-block', marginBottom: '1rem', fontWeight: 600}}>Team Leader</div>
             <p className="text-muted" style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem'}}>
                📞 +91 9784459959
             </p>
          </div>

          {/* Member 2 */}
          <div className="card text-center" style={{padding: '3rem 2rem', transition: 'transform 0.3s ease'}}>
             <div style={{width: '100px', height: '100px', borderRadius: '50%', background: 'linear-gradient(135deg, #3b82f6, #2dd4bf)', margin: '0 auto 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '2rem', fontWeight: 'bold'}}>
                RB
             </div>
             <h3 style={{fontSize: '1.5rem', marginBottom: '0.5rem'}}>Rythm Bhindwal</h3>
             <div className="badge" style={{background: '#dbf9f4', color: '#0d9488', padding: '0.4rem 1rem', borderRadius: '20px', display: 'inline-block', marginBottom: '1rem', fontWeight: 600}}>Lead Developer</div>
             <p className="text-muted" style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem'}}>
                📞 +91 94795 10631
             </p>
          </div>

          {/* Member 3 */}
          <div className="card text-center" style={{padding: '3rem 2rem', transition: 'transform 0.3s ease'}}>
             <div style={{width: '100px', height: '100px', borderRadius: '50%', background: 'linear-gradient(135deg, #f59e0b, #ef4444)', margin: '0 auto 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '2rem', fontWeight: 'bold'}}>
                MK
             </div>
             <h3 style={{fontSize: '1.5rem', marginBottom: '0.5rem'}}>Mohammed Shahid Khan</h3>
             <div className="badge" style={{background: '#fef3c7', color: '#b45309', padding: '0.4rem 1rem', borderRadius: '20px', display: 'inline-block', marginBottom: '1rem', fontWeight: 600}}>Product Architect</div>
             <p className="text-muted" style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem'}}>
                📞 +91 7724036442
             </p>
          </div>

        </div>
      </section>

      {/* Core Values */}
      <section className="bg-light-green card" style={{padding: '4rem 2rem', textAlign: 'center'}}>
        <h2 style={{marginBottom: '2.5rem', color: 'var(--primary-dark)'}}>Our Core Values</h2>
        <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '3rem'}}>
           <div style={{flex: '1 1 200px', maxWidth: '300px'}}>
              <Target size={40} color="var(--primary)" style={{marginBottom: '1rem'}}/>
              <h3 style={{marginBottom: '0.5rem'}}>Zero Waste Strategy</h3>
              <p className="text-muted">Minimizing landfill impact by providing accessible salvage avenues.</p>
           </div>
           <div style={{flex: '1 1 200px', maxWidth: '300px'}}>
              <Users size={40} color="var(--primary)" style={{marginBottom: '1rem'}}/>
              <h3 style={{marginBottom: '0.5rem'}}>Community Driven</h3>
              <p className="text-muted">Connecting people directly to buyers, sellers, and local scrap aggregators.</p>
           </div>
           <div style={{flex: '1 1 200px', maxWidth: '300px'}}>
              <ShieldCheck size={40} color="var(--primary)" style={{marginBottom: '1rem'}}/>
              <h3 style={{marginBottom: '0.5rem'}}>Trust & Security</h3>
              <p className="text-muted">A fully verified ecosystem to safely exchange goods locally.</p>
           </div>
        </div>
      </section>

    </div>
  );
};

export default About;
