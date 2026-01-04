
// src/components/review/ProductReviews.jsx
import { useState, useEffect } from 'react';
import { Star, Filter } from 'lucide-react';
import ReviewCard from './ReviewCard';
import ReviewForm from './ReviewForm';
import RatingStars from './RatingStars';
import Loader from '../common/Loader';
import { useAuth } from '../../hooks/useAuth';
import * as reviewService from '../../services/reviewService';
import toast from 'react-hot-toast';

const ProductReviews = ({ productId, productRating, reviewCount }) => {
  const { isAuthenticated } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [editingReview, setEditingReview] = useState(null);
  const [sortBy, setSortBy] = useState('recent');

  useEffect(() => {
    fetchReviews();
  }, [productId, sortBy]);

  const fetchReviews = async () => {
    try {
      const params = sortBy === 'recent' ? {} : { sort: '-helpfulnessCount' };
      const response = await reviewService.getProductReviews(productId, params);
      setReviews(response.data);
    } catch (error) {
      console.error('Failed to fetch reviews', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmitReview = async (reviewData) => {
    try {
      if (editingReview) {
        await reviewService.updateReview(editingReview._id, reviewData);
        toast.success('Review updated successfully!');
      } else {
        await reviewService.createReview(productId, reviewData);
        toast.success('Review submitted successfully!');
      }
      
      setShowReviewForm(false);
      setEditingReview(null);
      fetchReviews();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit review');
      throw error;
    }
  };

  const handleEditReview = (review) => {
    setEditingReview(review);
    setShowReviewForm(true);
  };

  const handleDeleteReview = async (reviewId) => {
    try {
      await reviewService.deleteReview(reviewId);
      toast.success('Review deleted successfully!');
      fetchReviews();
    } catch (error) {
      toast.error('Failed to delete review');
    }
  };

  // Calculate rating distribution
  const ratingDistribution = [5, 4, 3, 2, 1].map((star) => {
    const count = reviews.filter((r) => r.rating === star).length;
    const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
    return { star, count, percentage };
  });

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Customer Reviews
      </h2>

      {/* Rating Summary */}
      <div className="grid md:grid-cols-2 gap-6 mb-8 pb-8 border-b border-gray-200">
        {/* Overall Rating */}
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
            <span className="text-5xl font-bold text-gray-900">
              {productRating?.toFixed(1) || '0.0'}
            </span>
            <div>
              <RatingStars rating={productRating || 0} size="lg" />
              <p className="text-sm text-gray-600 mt-1">
                Based on {reviewCount || 0} reviews
              </p>
            </div>
          </div>
          
          {isAuthenticated && (
            <button
              onClick={() => setShowReviewForm(true)}
              className="btn btn-primary w-full md:w-auto"
            >
              Write a Review
            </button>
          )}
        </div>

        {/* Rating Distribution */}
        <div className="space-y-2">
          {ratingDistribution.map(({ star, count, percentage }) => (
            <div key={star} className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-700 w-8">
                {star} <Star className="h-3 w-3 inline fill-yellow-400 text-yellow-400" />
              </span>
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div
                  className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <span className="text-sm text-gray-600 w-12 text-right">
                {count}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Review Form */}
      {showReviewForm && (
        <div className="mb-6">
          <ReviewForm
            productId={productId}
            existingReview={editingReview}
            onSubmit={handleSubmitReview}
            onCancel={() => {
              setShowReviewForm(false);
              setEditingReview(null);
            }}
          />
        </div>
      )}

      {/* Sort & Filter */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          All Reviews ({reviews.length})
        </h3>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="input w-auto"
        >
          <option value="recent">Most Recent</option>
          <option value="helpful">Most Helpful</option>
        </select>
      </div>

      {/* Reviews List */}
      {isLoading ? (
        <Loader />
      ) : reviews.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">No reviews yet</p>
          {isAuthenticated && (
            <button
              onClick={() => setShowReviewForm(true)}
              className="btn btn-primary"
            >
              Be the first to review
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <ReviewCard
              key={review._id}
              review={review}
              onEdit={handleEditReview}
              onDelete={handleDeleteReview}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductReviews;