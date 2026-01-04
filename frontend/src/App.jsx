
// src/App.jsx
import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { getCart } from './redux/slices/cartSlice';
import { useAuth } from './hooks/useAuth';

// Layout
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Artisans from './pages/Artisans';
import ArtisanProfile from './pages/ArtisanProfile';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import OrderTracking from './pages/OrderTracking';
import Profile from './pages/Profile';
import Wishlist from './pages/Wishlist';

// Artisan Pages
// import ArtisanDashboard from './pages/artisan/ArtisanDashboard';
// import ManageProducts from './pages/artisan/ManageProducts';
// import AddProduct from './pages/artisan/AddProduct';
// import EditProduct from './pages/artisan/EditProduct';
import ArtisanOrders from './pages/artisan/ArtisanOrders';
import EditArtisanProfile from './pages/artisan/EditArtisanProfile';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

// Artisan Route Component
const ArtisanRoute = ({ children }) => {
  const { isAuthenticated, isArtisan } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (!isArtisan) {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

// Guest Route Component (for login/register pages)
const GuestRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

function App() {
  const dispatch = useDispatch();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(getCart());
    }
  }, [isAuthenticated, dispatch]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/artisans" element={<Artisans />} />
          <Route path="/artisans/:id" element={<ArtisanProfile />} />

          {/* Guest Routes (only accessible when not logged in) */}
          <Route
            path="/login"
            element={
              <GuestRoute>
                <Login />
              </GuestRoute>
            }
          />
          <Route
            path="/register"
            element={
              <GuestRoute>
                <Register />
              </GuestRoute>
            }
          />

          {/* Protected Routes (only accessible when logged in) */}
          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            }
          />
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders/:id"
            element={
              <ProtectedRoute>
                <OrderTracking />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/wishlist"
            element={
              <ProtectedRoute>
                <Wishlist />
              </ProtectedRoute>
            }
          />

          {/* Artisan Routes (only accessible for artisans) */}
          {/* <Route
            path="/artisan/dashboard"
            element={
              <ArtisanRoute>
                <ArtisanDashboard />
              </ArtisanRoute>
            }
          /> */}
          {/* <Route
            path="/artisan/products"
            element={
              <ArtisanRoute>
                <ManageProducts />
              </ArtisanRoute>
            }
          /> */}
          {/* <Route
            path="/artisan/products/new"
            element={
              <ArtisanRoute>
                <AddProduct />
              </ArtisanRoute>
            }
          /> */}
          {/* <Route
            path="/artisan/products/edit/:id"
            element={
              <ArtisanRoute>
                <EditProduct />
              </ArtisanRoute>
            }
          /> */}
          <Route
            path="/artisan/orders"
            element={
              <ArtisanRoute>
                <ArtisanOrders />
              </ArtisanRoute>
            }
          />
          <Route
            path="/artisan/profile/edit"
            element={
              <ArtisanRoute>
                <EditArtisanProfile />
              </ArtisanRoute>
            }
          />

          {/* 404 Not Found */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

// Simple 404 Component
const NotFound = () => {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-800 mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-8">Page not found</p>
        <a href="/" className="btn btn-primary">
          Go Home
        </a>
      </div>
    </div>
  );
};

export default App;