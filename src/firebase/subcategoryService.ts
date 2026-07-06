import { collection, getDocs, query, where, doc, getDoc } from 'firebase/firestore';
import { db } from './config';
import { Subcategory } from '../types/subcategory';

export const subcategoryService = {
  // Fetch active subcategories for a category
  async getSubcategoriesByCategory(categoryId: string): Promise<Subcategory[]> {
    try {
      const subcategoriesRef = collection(db, 'subcategories');
      const q = query(
        subcategoriesRef,
        where('categoryId', '==', categoryId),
        where('status', '==', 'active')
      );
      
      const querySnapshot = await getDocs(q);
      const subcategories: Subcategory[] = [];
      
      querySnapshot.forEach((docSnap) => {
        const data = docSnap.data();
        subcategories.push({
          id: docSnap.id,
          categoryId: data.categoryId || '',
          name: data.name || '',
          imageUrl: data.imageUrl || '',
          sortOrder: data.sortOrder ?? 0,
          status: data.status || 'active',
          createdAt: data.createdAt,
          updatedAt: data.updatedAt,
        });
      });
      
      // Sort by sortOrder, then by name
      return subcategories.sort((a, b) => {
        if ((a.sortOrder ?? 0) !== (b.sortOrder ?? 0)) {
          return (a.sortOrder ?? 0) - (b.sortOrder ?? 0);
        }
        return a.name.localeCompare(b.name);
      });
    } catch (error) {
      console.error(`Error fetching subcategories for category ${categoryId}:`, error);
      throw error;
    }
  },

  // Fetch single subcategory by ID
  async getSubcategoryById(id: string): Promise<Subcategory | null> {
    try {
      const docRef = doc(db, 'subcategories', id);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          categoryId: data.categoryId || '',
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
      console.error(`Error fetching subcategory ${id}:`, error);
      throw error;
    }
  }
};
