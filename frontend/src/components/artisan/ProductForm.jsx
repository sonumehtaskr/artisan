// src/components/artisan/ProductForm.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ImageUpload from './ImageUpload';
import { getCategories } from '../../services/categoryService';
import { createProduct, updateProduct } from '../../services/productService';
import toast from 'react-hot-toast';

const ProductForm = ({ existingProduct = null, isEdit = false }) => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    categoryId: '',
    description: '',
    craftStory: '',
    price: '',
    stockQuantity: '',
    primaryMaterial: '',
    dimensions: '',
    weight: '',
    isCustomizable: false,
    productionTimeDays: 7,
    images: [],
  });

  useEffect(() => {
    fetchCategories();
    if (existingProduct) {
      setFormData({
        name: existingProduct.name || '',
        categoryId: existingProduct.categoryId?._id || '',
        description: existingProduct.description || '',
        craftStory: existingProduct.craftStory || '',
        price: existingProduct.price || '',
        stockQuantity: existingProduct.stockQuantity || '',
        primaryMaterial: existingProduct.specifications?.primaryMaterial || '',
        dimensions: existingProduct.specifications?.dimensions || '',
        weight: existingProduct.specifications?.weight || '',
        isCustomizable: existingProduct.isCustomizable || false,
        productionTimeDays: existingProduct.productionTimeDays || 7,
        images: existingProduct.images || [],
      });
    }
  }, [existingProduct]);

  const fetchCategories = async () => {
    try {
      const response = await getCategories();
      setCategories(response.data);
    } catch (error) {
      toast.error('Failed to load categories');
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleImagesChange = (images) => {
    setFormData({ ...formData, images });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.categoryId || !formData.description || !formData.craftStory) {
      toast.error('Please fill all required fields');
      return;
    }

    if (formData.images.length === 0) {
      toast.error('Please upload at least one product image');
      return;
    }

    if (formData.price <= 0) {
      toast.error('Price must be greater than 0');
      return;
    }

    setIsSubmitting(true);

    try {
      const productData = {
        name: formData.name,
        categoryId: formData.categoryId,
        description: formData.description,
        craftStory: formData.craftStory,
        price: parseFloat(formData.price),
        stockQuantity: parseInt(formData.stockQuantity),
        specifications: {
          primaryMaterial: formData.primaryMaterial,
          dimensions: formData.dimensions,
          weight: parseFloat(formData.weight) || 0,
        },
        isCustomizable: formData.isCustomizable,
        productionTimeDays: parseInt(formData.productionTimeDays),
        images: formData.images,
      };

      if (isEdit) {
        await updateProduct(existingProduct._id, productData);
        toast.success('Product updated successfully!');
      } else {
        await createProduct(productData);
        toast.success('Product created successfully!');
      }

      navigate('/artisan/products');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save product');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Information */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Basic Information</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Product Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="input"
              placeholder="e.g., Handcrafted Terracotta Vase"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category *
            </label>
            <select
              name="categoryId"
              value={formData.categoryId}
              onChange={handleChange}
              className="input"
              required
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Price (₹) *
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              className="input"
              placeholder="999"
              min="1"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Stock Quantity *
            </label>
            <input
              type="number"
              name="stockQuantity"
              value={formData.stockQuantity}
              onChange={handleChange}
              className="input"
              placeholder="10"
              min="0"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Production Time (days)
            </label>
            <input
              type="number"
              name="productionTimeDays"
              value={formData.productionTimeDays}
              onChange={handleChange}
              className="input"
              placeholder="7"
              min="1"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className="input resize-none"
              placeholder="Describe your product..."
              required
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Craft Story * <span className="text-gray-500 text-xs">(How is it made?)</span>
            </label>
            <textarea
              name="craftStory"
              value={formData.craftStory}
              onChange={handleChange}
              rows={4}
              className="input resize-none"
              placeholder="Tell customers about your craft process, traditions, and techniques..."
              required
            />
          </div>
        </div>
      </div>

      {/* Specifications */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Specifications</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Primary Material
            </label>
            <input
              type="text"
              name="primaryMaterial"
              value={formData.primaryMaterial}
              onChange={handleChange}
              className="input"
              placeholder="e.g., Terracotta Clay"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Dimensions
            </label>
            <input
              type="text"
              name="dimensions"
              value={formData.dimensions}
              onChange={handleChange}
              className="input"
              placeholder="e.g., 12" x 6""
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Weight (kg)
            </label>
            <input
              type="number"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              className="input"
              placeholder="1.5"
              step="0.1"
              min="0"
            />
          </div>
        </div>

        <div className="mt-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              name="isCustomizable"
              checked={formData.isCustomizable}
              onChange={handleChange}
              className="mr-2"
            />
            <span className="text-sm font-medium text-gray-700">
              This product can be customized
            </span>
          </label>
        </div>
      </div>

      {/* Images */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Product Images</h2>
        <ImageUpload
          images={formData.images}
          onChange={handleImagesChange}
          maxImages={5}
        />
        <p className="text-xs text-gray-500 mt-2">
          * First image will be the primary image. You can change it by clicking "Set Primary"
        </p>
      </div>

      {/* Submit Buttons */}
      <div className="flex gap-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex-1 btn btn-primary disabled:opacity-50"
        >
          {isSubmitting
            ? 'Saving...'
            : isEdit
            ? 'Update Product'
            : 'Create Product'}
        </button>
        <button
          type="button"
          onClick={() => navigate('/artisan/products')}
          className="btn btn-secondary"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default ProductForm;