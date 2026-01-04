// src/components/cart/CartItem.jsx
import { useState } from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../utils/helpers';

const CartItem = ({ item }) => {
  const { handleUpdateCart, handleRemoveFromCart } = useCart();
  const [quantity, setQuantity] = useState(item.quantity);
  const [isUpdating, setIsUpdating] = useState(false);

  const product = item.productId;

  if (!product) return null;

  const handleQuantityChange = async (newQuantity) => {
    if (newQuantity < 1 || newQuantity > product.stockQuantity) return;
    
    setQuantity(newQuantity);
    setIsUpdating(true);
    await handleUpdateCart(product._id, newQuantity);
    setIsUpdating(false);
  };

  const handleRemove = async () => {
    setIsUpdating(true);
    await handleRemoveFromCart(product._id);
  };

  const primaryImage = product.images?.find(img => img.isPrimary) || product.images?.[0];

  return (
    <div className="flex gap-4 bg-white rounded-lg border border-gray-200 p-3">
      {/* Product Image */}
      <div className="flex-shrink-0">
        <img
          src={primaryImage?.url || '/placeholder-image.jpg'}
          alt={product.name}
          className="w-20 h-20 object-cover rounded-md"
        />
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-medium text-gray-900 truncate">
          {product.name}
        </h3>
        <p className="text-xs text-gray-500 mt-1">
          by {product.artisanId?.brandName}
        </p>
        
        {item.customizationNotes && (
          <p className="text-xs text-gray-600 mt-1 italic">
            Note: {item.customizationNotes}
          </p>
        )}

        <div className="flex items-center justify-between mt-2">
          {/* Quantity Controls */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => handleQuantityChange(quantity - 1)}
              disabled={quantity <= 1 || isUpdating}
              className="p-1 rounded-md bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="text-sm font-medium w-8 text-center">{quantity}</span>
            <button
              onClick={() => handleQuantityChange(quantity + 1)}
              disabled={quantity >= product.stockQuantity || isUpdating}
              className="p-1 rounded-md bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>

          {/* Price */}
          <div className="text-right">
            <p className="text-sm font-semibold text-gray-900">
              {formatPrice(product.price * quantity)}
            </p>
            <p className="text-xs text-gray-500">
              {formatPrice(product.price)} each
            </p>
          </div>
        </div>
      </div>

      {/* Remove Button */}
      <button
        onClick={handleRemove}
        disabled={isUpdating}
        className="text-red-500 hover:text-red-700 disabled:opacity-50 transition"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
};

export default CartItem;
