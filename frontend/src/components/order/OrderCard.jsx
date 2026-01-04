
// src/components/order/OrderCard.jsx
import { Link } from 'react-router-dom';
import { Package, Eye, Calendar } from 'lucide-react';
import { formatPrice, formatDate } from '../../utils/helpers';
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from '../../utils/constants';

const OrderCard = ({ order }) => {
  // Get primary image of first item
  const firstItem = order.items?.[0];
  const primaryImage = firstItem?.productId?.images?.find(img => img.isPrimary) 
    || firstItem?.productId?.images?.[0];

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden">
      {/* Header */}
      <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
        <div className="flex flex-wrap justify-between items-center gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Package className="h-5 w-5 text-gray-400" />
              <h3 className="text-lg font-semibold text-gray-900">
                Order #{order.orderNumber}
              </h3>
            </div>
            <div className="flex items-center text-sm text-gray-500">
              <Calendar className="h-4 w-4 mr-1" />
              <span>Placed on {formatDate(order.createdAt)}</span>
            </div>
          </div>

          <div className="flex flex-col items-end gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
              ORDER_STATUS_COLORS[order.status]
            }`}>
              {ORDER_STATUS_LABELS[order.status]}
            </span>
            <span className="text-xl font-bold text-gray-900">
              {formatPrice(order.pricing.totalAmount)}
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Order Items Preview */}
        <div className="space-y-3 mb-4">
          {order.items.slice(0, 2).map((item, index) => (
            <div key={item._id || index} className="flex items-center gap-4">
              <img
                src={item.productId?.images?.[0]?.url || '/placeholder-image.jpg'}
                alt={item.name}
                className="w-16 h-16 object-cover rounded-md border border-gray-200"
              />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 truncate">
                  {item.name}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-sm text-gray-500">
                    Qty: {item.quantity}
                  </span>
                  <span className="text-gray-300">•</span>
                  <span className="text-sm font-medium text-gray-700">
                    {formatPrice(item.totalPrice)}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {order.items.length > 2 && (
            <p className="text-sm text-gray-500 pl-20">
              +{order.items.length - 2} more {order.items.length - 2 === 1 ? 'item' : 'items'}
            </p>
          )}
        </div>

        {/* Order Summary */}
        <div className="bg-gray-50 rounded-lg p-4 mb-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Items ({order.items.length})</span>
            <span className="font-medium text-gray-900">
              {formatPrice(order.pricing.subtotal)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Shipping</span>
            <span className="font-medium text-gray-900">
              {order.pricing.shippingCost === 0 
                ? 'FREE' 
                : formatPrice(order.pricing.shippingCost)}
            </span>
          </div>
          <div className="flex justify-between text-sm pt-2 border-t border-gray-200">
            <span className="font-semibold text-gray-900">Total</span>
            <span className="font-bold text-primary-600">
              {formatPrice(order.pricing.totalAmount)}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Link
            to={`/orders/${order._id}`}
            className="flex-1 btn btn-primary flex items-center justify-center gap-2"
          >
            <Eye className="h-4 w-4" />
            <span>View Details</span>
          </Link>
          
          {order.status === 'delivered' && (
            <button className="btn btn-secondary">
              Write Review
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderCard;