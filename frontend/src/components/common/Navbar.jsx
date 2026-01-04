// src/components/common/Navbar.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Menu, X, ShoppingCart, User, Heart, Search, LogOut, Package } from 'lucide-react';
import { logout } from '../../redux/slices/authSlice';
import { toggleCart, toggleMobileMenu, closeMobileMenu } from '../../redux/slices/uiSlice';
import { useAuth } from '../../hooks/useAuth';
import CartDrawer from '../cart/CartDrawer';

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useAuth();
  const { totalItems } = useSelector((state) => state.cart);
  const { isMobileMenuOpen } = useSelector((state) => state.ui);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${searchQuery}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <>
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="text-2xl font-bold text-primary-600">
                🎨 Artisan
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-gray-700 hover:text-primary-600 transition">
                Home
              </Link>
              <Link to="/products" className="text-gray-700 hover:text-primary-600 transition">
                Products
              </Link>
              <Link to="/artisans" className="text-gray-700 hover:text-primary-600 transition">
                Artisans
              </Link>
            </div>

            {/* Search Bar - Desktop */}
            <form onSubmit={handleSearch} className="hidden md:flex items-center flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search for handcrafted products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              </div>
            </form>

            {/* Right Side Icons */}
            <div className="flex items-center space-x-4">
              {isAuthenticated ? (
                <>
                  <button
                    onClick={() => navigate('/wishlist')}
                    className="hidden md:block text-gray-700 hover:text-primary-600 transition"
                  >
                    <Heart className="h-6 w-6" />
                  </button>
                  
                  <button
                    onClick={() => dispatch(toggleCart())}
                    className="relative text-gray-700 hover:text-primary-600 transition"
                  >
                    <ShoppingCart className="h-6 w-6" />
                    {totalItems > 0 && (
                      <span className="absolute -top-2 -right-2 bg-primary-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                        {totalItems}
                      </span>
                    )}
                  </button>

                  <div className="hidden md:block relative group">
                    <button className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition">
                      <User className="h-6 w-6" />
                      <span className="text-sm font-medium">{user?.fullName?.split(' ')[0]}</span>
                    </button>
                    
                    {/* Dropdown Menu */}
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-200">
                      <Link
                        to="/profile"
                        className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100"
                      >
                        <User className="h-4 w-4 mr-2" />
                        Profile
                      </Link>
                      <Link
                        to="/orders"
                        className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100"
                      >
                        <Package className="h-4 w-4 mr-2" />
                        Orders
                      </Link>
                      <Link
                        to="/wishlist"
                        className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100"
                      >
                        <Heart className="h-4 w-4 mr-2" />
                        Wishlist
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex items-center w-full px-4 py-2 text-gray-700 hover:bg-gray-100"
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        Logout
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <Link to="/login" className="hidden md:block btn btn-secondary">
                    Login
                  </Link>
                  <Link to="/register" className="hidden md:block btn btn-primary">
                    Register
                  </Link>
                </>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => dispatch(toggleMobileMenu())}
                className="md:hidden text-gray-700"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          <form onSubmit={handleSearch} className="md:hidden pb-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
          </form>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-4 space-y-3">
              <Link
                to="/"
                onClick={() => dispatch(closeMobileMenu())}
                className="block text-gray-700 hover:text-primary-600 py-2"
              >
                Home
              </Link>
              <Link
                to="/products"
                onClick={() => dispatch(closeMobileMenu())}
                className="block text-gray-700 hover:text-primary-600 py-2"
              >
                Products
              </Link>
              <Link
                to="/artisans"
                onClick={() => dispatch(closeMobileMenu())}
                className="block text-gray-700 hover:text-primary-600 py-2"
              >
                Artisans
              </Link>

              {isAuthenticated ? (
                <>
                  <Link
                    to="/profile"
                    onClick={() => dispatch(closeMobileMenu())}
                    className="block text-gray-700 hover:text-primary-600 py-2"
                  >
                    Profile
                  </Link>
                  <Link
                    to="/orders"
                    onClick={() => dispatch(closeMobileMenu())}
                    className="block text-gray-700 hover:text-primary-600 py-2"
                  >
                    Orders
                  </Link>
                  <Link
                    to="/wishlist"
                    onClick={() => dispatch(closeMobileMenu())}
                    className="block text-gray-700 hover:text-primary-600 py-2"
                  >
                    Wishlist
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout();
                      dispatch(closeMobileMenu());
                    }}
                    className="block w-full text-left text-gray-700 hover:text-primary-600 py-2"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => dispatch(closeMobileMenu())}
                    className="block btn btn-secondary w-full text-center"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => dispatch(closeMobileMenu())}
                    className="block btn btn-primary w-full text-center"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Cart Drawer */}
      <CartDrawer />
    </>
  );
};

export default Navbar;
