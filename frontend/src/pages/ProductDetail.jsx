// src/pages/ProductDetail.jsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getProduct, clearProduct } from '../redux/slices/productSlice';
import { useCart } from '../hooks/useCart';
import { Star, Heart, ShoppingCart, Package, Truck, Shield } from 'lucide-react';
import Loader from '../components/common/Loader';
import ProductReviews from '../components/review/ProductReviews';
import { formatPrice } from '../utils/helpers';
import toast from 'react-hot-toast';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { product, isLoading } = useSelector((state) => state.products);
  const { handleAddToCart } = useCart();
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [customizationNotes, setCustomizationNotes] = useState('');

  useEffect(() => {
    dispatch(getProduct(id));
    return () => {
      dispatch(clearProduct());
    };
  }, [id, dispatch]);

  useEffect(() => {
    if (product?.images) {
      const primaryIndex = product.images.findIndex(img => img.isPrimary);
      if (primaryIndex !== -1) {
        setSelectedImage(primaryIndex);
      }
    }
  }, [product]);

  const handleAddToCartClick = async () => {
    await handleAddToCart(product._id, quantity, customizationNotes);
    setQuantity(1);
    setCustomizationNotes('');
  };

  if (isLoading) {
    return <Loader fullScreen />;
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h2>
          <button onClick={() => navigate('/products')} className="btn btn-primary">
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 p-6">
            {/* Images */}
            <div>
              <div className="aspect-square rounded-lg overflow-hidden mb-4">
                <img
                  src={product.images?.[selectedImage]?.url || '/placeholder-image.jpg'}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {product.images?.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`aspect-square rounded-md overflow-hidden border-2 ${
                        selectedImage === index
                          ? 'border-primary-600'
                          : 'border-transparent'
                      }`}
                    >
                      <img
                        src={image.url}
                        alt={`${product.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-4">
                <p className="text-sm text-gray-500 mb-2">
                  by {product.artisanId?.brandName}
                </p>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {product.name}
                </h1>
                
                {/* Rating */}
                <div className="flex items-center mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < Math.floor(product.avgRating || 0)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-gray-600">
                    {product.avgRating?.toFixed(1)} ({product.reviewCount} reviews)
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center mb-6">
                  <span className="text-4xl font-bold text-primary-600">
                    {formatPrice(product.price)}
                  </span>
                  {product.isCustomizable && (
                    <span className="ml-4 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                      Customizable
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="text-gray-700 mb-6">{product.description}</p>

                {/* Craft Story */}
                {product.craftStory && (
                  <div className="bg-primary-50 rounded-lg p-4 mb-6">
                    <h3 className="font-semibold text-gray-900 mb-2">Craft Story</h3>
                    <p className="text-gray-700 text-sm">{product.craftStory}</p>
                  </div>
                )}

                {/* Specifications */}
                {product.specifications && (
                  <div className="mb-6">
                    <h3 className="font-semibold text-gray-900 mb-2">Specifications</h3>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      {product.specifications.primaryMaterial && (
                        <div>
                          <span className="text-gray-600">Material: </span>
                          <span className="text-gray-900">
                            {product.specifications.primaryMaterial}
                          </span>
                        </div>
                      )}
                      {product.specifications.dimensions && (
                        <div>
                          <span className="text-gray-600">Dimensions: </span>
                          <span className="text-gray-900">
                            {product.specifications.dimensions}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Quantity & Customization */}
                <div className="mb-6 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Quantity
                    </label>
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="btn btn-secondary"
                      >
                        -
                      </button>
                      <span className="text-xl font-semibold">{quantity}</span>
                      <button
                        onClick={() => setQuantity(Math.min(product.stockQuantity, quantity + 1))}
                        className="btn btn-secondary"
                        disabled={quantity >= product.stockQuantity}
                      >
                        +
                      </button>
                      <span className="text-sm text-gray-500">
                        ({product.stockQuantity} available)
                      </span>
                    </div>
                  </div>

                  {product.isCustomizable && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Customization Notes (Optional)
                      </label>
                      <textarea
                        value={customizationNotes}
                        onChange={(e) => setCustomizationNotes(e.target.value)}
                        className="input"
                        rows={3}
                        placeholder="Tell the artisan about your customization preferences..."
                      />
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 mb-6">
                  <button
                    onClick={handleAddToCartClick}
                    disabled={product.stockQuantity === 0}
                    className="flex-1 btn btn-primary disabled:opacity-50 flex items-center justify-center"
                  >
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    Add to Cart
                  </button>
                  <button className="btn btn-secondary">
                    <Heart className="h-5 w-5" />
                  </button>
                </div>

                {/* Features */}
                <div className="grid grid-cols-3 gap-4 text-center text-sm">
                  <div className="flex flex-col items-center">
                    <Package className="h-6 w-6 text-primary-600 mb-1" />
                    <span className="text-gray-700">
                      {product.productionTimeDays} days
                    </span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Truck className="h-6 w-6 text-primary-600 mb-1" />
                    <span className="text-gray-700">Fast Delivery</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Shield className="h-6 w-6 text-primary-600 mb-1" />
                    <span className="text-gray-700">Quality Assured</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-8">
          <ProductReviews
            productId={product._id}
            productRating={product.avgRating}
            reviewCount={product.reviewCount}
          />
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
