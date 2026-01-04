// src/components/review/ReviewCard.jsx
import { useState } from 'react';
import { ThumbsUp, Flag, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import RatingStars from './RatingStars';
import { formatDate } from '../../utils/helpers';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';

const ReviewCard = ({ review, onEdit, onDelete }) => {
  const { user } = useAuth();
  const [showMenu, setShowMenu] = useState(false);
  const [helpful, setHelpful] = useState(false);
  const [helpfulCount, setHelpfulCount] = useState(review.helpfulnessCount || 0);

  const isOwnReview = user?._id === review.customerId?._id;

  const handleHelpful = () => {
    if (!helpful) {
      setHelpful(true);
      setHelpfulCount(helpfulCount + 1);
      toast.success('Marked as helpful!');
    }
  };

  const handleEdit = () => {
    setShowMenu(false);
    onEdit(review);
  };

  const handleDelete = () => {
    setShowMenu(false);
    if (window.confirm('Are you sure you want to delete this review?')) {
      onDelete(review._id);
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-start gap-4">
          {/* User Avatar */}
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
              <span className="text-lg font-semibold text-primary-600">
                {review.customerId?.fullName?.charAt(0) || 'U'}
              </span>
            </div>
          </div>

          {/* Review Content */}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h4 className="font-semibold text-gray-900">
                {review.customerId?.fullName || 'Anonymous'}
              </h4>
              {review.verifiedPurchase && (
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
                  ✓ Verified Purchase
                </span>
              )}
            </div>

            <div className="flex items-center gap-3 mb-3">
              <RatingStars rating={review.rating} size="sm" />
              <span className="text-sm text-gray-500">
                {formatDate(review.createdAt)}
              </span>
            </div>

            <p className="text-gray-700 mb-3 whitespace-pre-line">
              {review.reviewText}
            </p>

            {/* Review Images */}
            {review.images && review.images.length > 0 && (
              <div className="flex gap-2 mb-3">
                {review.images.map((image, index) => (
                  <img
                    key={index}
                    src={image.url}
                    alt={`Review image ${index + 1}`}
                    className="w-20 h-20 object-cover rounded-md cursor-pointer hover:opacity-80 transition"
                    onClick={() => window.open(image.url, '_blank')}
                  />
                ))}
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center gap-4">
              <button
                onClick={handleHelpful}
                disabled={helpful}
                className={`flex items-center gap-1 text-sm ${
                  helpful
                    ? 'text-primary-600 font-medium'
                    : 'text-gray-600 hover:text-primary-600'
                } transition`}
              >
                <ThumbsUp className={`h-4 w-4 ${helpful ? 'fill-current' : ''}`} />
                <span>Helpful ({helpfulCount})</span>
              </button>

              <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-red-600 transition">
                <Flag className="h-4 w-4" />
                <span>Report</span>
              </button>
            </div>
          </div>
        </div>

        {/* Options Menu */}
        {isOwnReview && (
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="text-gray-400 hover:text-gray-600 p-1"
            >
              <MoreVertical className="h-5 w-5" />
            </button>

            {showMenu && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setShowMenu(false)}
                />
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                  <button
                    onClick={handleEdit}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                  >
                    <Edit2 className="h-4 w-4" />
                    Edit Review
                  </button>
                  <button
                    onClick={handleDelete}
                    className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete Review
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewCard;