import { useState, useEffect, useCallback } from 'react';
import { Subcategory } from '../types/subcategory';
import { Category } from '../types/category';
import { subcategoryService } from '../firebase/subcategoryService';
import { categoryService } from '../firebase/categoryService';

export const useSubcategories = (categoryId: string) => {
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<any>(null);

  const fetchSubcategories = useCallback(async () => {
    if (!categoryId) return;
    setLoading(true);
    setError(null);
    try {
      const [subData, catData] = await Promise.all([
        subcategoryService.getSubcategoriesByCategory(categoryId),
        categoryService.getCategoryById(categoryId)
      ]);
      setSubcategories(subData);
      setCategory(catData);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [categoryId]);

  useEffect(() => {
    fetchSubcategories();
  }, [fetchSubcategories]);

  return { subcategories, category, loading, error, refresh: fetchSubcategories };
};
