
// src/pages/Artisans.jsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star } from 'lucide-react';
import { getArtisans } from '../services/artisanService';
import Loader from '../components/common/Loader';

const Artisans = () => {
    const [artisans, setArtisans] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchArtisans = async () => {
            try {
                const response = await getArtisans();
                setArtisans(response.data);
            } catch (error) {
                console.error('Failed to fetch artisans', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchArtisans();
    }, []);

    if (isLoading) {
        return <Loader fullScreen />;
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        Meet Our Artisans
                    </h1>
                    <p className="text-gray-600">
                        Discover the talented craftspeople behind our unique products
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {artisans.map((artisan) => (
                        <Link
                            key={artisan._id}
                            to={`/artisans/${artisan._id}`}
                            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
                        >
                            <div className="h-48 bg-gradient-to-r from-primary-500 to-primary-600" />
                            <div className="p-6">
                                <div className="flex items-center mb-4">
                                    {artisan.profileImage ? (
                                        <img
                                            src={artisan.profileImage}
                                            alt={artisan.brandName}
                                            className="w-16 h-16 rounded-full mr-4"
                                        />
                                    ) : (
                                        <div className="w-16 h-16 bg-gray-200 rounded-full mr-4 flex items-center justify-center">
                                            <span className="text-2xl font-bold text-gray-600">
                                                {artisan.brandName?.charAt(0)}
                                            </span>
                                        </div>
                                    )}
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-900">
                                            {artisan.brandName}
                                        </h3>
                                        <p className="text-sm text-gray-600">{artisan.craftType}</p>
                                    </div>
                                </div>

                                <p className="text-gray-700 text-sm mb-4 line-clamp-3">
                                    {artisan.story}
                                </p>

                                <div className="flex items-center justify-between text-sm">
                                    <div className="flex items-center text-gray-600">
                                        <MapPin className="h-4 w-4 mr-1" />
                                        <span>{artisan.location?.city}, {artisan.location?.state}</span>
                                    </div>
                                    <div className="flex items-center">
                                        <Star className="h-4 w-4 text-yellow-400 fill-yellow-400 mr-1" />
                                        <span className="font-medium">
                                            {artisan.rating?.toFixed(1)} ({artisan.totalReviews})
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Artisans;
