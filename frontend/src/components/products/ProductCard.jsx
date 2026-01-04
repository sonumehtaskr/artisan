// src/components/products/ProductCard.jsx
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../utils/helpers';
import toast from 'react-hot-toast';

const ProductCard = ({ product }) => {
  const { handleAddToCart } = useCart();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const primaryImage = product.images?.find(img => img.isPrimary) || product.images?.[0];

  const handleAddToCartClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (product.stockQuantity === 0) {
      toast.error('Product is out of stock');
      return;
    }

    setIsLoading(true);
    await handleAddToCart(product._id, 1);
    setIsLoading(false);
  };

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
  };

  return (
    <Link to={`/products/${product._id}`} className="group">
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
        {/* Image Container */}
        <div className="relative overflow-hidden aspect-square">
          <img
            src={primaryImage?.url || '/placeholder-image.jpg'}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          
          {/* Stock Badge */}
          {product.stockQuantity === 0 && (
            <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold">
              Out of Stock
            </div>
          )}

          {/* Wishlist Button */}
          <button
            onClick={handleWishlistClick}
            className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition"
          >
            <Heart
              className={`h-5 w-5 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
            />
          </button>

          {/* Quick Add to Cart */}
          <button
            onClick={handleAddToCartClick}
            disabled={isLoading || product.stockQuantity === 0}
            className="absolute bottom-2 left-2 right-2 bg-primary-600 text-white py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-2 hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="text-sm font-medium">
              {isLoading ? 'Adding...' : 'Add to Cart'}
            </span>
          </button>
        </div>

        {/* Product Info */}
        <div className="p-4">
          {/* Artisan Name */}
          <p className="text-xs text-gray-500 mb-1">
            by {product.artisanId?.brandName || 'Unknown Artisan'}
          </p>

          {/* Product Name */}
          <h3 className="text-sm font-semibold text-gray-900 mb-2 line-clamp-2 min-h-[2.5rem]">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center mb-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${
                    i < Math.floor(product.avgRating || 0)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-gray-600 ml-1">
              ({product.reviewCount || 0})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-primary-600">
              {formatPrice(product.price)}
            </span>
            
            {product.isCustomizable && (
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                Customizable
              </span>
            )}
          </div>

          {/* Production Time */}
          {product.productionTimeDays && (
            <p className="text-xs text-gray-500 mt-2">
              Ships in {product.productionTimeDays} days
            </p>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
