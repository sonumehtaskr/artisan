
// src/pages/ArtisanProfile.jsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Star } from 'lucide-react';
import { getArtisan, getArtisanProducts } from '../services/artisanService';
import ProductGrid from '../components/products/ProductGrid';
import Loader from '../components/common/Loader';

const ArtisanProfile = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [artisan, setArtisan] = useState(null);
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [artisanResponse, productsResponse] = await Promise.all([
                    getArtisan(id),
                    getArtisanProducts(id),
                ]);
                setArtisan(artisanResponse.data);
                setProducts(productsResponse.data);
            } catch (error) {
                console.error('Failed to fetch artisan data', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, [id]);

    if (isLoading) {
        return <Loader fullScreen />;
    }

    if (!artisan) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Artisan not found</h2>
                    <button onClick={() => navigate('/artisans')} className="btn btn-primary">
                        Back to Artisans
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <button
                        onClick={() => navigate('/artisans')}
                        className="flex items-center text-white/80 hover:text-white mb-6"
                    >
                        <ArrowLeft className="h-5 w-5 mr-1" />
                        Back to Artisans
                    </button>

                    <div className="flex items-center gap-6">
                        {artisan.profileImage ? (
                            <img
                                src={artisan.profileImage}
                                alt={artisan.brandName}
                                className="w-32 h-32 rounded-full border-4 border-white shadow-lg"
                            />
                        ) : (
                            <div className="w-32 h-32 bg-white/20 rounded-full border-4 border-white flex items-center justify-center">
                                <span className="text-5xl font-bold">{artisan.brandName?.charAt(0)}</span>
                            </div>
                        )}
                        <div>
                            <h1 className="text-4xl font-bold mb-2">{artisan.brandName}</h1>
                            <p className="text-xl text-white/90 mb-2">{artisan.craftType}</p>
                            <div className="flex items-center gap-4 text-white/80">
                                <div className="flex items-center">
                                    <MapPin className="h-5 w-5 mr-1" />
                                    <span>{artisan.location?.city}, {artisan.location?.state}</span>
                                </div>
                                <div className="flex items-center">
                                    <Star className="h-5 w-5 text-yellow-300 fill-yellow-300 mr-1" />
                                    <span>{artisan.rating?.toFixed(1)} ({artisan.totalReviews} reviews)</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Story */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">My Story</h2>
                    <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                        {artisan.story}
                    </p>
                </div>

                {/* Products */}
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                        Products by {artisan.brandName}
                    </h2>
                    {products.length > 0 ? (
                        <ProductGrid products={products} isLoading={false} />
                    ) : (
                        <p className="text-center text-gray-500 py-12">
                            No products available yet
                        </p>
                    )}
                </div>
            </div>
        </div>);
};

export default ArtisanProfile;