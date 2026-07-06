import { collection, getDocs, query, where, doc, getDoc, limit } from 'firebase/firestore';
import { db } from './config';
import { Product } from '../types/product';

// Helper to map Firestore document data to Product type
const mapDocToProduct = (docSnap: any): Product => {
  const data = docSnap.data();
  return {
    id: docSnap.id,
    categoryId: data.categoryId || '',
    subcategoryId: data.subcategoryId || '',
    name: data.name || '',
    code: data.code || '',
    description: data.description || '',
    mainImageUrl: data.mainImageUrl || '',
    galleryImages: data.galleryImages || [],
    price: data.price ? Number(data.price) : undefined,
    unit: data.unit || '',
    properties: data.properties || [],
    status: data.status || 'active',
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
  };
};

export const productService = {
  // Fetch active products for a subcategory
  async getProductsBySubcategory(subcategoryId: string): Promise<Product[]> {
    try {
      const productsRef = collection(db, 'products');
      const q = query(
        productsRef,
        where('subcategoryId', '==', subcategoryId),
        where('status', '==', 'active')
      );
      
      const querySnapshot = await getDocs(q);
      const products: Product[] = [];
      
      querySnapshot.forEach((docSnap) => {
        products.push(mapDocToProduct(docSnap));
      });
      
      return products.sort((a, b) => a.name.localeCompare(b.name));
    } catch (error) {
      console.error(`Error fetching products for subcategory ${subcategoryId}:`, error);
      throw error;
    }
  },

  // Fetch featured products for Home Page
  async getFeaturedProducts(maxCount: number = 6): Promise<Product[]> {
    try {
      const productsRef = collection(db, 'products');
      const q = query(
        productsRef,
        where('status', '==', 'active'),
        limit(maxCount)
      );
      
      const querySnapshot = await getDocs(q);
      const products: Product[] = [];
      
      querySnapshot.forEach((docSnap) => {
        products.push(mapDocToProduct(docSnap));
      });
      
      return products;
    } catch (error) {
      console.error('Error fetching featured products:', error);
      throw error;
    }
  },

  // Fetch product by ID
  async getProductById(id: string): Promise<Product | null> {
    try {
      const docRef = doc(db, 'products', id);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return mapDocToProduct(docSnap);
      }
      return null;
    } catch (error) {
      console.error(`Error fetching product ${id}:`, error);
      throw error;
    }
  },

  // Fetch all active products for search purposes
  async getAllActiveProducts(): Promise<Product[]> {
    try {
      const productsRef = collection(db, 'products');
      const q = query(
        productsRef,
        where('status', '==', 'active')
      );
      
      const querySnapshot = await getDocs(q);
      const products: Product[] = [];
      
      querySnapshot.forEach((docSnap) => {
        products.push(mapDocToProduct(docSnap));
      });
      
      return products;
    } catch (error) {
      console.error('Error fetching all active products:', error);
      throw error;
    }
  }
};
