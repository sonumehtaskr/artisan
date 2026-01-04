
// src/pages/Wishlist.jsx
import { useEffect, useState } from 'react';
import { Heart, ShoppingCart } from 'lucide-react';
import { getWishlist, removeFromWishlist } from '../services/wishlistService';
import { useCart } from '../hooks/useCart';
import Loader from '../components/common/Loader';
import { formatPrice } from '../utils/helpers';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const Wishlist = () => {
    const [wishlist, setWishlist] = useState({ products: [] });
    const [isLoading, setIsLoading] = useState(true);
    const { handleAddToCart } = useCart();

    useEffect(() => {
        fetchWishlist();
    }, []);

    const fetchWishlist = async () => {
        try {
            const response = await getWishlist();
            setWishlist(response.data);
        } catch (error) {
            console.error('Failed to fetch wishlist', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleRemove = async (productId) => {
        try {
            await removeFromWishlist(productId);
            toast.success('Removed from wishlist');
            fetchWishlist();
        } catch (error) {
            toast.error('Failed to remove from wishlist');
        }
    };

    const handleAddToCartClick = async (productId) => {
        await handleAddToCart(productId, 1);
    };

    if (isLoading) {
        return <Loader fullScreen />;
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">My Wishlist</h1>

                {wishlist.products.length === 0 ? (
                    <div className="bg-white rounded-lg shadow-md p-12 text-center">
                        <Heart className="h-24 w-24 text-gray-300 mx-auto mb-4" />
                        <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                            Your wishlist is empty
                        </h2>
                        <p className="text-gray-600 mb-6">
                            Save your favorite items to your wishlist
                        </p>
                        <Link to="/products" className="btn btn-primary">
                            Browse Products
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {wishlist.products.map((item) => {
                            const product = item.productId;
                            if (!product) return null;

                            const primaryImage = product.images?.find(img => img.isPrimary) || product.images?.[0];

                            return (
                                <div key={item._id} className="bg-white rounded-lg shadow-md overflow-hidden">
                                    <Link to={`/products/${product._id}`} className="block relative">
                                        <img
                                            src={primaryImage?.url || '/placeholder-image.jpg'}
                                            alt={product.name}
                                            className="w-full aspect-square object-cover"
                                        />
                                    </Link>

                                    <div className="p-4">
                                        <Link to={`/products/${product._id}`}>
                                            <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                                                {product.name}
                                            </h3>
                                        </Link>
                                        <p className="text-lg font-bold text-primary-600 mb-4">
                                            {formatPrice(product.price)}
                                        </p>

                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleAddToCartClick(product._id)}
                                                className="flex-1 btn btn-primary flex items-center justify-center text-sm"
                                            >
                                                <ShoppingCart className="h-4 w-4 mr-1" />
                                                Add to Cart
                                            </button>
                                            <button
                                                onClick={() => handleRemove(product._id)}
                                                className="btn btn-secondary p-2"
                                            >
                                                <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Wishlist;
