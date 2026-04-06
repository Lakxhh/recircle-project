import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Leaf } from 'lucide-react';
import './Auth.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Failed to login. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page flex-center container">
      <div className="auth-card card">
        <div className="auth-header flex-center" style={{flexDirection: 'column', marginBottom: '2rem'}}>
          <Leaf color="var(--primary)" size={48} />
          <h2>Welcome Back</h2>
          <p className="text-muted">Login to Recyclink</p>
        </div>

        {error && <div className="alert-error" style={{color: 'red', marginBottom: '1rem', textAlign: 'center'}}>{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label className="form-label">Email</label>
            <input 
              type="email" 
              className="form-control" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com" 
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input 
              type="password" 
              className="form-control" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
            />
          </div>
          <button disabled={loading} type="submit" className="btn btn-primary" style={{width: '100%', marginTop: '1rem'}}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="auth-footer text-center" style={{marginTop: '2rem'}}>
          <p className="text-muted">
            Don't have an account? <Link to="/register" style={{color: 'var(--primary)', fontWeight: 'bold'}}>Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
