
// src/hooks/useCart.js
import { useSelector, useDispatch } from 'react-redux';
import { addToCart, removeFromCart, updateCartItem, getCart } from '../redux/slices/cartSlice';
import { openCart } from '../redux/slices/uiSlice';
import toast from 'react-hot-toast';

export const useCart = () => {
  const dispatch = useDispatch();
  const { items, totalItems, totalPrice, isLoading } = useSelector((state) => state.cart);

  const handleAddToCart = async (productId, quantity = 1, customizationNotes = '') => {
    try {
      await dispatch(addToCart({ productId, quantity, customizationNotes })).unwrap();
      toast.success('Added to cart!');
      dispatch(openCart());
    } catch (error) {
      toast.error(error || 'Failed to add to cart');
    }
  };

  const handleUpdateCart = async (productId, quantity) => {
    try {
      await dispatch(updateCartItem({ productId, data: { quantity } })).unwrap();
      toast.success('Cart updated!');
    } catch (error) {
      toast.error(error || 'Failed to update cart');
    }
  };

  const handleRemoveFromCart = async (productId) => {
    try {
      await dispatch(removeFromCart(productId)).unwrap();
      toast.success('Removed from cart');
    } catch (error) {
      toast.error(error || 'Failed to remove from cart');
    }
  };

  const refreshCart = () => {
    dispatch(getCart());
  };

  return {
    items,
    totalItems,
    totalPrice,
    isLoading,
    handleAddToCart,
    handleUpdateCart,
    handleRemoveFromCart,
    refreshCart,
  };
};