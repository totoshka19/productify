
import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import useProductStore from '../store/useProductStore';
import { ArrowLeftIcon } from '../components/Icons';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const getProductById = useProductStore(state => state.getProductById);
  const product = getProductById(Number(id));

  if (!product) {
    return (
      <div className="text-center p-10">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-lg shadow-lg">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline mb-6"
      >
        <ArrowLeftIcon />
        Back to Products
      </Link>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex justify-center items-center bg-gray-100 dark:bg-slate-700 rounded-lg p-4">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-96 object-contain"
          />
        </div>
        <div>
          <h1 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">{product.title}</h1>
          <p className="text-lg text-gray-500 dark:text-gray-400 mb-4 capitalize">{product.category}</p>
          <p className="text-4xl font-extrabold text-blue-700 dark:text-blue-400 mb-6">${product.price.toFixed(2)}</p>
          <h2 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-200">Description</h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            {product.description}
          </p>
          {product.rating.count > 0 && (
             <div className="mt-6 flex items-center gap-4 text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-1">
                    <span className="text-yellow-500">⭐</span>
                    <span className="font-bold">{product.rating.rate}</span>
                </div>
                <span>({product.rating.count} reviews)</span>
            </div>
          )}
           <div className="mt-8">
            <Link
                to={`/edit-product/${product.id}`}
                className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
            >
                Edit Product
            </Link>
        </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
