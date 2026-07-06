export interface ProductProperty {
  key: string;
  value: string;
}

export interface Product {
  id: string;
  categoryId: string;
  subcategoryId: string;
  name: string;
  code: string;
  description: string;
  mainImageUrl: string;
  galleryImages: string[];
  price?: number;
  unit?: string;
  properties: ProductProperty[];
  status: 'active' | 'inactive';
  createdAt?: any;
  updatedAt?: any;
}
