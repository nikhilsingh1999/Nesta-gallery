import { useState, useEffect, useCallback, useMemo } from 'react';
import { Product } from '../types/product';
import { Subcategory } from '../types/subcategory';
import { productService } from '../firebase/productService';
import { subcategoryService } from '../firebase/subcategoryService';

export const useProducts = (subcategoryId: string) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [subcategory, setSubcategory] = useState<Subcategory | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const fetchProducts = useCallback(async () => {
    if (!subcategoryId) return;
    setLoading(true);
    setError(null);
    try {
      const [prodData, subData] = await Promise.all([
        productService.getProductsBySubcategory(subcategoryId),
        subcategoryService.getSubcategoryById(subcategoryId)
      ]);
      setProducts(prodData);
      setSubcategory(subData);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [subcategoryId]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return products;
    const lowerQuery = searchQuery.toLowerCase().trim();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(lowerQuery) ||
        p.code.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery)
    );
  }, [products, searchQuery]);

  return {
    products: filteredProducts,
    allProducts: products,
    subcategory,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    refresh: fetchProducts
  };
};
