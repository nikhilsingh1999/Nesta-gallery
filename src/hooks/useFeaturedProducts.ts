import { useState, useEffect, useCallback, useMemo } from 'react';
import { Product } from '../types/product';
import { productService } from '../firebase/productService';

export const useFeaturedProducts = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const fetchFeaturedData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [featData, allData] = await Promise.all([
        productService.getFeaturedProducts(6),
        productService.getAllActiveProducts()
      ]);
      setFeaturedProducts(featData);
      setAllProducts(allData);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFeaturedData();
  }, [fetchFeaturedData]);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const lowerQuery = searchQuery.toLowerCase().trim();
    return allProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(lowerQuery) ||
        p.code.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery)
    );
  }, [allProducts, searchQuery]);

  return {
    featuredProducts,
    searchResults,
    allProducts,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    refresh: fetchFeaturedData
  };
};
