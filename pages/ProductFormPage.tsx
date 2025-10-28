
import React, { useEffect } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { useNavigate, useParams, Link } from 'react-router-dom';
import useProductStore from '../store/useProductStore';
import { Product } from '../types';
import { ArrowLeftIcon } from '../components/Icons';

type FormInputs = {
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
};

const ProductFormPage: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);
  
  const { addProduct, updateProduct, getProductById } = useProductStore();
  const productToEdit = id ? getProductById(Number(id)) : undefined;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormInputs>({
    defaultValues: {
        title: '',
        price: 0,
        description: '',
        category: '',
        image: '',
    }
  });
  
  useEffect(() => {
    if (isEditMode && productToEdit) {
      reset(productToEdit);
    }
    if (isEditMode && !productToEdit) {
        // Redirect if trying to edit a non-existent product
        navigate('/');
    }
  }, [id, isEditMode, productToEdit, reset, navigate]);

  const onSubmit: SubmitHandler<FormInputs> = data => {
    if (isEditMode && productToEdit) {
        const updatedProduct: Product = {
            ...productToEdit,
            ...data
        };
      updateProduct(updatedProduct);
      navigate(`/products/${id}`);
    } else {
      addProduct(data);
      navigate('/');
    }
  };
  
  const renderFieldError = (fieldError: any) => {
    if (!fieldError) return null;
    return <span className="text-red-500 text-xs mt-1">{fieldError.message}</span>;
  };

  return (
    <div className="max-w-2xl mx-auto bg-white dark:bg-slate-800 p-8 rounded-lg shadow-lg">
      <Link
        to={isEditMode ? `/products/${id}` : "/"}
        className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline mb-6"
      >
        <ArrowLeftIcon />
        {isEditMode ? 'Back to Product' : 'Back to Products'}
      </Link>
      <h1 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
        {isEditMode ? 'Edit Product' : 'Create New Product'}
      </h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Title</label>
          <input
            id="title"
            {...register('title', { required: 'Title is required' })}
            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
          {renderFieldError(errors.title)}
        </div>

        <div>
          <label htmlFor="price" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Price</label>
          <input
            id="price"
            type="number"
            step="0.01"
            {...register('price', { required: 'Price is required', valueAsNumber: true, min: { value: 0.01, message: 'Price must be positive' } })}
            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
          {renderFieldError(errors.price)}
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
          <textarea
            id="description"
            rows={4}
            {...register('description', { required: 'Description is required' })}
            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
          {renderFieldError(errors.description)}
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Category</label>
          <input
            id="category"
            {...register('category', { required: 'Category is required' })}
            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
          {renderFieldError(errors.category)}
        </div>

        <div>
          <label htmlFor="image" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Image URL</label>
          <input
            id="image"
            {...register('image', {
              required: 'Image URL is required',
              pattern: {
                value: /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i,
                message: 'Invalid URL format'
              }
            })}
            className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
           {renderFieldError(errors.image)}
        </div>
        
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
        >
          {isSubmitting ? 'Saving...' : (isEditMode ? 'Save Changes' : 'Create Product')}
        </button>
      </form>
    </div>
  );
};

export default ProductFormPage;
