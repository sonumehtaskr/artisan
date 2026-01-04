// src/components/artisan/ArtisanCard.jsx
import { Link } from 'react-router-dom';
import { MapPin, Star, Package } from 'lucide-react';

const ArtisanCard = ({ artisan }) => {
  return (
    <Link
      to={`/artisans/${artisan._id}`}
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
    >
      {/* Header Image/Background */}
      <div className="h-32 bg-gradient-to-r from-primary-500 to-primary-600 relative">
        {artisan.verified && (
          <div className="absolute top-3 right-3 bg-white text-primary-600 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
            <span>✓</span>
            Verified
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 -mt-16">
        <div className="flex items-start gap-4 mb-4">
          {/* Avatar */}
          {artisan.profileImage ? (
            <img
              src={artisan.profileImage}
              alt={artisan.brandName}
              className="w-20 h-20 rounded-full border-4 border-white shadow-lg object-cover"
            />
          ) : (
            <div className="w-20 h-20 rounded-full border-4 border-white shadow-lg bg-primary-100 flex items-center justify-center">
              <span className="text-3xl font-bold text-primary-600">
                {artisan.brandName?.charAt(0)}
              </span>
            </div>
          )}

          {/* Info */}
          <div className="flex-1 mt-6">
            <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-1">
              {artisan.brandName}
            </h3>
            <p className="text-sm text-gray-600 mb-2">{artisan.craftType}</p>
          </div>
        </div>

        {/* Story Preview */}
        <p className="text-sm text-gray-700 mb-4 line-clamp-3">
          {artisan.story || 'A passionate artisan creating beautiful handcrafted items.'}
        </p>

        {/* Stats */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          {/* Location */}
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
            <span className="truncate">
              {artisan.location?.city && artisan.location?.state
                ? `${artisan.location.city}, ${artisan.location.state}`
                : 'India'}
            </span>
          </div>

          {/* Rating */}
          <div className="flex items-center text-sm">
            <Star className="h-4 w-4 text-yellow-400 fill-yellow-400 mr-1" />
            <span className="font-medium text-gray-900">
              {artisan.rating ? artisan.rating.toFixed(1) : '0.0'}
            </span>
            <span className="text-gray-500 ml-1">
              ({artisan.totalReviews || 0})
            </span>
          </div>
        </div>

        {/* View Profile Button */}
        <button className="w-full mt-4 btn btn-secondary text-sm">
          View Profile
        </button>
      </div>
    </Link>
  );
};

export default ArtisanCard;