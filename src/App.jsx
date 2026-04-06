import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
const Home = lazy(() => import('./pages/Home'));
const Shop = lazy(() => import('./pages/Shop'));
const Cart = lazy(() => import('./pages/Cart'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Recycle = lazy(() => import('./pages/Recycle'));
const Reuse = lazy(() => import('./pages/Reuse'));
const ItemDetail = lazy(() => import('./pages/ItemDetail'));
const Login = lazy(() => import('./pages/Auth/Login'));
const Register = lazy(() => import('./pages/Auth/Register'));
const About = lazy(() => import('./pages/About'));
const MyListings = lazy(() => import('./pages/MyListings'));
const MyRecycles = lazy(() => import('./pages/MyRecycles'));

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Navbar />
            <main style={{ flex: 1 }}>
              <Suspense fallback={<div className="flex-center" style={{padding: '5rem'}}><div className="loader"></div></div>}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/shop" element={<Shop />} />
                  <Route path="/item/:id" element={<ItemDetail />} />
                  <Route path="/my-listings" element={<MyListings />} />
                  <Route path="/my-recycles" element={<MyRecycles />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/reuse" element={<Reuse />} />
                  <Route path="/recycle" element={<Recycle />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
