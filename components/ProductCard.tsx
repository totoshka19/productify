
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Product } from '../types';
import { HeartIcon, TrashIcon } from './Icons';

interface ProductCardProps {
  product: Product;
  onToggleLike: (id: number) => void;
  onDelete: (id: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onToggleLike, onDelete }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/products/${product.id}`);
  };

  const handleLikeClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleLike(product.id);
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(product.id);
  };

  return (
    <div
      onClick={handleCardClick}
      className="bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden cursor-pointer transform hover:scale-105 transition-transform duration-300 flex flex-col group"
    >
      <div className="relative h-56 w-full">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain p-4"
        />
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2 h-14 overflow-hidden text-ellipsis">
          {product.title}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3 flex-grow mb-4">
          {product.description}
        </p>
        <div className="flex justify-between items-center mt-auto">
          <p className="text-xl font-bold text-blue-600 dark:text-blue-400">${product.price.toFixed(2)}</p>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleLikeClick}
              className={`p-2 rounded-full transition-colors ${
                product.liked ? 'text-red-500 bg-red-100 dark:bg-red-900' : 'text-gray-500 hover:text-red-500 hover:bg-gray-200 dark:hover:bg-slate-700'
              }`}
              aria-label="Like product"
            >
              <HeartIcon filled={product.liked} />
            </button>
            <button
              onClick={handleDeleteClick}
              className="p-2 rounded-full text-gray-500 hover:text-red-700 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
              aria-label="Delete product"
            >
              <TrashIcon />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
