
// src/components/cart/CartSummary.jsx
import { formatPrice } from '../../utils/helpers';

const CartSummary = ({ subtotal, shippingCost = 0, tax = 0, total, onCheckout, isLoading }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
      <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
      
      <div className="space-y-3 mb-4">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        
        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>
          <span>{shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}</span>
        </div>
        
        <div className="flex justify-between text-gray-600">
          <span>Tax (18% GST)</span>
          <span>{formatPrice(tax)}</span>
        </div>
        
        {subtotal > 0 && subtotal < 500 && (
          <div className="text-xs text-gray-500 bg-yellow-50 p-2 rounded">
            Add {formatPrice(500 - subtotal)} more for FREE shipping
          </div>
        )}
      </div>
      
      <div className="border-t border-gray-200 pt-4 mb-6">
        <div className="flex justify-between text-lg font-semibold">
          <span>Total</span>
          <span className="text-primary-600">{formatPrice(total)}</span>
        </div>
      </div>
      
      <button
        onClick={onCheckout}
        disabled={isLoading || subtotal === 0}
        className="w-full btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? 'Processing...' : 'Proceed to Checkout'}
      </button>
      
      <p className="text-xs text-gray-500 text-center mt-4">
        Secure checkout • Safe payment • Easy returns
      </p>
    </div>
  );
};

export default CartSummary;