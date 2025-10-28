
import { create } from 'zustand';
import { Product, ProductFilter } from '../types';

interface ProductState {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  filter: ProductFilter;
  searchTerm: string;
  
  fetchProducts: () => Promise<void>;
  toggleLike: (productId: number) => void;
  deleteProduct: (productId: number) => void;
  addProduct: (product: Omit<Product, 'id' | 'rating' | 'liked'>) => void;
  updateProduct: (product: Product) => void;
  setFilter: (filter: ProductFilter) => void;
  setSearchTerm: (term: string) => void;
  getProductById: (id: number) => Product | undefined;
}

const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  isLoading: false,
  error: null,
  filter: 'all',
  searchTerm: '',

  fetchProducts: async () => {
    if (get().products.length > 0) return; 
    set({ isLoading: true, error: null });
    try {
      const response = await fetch('https://fakestoreapi.com/products');
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      const data: Product[] = await response.json();
      const productsWithLike = data.map(p => ({ ...p, liked: false }));
      set({ products: productsWithLike, isLoading: false });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'An unknown error occurred';
      set({ error: message, isLoading: false });
    }
  },

  toggleLike: (productId: number) => {
    set(state => ({
      products: state.products.map(product =>
        product.id === productId ? { ...product, liked: !product.liked } : product
      ),
    }));
  },

  deleteProduct: (productId: number) => {
    set(state => ({
      products: state.products.filter(product => product.id !== productId),
    }));
  },

  addProduct: (newProductData) => {
    const newProduct: Product = {
      ...newProductData,
      id: Date.now(),
      rating: { rate: 0, count: 0 },
      liked: false,
    };
    set(state => ({
      products: [newProduct, ...state.products],
    }));
  },

  updateProduct: (updatedProduct) => {
    set(state => ({
      products: state.products.map(p =>
        p.id === updatedProduct.id ? { ...p, ...updatedProduct } : p
      ),
    }));
  },
  
  setFilter: (filter: ProductFilter) => {
    set({ filter });
  },

  setSearchTerm: (term: string) => {
    set({ searchTerm: term });
  },
  
  getProductById: (id: number) => {
      return get().products.find(p => p.id === id);
  }
}));

export default useProductStore;
