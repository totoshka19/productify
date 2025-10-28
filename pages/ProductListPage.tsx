
import React, { useEffect, useState, useMemo } from 'react';
import useProductStore from '../store/useProductStore';
import ProductCard from '../components/ProductCard';
import { ProductFilter } from '../types';
import Pagination from '../components/Pagination';

const PRODUCTS_PER_PAGE = 8;

const ProductListPage: React.FC = () => {
  const {
    products,
    isLoading,
    error,
    fetchProducts,
    toggleLike,
    deleteProduct,
    filter,
    setFilter,
    searchTerm,
    setSearchTerm,
  } = useProductStore();

  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredProducts = useMemo(() => {
    return products
      .filter(product => {
        if (filter === 'liked') {
          return product.liked;
        }
        return true;
      })
      .filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
  }, [products, filter, searchTerm]);

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
    return filteredProducts.slice(startIndex, startIndex + PRODUCTS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);

  useEffect(() => {
    setCurrentPage(1);
  }, [filter, searchTerm]);


  if (isLoading) {
    return <div className="text-center p-10">Loading products...</div>;
  }

  if (error) {
    return <div className="text-center p-10 text-red-500">Error: {error}</div>;
  }

  return (
    <div>
      <div className="mb-6 bg-white dark:bg-slate-800 p-4 rounded-lg shadow-sm flex flex-col md:flex-row gap-4 justify-between items-center">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="w-full md:w-1/3 px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-md bg-gray-50 dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <div className="flex space-x-2 p-1 bg-gray-200 dark:bg-slate-700 rounded-lg">
          {(['all', 'liked'] as ProductFilter[]).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                filter === f ? 'bg-blue-600 text-white shadow' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-slate-600'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {paginatedProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {paginatedProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onToggleLike={toggleLike}
              onDelete={deleteProduct}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-10 text-gray-500 dark:text-gray-400">
          <p className="text-xl">No products found.</p>
          <p>Try adjusting your search or filter settings.</p>
        </div>
      )}
      
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default ProductListPage;
