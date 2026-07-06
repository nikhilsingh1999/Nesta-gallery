import { collection, getDocs, query, where, orderBy, doc, getDoc } from 'firebase/firestore';
import { db } from './config';
import { Category } from '../types/category';

export const categoryService = {
  // Fetch all active categories
  async getActiveCategories(): Promise<Category[]> {
    try {
      const categoriesRef = collection(db, 'categories');
      // Query only active categories
      const q = query(
        categoriesRef,
        where('status', '==', 'active')
      );
      
      const querySnapshot = await getDocs(q);
      const categories: Category[] = [];
      
      querySnapshot.forEach((docSnap) => {
        const data = docSnap.data();
        categories.push({
          id: docSnap.id,
          name: data.name || '',
          imageUrl: data.imageUrl || '',
          sortOrder: data.sortOrder ?? 0,
          status: data.status || 'active',
          createdAt: data.createdAt,
          updatedAt: data.updatedAt,
        });
      });
      
      // Sort by sortOrder, then by name
      return categories.sort((a, b) => {
        if ((a.sortOrder ?? 0) !== (b.sortOrder ?? 0)) {
          return (a.sortOrder ?? 0) - (b.sortOrder ?? 0);
        }
        return a.name.localeCompare(b.name);
      });
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw error;
    }
  },

  // Fetch single category by ID
  async getCategoryById(id: string): Promise<Category | null> {
    try {
      const docRef = doc(db, 'categories', id);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          name: data.name || '',
          imageUrl: data.imageUrl || '',
          sortOrder: data.sortOrder ?? 0,
          status: data.status || 'active',
          createdAt: data.createdAt,
          updatedAt: data.updatedAt,
        };
      }
      return null;
    } catch (error) {
      console.error(`Error fetching category ${id}:`, error);
      throw error;
    }
  }
};
