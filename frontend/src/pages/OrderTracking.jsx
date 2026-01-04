
// src/pages/OrderTracking.jsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Package, Check } from 'lucide-react';
import { getOrder } from '../services/orderService';
import Loader from '../components/common/Loader';
import { formatPrice, formatDateTime } from '../utils/helpers';
import { ORDER_STATUS_LABELS } from '../utils/constants';

const OrderTracking = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [orderData, setOrderData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const response = await getOrder(id);
                setOrderData(response.data);
            } catch (error) {
                console.error('Failed to fetch order', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchOrder();
    }, [id]);

    if (isLoading) {
        return <Loader fullScreen />;
    }

    if (!orderData) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Order not found</h2>
                    <button onClick={() => navigate('/orders')} className="btn btn-primary">
                        Back to Orders
                    </button>
                </div>
            </div>
        );
    }

    const { order, tracking } = orderData;

    const statusSteps = [
        { key: 'pending', label: 'Order Placed' },
        { key: 'confirmed', label: 'Confirmed' },
        { key: 'processing', label: 'Processing' },
        { key: 'shipped', label: 'Shipped' },
        { key: 'delivered', label: 'Delivered' },
    ];

    const currentStepIndex = statusSteps.findIndex((step) => step.key === order.status);

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <button
                    onClick={() => navigate('/orders')}
                    className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
                >
                    <ArrowLeft className="h-5 w-5 mr-1" />
                    Back to Orders
                </button>

                {/* Order Header */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 mb-2">
                                Order #{order.orderNumber}
                            </h1>
                            <p className="text-gray-600">
                                Placed on {formatDateTime(order.createdAt)}
                            </p>
                        </div>
                        <span className="text-xl font-bold text-primary-600">
                            {formatPrice(order.pricing.totalAmount)}
                        </span>
                    </div>

                    {/* Tracking Timeline */}
                    <div className="mt-8">
                        <div className="flex items-center justify-between relative">
                            <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200">
                                <div
                                    className="h-full bg-primary-600 transition-all duration-500"
                                    style={{
                                        width: `${(currentStepIndex / (statusSteps.length - 1)) * 100}%`,
                                    }}
                                />
                            </div>

                            {statusSteps.map((step, index) => {
                                const isCompleted = index <= currentStepIndex;
                                const isCurrent = index === currentStepIndex;

                                return (
                                    <div key={step.key} className="relative flex flex-col items-center z-10">
                                        <div
                                            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isCompleted
                                                ? 'bg-primary-600 text-white'
                                                : 'bg-gray-200 text-gray-400'
                                                }`}
                                        >
                                            {isCompleted && !isCurrent ? (
                                                <Check className="h-5 w-5" />
                                            ) : (
                                                <span className="text-sm font-semibold">{index + 1}</span>
                                            )}
                                        </div>
                                        <span
                                            className={`mt-2 text-xs font-medium ${isCompleted ? 'text-gray-900' : 'text-gray-500'
                                                }`}
                                        >
                                            {step.label}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Tracking Events */}
                {tracking && tracking.trackingEvents && tracking.trackingEvents.length > 0 && (
                    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                        <h2 className="text-xl font-semibold mb-4">Tracking History</h2>
                        <div className="space-y-4">
                            {tracking.trackingEvents.map((event, index) => (
                                <div key={index} className="flex gap-4">
                                    <div className="flex-shrink-0">
                                        <div className="w-2 h-2 bg-primary-600 rounded-full mt-2" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900">{event.description}</p>
                                        <p className="text-sm text-gray-500">
                                            {formatDateTime(event.eventTime)}
                                            {event.location && ` • ${event.location}`}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Order Items */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <h2 className="text-xl font-semibold mb-4">Order Items</h2>
                    <div className="space-y-4">
                        {order.items.map((item) => (
                            <div key={item._id} className="flex items-center gap-4 pb-4 border-b last:border-b-0">
                                <img
                                    src={item.productId?.images?.[0]?.url || '/placeholder-image.jpg'}
                                    alt={item.name}
                                    className="w-20 h-20 object-cover rounded"
                                />
                                <div className="flex-1">
                                    <h3 className="font-medium text-gray-900">{item.name}</h3>
                                    <p className="text-sm text-gray-500">
                                        by {item.artisanId?.brandName}
                                    </p>
                                    <p className="text-sm text-gray-600 mt-1">
                                        Quantity: {item.quantity} × {formatPrice(item.unitPrice)}
                                    </p>
                                    {item.customizationNotes && (
                                        <p className="text-sm text-gray-600 italic mt-1">
                                            Note: {item.customizationNotes}
                                        </p>
                                    )}
                                </div>
                                <div className="text-right">
                                    <p className="font-semibold text-gray-900">
                                        {formatPrice(item.totalPrice)}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Pricing Summary */}
                    <div className="mt-6 pt-4 border-t border-gray-200 space-y-2">
                        <div className="flex justify-between text-gray-600">
                            <span>Subtotal</span>
                            <span>{formatPrice(order.pricing.subtotal)}</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                            <span>Shipping</span>
                            <span>{formatPrice(order.pricing.shippingCost)}</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                            <span>Tax</span>
                            <span>{formatPrice(order.pricing.tax)}</span>
                        </div>
                        <div className="flex justify-between text-lg font-semibold pt-2 border-t">
                            <span>Total</span>
                            <span className="text-primary-600">
                                {formatPrice(order.pricing.totalAmount)}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Shipping Address */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-xl font-semibold mb-4">Shipping Address</h2>
                    <div className="text-gray-700">
                        <p className="font-medium">{order.shippingAddress.fullName}</p>
                        <p>{order.shippingAddress.streetAddress}</p>
                        <p>
                            {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
                            {order.shippingAddress.postalCode}
                        </p>
                        <p>{order.shippingAddress.country}</p>
                        <p className="mt-2">Phone: {order.shippingAddress.phone}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderTracking;