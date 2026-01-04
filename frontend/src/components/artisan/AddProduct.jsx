// src/pages/artisan/AddProduct.jsx
import ProductForm from '../../components/artisan/ProductForm';

const AddProduct = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Add New Product</h1>
          <p className="text-gray-600 mt-1">Create a new product listing</p>
        </div>

        <ProductForm />
      </div>
    </div>
  );
};

export default AddProduct;